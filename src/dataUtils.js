// dataUtils.js - Utility functions for data transformation and formatting

// Format date from API to display format
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit'
  });
};

// Handle API errors gracefully
export const handleApiError = (error, defaultMessage = 'An error occurred') => {
  if (error.message.includes('fetch')) {
    return 'Unable to connect to server. Please check your connection.';
  }
  return error.message || defaultMessage;
};

// Transform AI triage data
export const transformTriageData = (apiTriage) => {
  if (!apiTriage || typeof apiTriage !== 'object') {
    return {
      triageFindings: 'No triage findings available',
      stage: '?',
      T: '?',
      N: '?',
      M: '?',
      carePathway: 'No care pathway specified',
      aiReasoning: 'No AI reasoning provided',
      originalReferralReport: ''
    };
  }

  return {
    id: apiTriage.id,
    caseId: apiTriage.case_id,
    triageFindings: apiTriage.triage_findings || 'No triage findings available',
    stage: apiTriage.stage || '?',
    T: apiTriage.T || '?',
    N: apiTriage.N || '?',
    M: apiTriage.M || '?',
    carePathway: apiTriage.care_pathway || 'No care pathway specified',
    aiReasoning: apiTriage.ai_reasoning || 'No AI reasoning provided',
    originalReferralReport: apiTriage.original_referral_report || ''
  };
};

const getDefaultLabTests = () => {
  return [
      { test_name: 'EGFR', value: '', date: '', unit: 'mL/min/1.73m²' },
      { test_name: 'Creatinine', value: '', date: '', unit: 'mg/dL' },
      { test_name: 'Bilirubin', value: '', date: '', unit: 'mg/dL' },
      { test_name: 'AST', value: '', date: '', unit: 'U/L' },
      { test_name: 'ALT', value: '', date: '', unit: 'U/L' },
      { test_name: 'ALP', value: '', date: '', unit: 'U/L' },
      { test_name: 'CA19-9', value: '', date: '', unit: 'U/mL' },
      { test_name: 'CEA', value: '', date: '', unit: 'ng/mL' },
      { test_name: 'AFP', value: '', date: '', unit: 'ng/mL' },
      { test_name: 'INR', value: '', date: '', unit: '' },
      { test_name: 'Haematinics (if Hb < 130)', value: '', date: '', unit: '' },
      { test_name: 'NT pro BNP (if >400, needs ECHO)', value: '', date: '', unit: 'pg/mL' }
  ];
};

// Transform lab results to the expected format
export const transformLabResults = (labResults) => {
  if (!labResults) {
      return {
          date_of_report: '',
          tests: getDefaultLabTests()
      };
  }

  // If labResults is already in the correct format
  if (labResults.tests && Array.isArray(labResults.tests)) {
      return labResults;
  }

  // If it's a string (legacy format), try to parse it
  if (typeof labResults === 'string') {
      try {
          const parsed = JSON.parse(labResults);
          if (parsed.tests && Array.isArray(parsed.tests)) {
              return parsed;
          }
      } catch (e) {
          console.error('Failed to parse lab results:', e);
      }
  }

  // Fallback to default
  return {
      date_of_report: '',
      tests: getDefaultLabTests()
  };
};

// Transform API case data to match your current data structure
export const transformCaseData = (apiCase) => {
  if (!apiCase) return null;

  const labResults = transformLabResults(apiCase.lab_results);
  
  return {
      id: apiCase.title || `Case ${apiCase.id}`,
      date: formatDate(apiCase.added_date),
      dateAdded: formatDate(apiCase.added_date),
      status: 'In Review',
      primaryConcern: apiCase.primary_concern || '',
      clinicalHistory: apiCase.clinical_history || '',
      presentingSymptoms: apiCase.presenting_symptoms 
          ? apiCase.presenting_symptoms.split(',').map(s => s.trim())
          : [],
      performanceStatus: apiCase.performance_status || '',
      imageType: apiCase.image_type || 'Unknown/Not Stated',
      imageDate: formatDate(apiCase.image_date),
      labResult: labResults.tests,
      labReportDate: labResults.date_of_report,
      reportFile: "RF Patient Case 1_Redacted.pdf",
      aiSummary: apiCase.ai_summary || '',
      viewImageType: apiCase.view_image_type || ''
  };
};