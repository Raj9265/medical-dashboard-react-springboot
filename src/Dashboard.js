import React, { useState } from 'react';
import { 
  Home, 
  List, 
  ChartNoAxesCombined, 
  Settings, 
  User, 
  FileText, 
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Download,
  TestTube,
  Bell,
  FileImage,
  ChevronLeftCircle,  
  ChevronRightCircle, 
  Scale,
  Send,
  SquareX
} from 'lucide-react';
import { useDashboardStats, useCases, useCase, useAiTriage } from './useDashboardData';
import { transformCaseData, transformTriageData, formatDate, handleApiError } from './dataUtils';

const Dashboard = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [showLabModal, setShowLabModal] = useState(false);
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [skip, setSkip] = useState(0);
  const limit = 100;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch data using hooks
  const { stats, loading: statsLoading, error: statsError } = useDashboardStats();
  const { cases, total, loading: casesLoading, error: casesError } = useCases(skip, limit);
  const { caseData, loading: caseLoading, error: caseError } = useCase(selectedCaseId);
  const { triageData, loading: triageLoading, error: triageError } = useAiTriage(selectedCaseId);

  const sidebarItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', active: activeScreen === 'dashboard' },
    { id: 'caselist', icon: List, label: 'Case List', active: activeScreen === 'caselist' },
    { id: 'insights', icon: ChartNoAxesCombined, label: 'Insights', active: false },
    { id: 'settings', icon: Settings, label: 'Settings', active: false },
  ];

  const setNScreen = () => {
    if (caseData?.imageType1) {
      const updatedCase = {
        ...caseData,
        imageType: caseData.imageType1,
        imageDate: caseData.imageDate1,
        aiSummary: caseData.aiSummary1,
      };
      setSelectedCaseId(selectedCaseId); // This will trigger a re-fetch
    }
  }

  const setPScreen = () => {
    if (caseData?.imageType0) {
      const updatedCase = {
        ...caseData,
        imageType: caseData.imageType0,
        imageDate: caseData.imageDate0,
        aiSummary: caseData.aiSummary0,
      };
      setSelectedCaseId(selectedCaseId); // This will trigger a re-fetch
    }
  }

  const handleViewCase = (caseId) => {
    setSelectedCaseId(caseId);
    setActiveScreen('caseview');
  };

  const handleBackToCaseList = () => {
    setSelectedCaseId(null);
    setActiveScreen('caselist');
  };

  const handleBackToCaseView = () => {
    setActiveScreen('caseview');
  };

  const renderHeader = () => (
    <div style={{height:64, backgroundColor:"#FFFFFF", borderBottom: "4px solid #0B3D2E"}}>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">&nbsp;</h1>
          <div style={{padding:20, color:"#111827"}} className="flex items-center text-sm">
            <span style={{
              backgroundColor: "#424242",
              color: "white",
              padding: 5,
              borderRadius: "50%",
              marginRight:10
            }}>
              <Bell className="w-4 h-4 text-white" />
            </span>
            <span>Centre: Royal Free London</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
      {renderHeader()}
      <div style={{backgroundColor:"#E5E7EB", padding:"15px 50px"}}>
        <div className="h-full flex flex-col">
          <div className="flex-1 flex flex-col">
            <div className=" gap-12" style={{marginBottom:10}}>
              <div className="bg-F4FDF6 border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer mx-auto justify-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-20 h-20 icon-dashboard flex items-center justify-center">
                    <FileText className="w-10 h-10" />
                  </div>
                </div>
                {statsLoading ? (
                  <div className="animate-pulse">
                    <div className="h-12 bg-gray-300 rounded"></div>
                  </div>
                ) : statsError ? (
                  <p className="text-red-500 text-center">Error loading stats</p>
                ) : (
                  <>
                    <h1 style={{fontSize:48, color: "#111827", fontWeight: 700}} className="text-center">
                      {stats?.pending_cases || 0}
                    </h1>
                    <p style={{fontSize:48, color: "#6B7280"}} className="text-center">Pending Cases</p>
                  </>
                )}
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-F4FDF6 border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer flex flex-col justify-center"
                   onClick={() => setActiveScreen('caselist')}>
                <div className="flex items-center justify-center mb-8">
                  <div className="w-20 h-20 icon-dashboard flex items-center justify-center">
                    <List className="w-10 h-10" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold cl-111827 mb-4 text-center">Case List</h3>
                <p className="cl-6B7280 text-center text-lg">View and manage all cases requiring review</p>
              </div>

              <div className="bg-F4FDF6 border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer flex flex-col justify-center">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-20 h-20 icon-dashboard flex items-center justify-center">
                    <ChartNoAxesCombined className="w-10 h-10" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold cl-111827 mb-4 text-center">Results & Analytics</h3>
                <p className="cl-6B7280 text-center text-lg">View performance metrics and validation outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCaseList = () => (
    <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
      {renderHeader()}

      <div style={{padding:"30px 100px", overflow:"auto"}}>
        <div className="cl-F4FDF6" style={{height:64, padding:20, borderRadius:20}}>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-6" style={{marginLeft:50}}>Hospital Reference ID</div>
            <div className="col-span-4" style={{textAlign:"right", marginRight:20}}>Status</div>
            <div className="col-span-2"></div>
          </div>
        </div>
        
        {casesLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : casesError ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error! </strong>
            <span className="block sm:inline">{handleApiError(casesError)}</span>
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-200" style={{marginTop:10}}>
              {cases.map((caseItem, index) => {
                const transformedCase = transformCaseData(caseItem);
                return (
                  <div key={index} className="cl-F4FDF6 px-6 py-4 hover:bg-gray-50" style={{borderRadius:10, marginTop:5}}>
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 cl-F4FDF6 rounded flex items-center justify-center" style={{border:"1px solid"}}>
                            <User className="w-4 h-4 cl-F4FDF6" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{transformedCase.id}</div>
                            <div className="text-sm text-gray-500">Date Received: {transformedCase.date}</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-4" style={{textAlign:"right"}}>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-FFC20E text-black">
                          {transformedCase.status}
                        </span>
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <button 
                          onClick={() => handleViewCase(caseItem.id)}
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700"
                        >
                          View Case
                          <Eye className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="px-6 py-4 border-t border-gray-200 cl-F4FDF6" style={{marginTop:15}}>
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing {skip + 1}-{Math.min(skip + limit, total)} of {total} Cases
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    className="p-1 rounded hover:bg-gray-200"
                    disabled={skip === 0}
                    onClick={() => setSkip(Math.max(0, skip - limit))}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 py-1 text-sm">{Math.floor(skip / limit) + 1}</span>
                  <button 
                    className="p-1 rounded hover:bg-gray-200"
                    disabled={skip + limit >= total}
                    onClick={() => setSkip(skip + limit)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const renderCaseView = () => {
    if (caseLoading) {
      return (
        <div className="flex-1 flex items-center justify-center" style={{backgroundColor:"#E5E7EB"}}>
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }
  
    if (caseError || !caseData) {
      return (
        <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
          {renderHeader()}
          <div className="p-8 center-content-overflow">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error! </strong>
              <span className="block sm:inline">{handleApiError(caseError || new Error('Case not found'))}</span>
              <button 
                onClick={handleBackToCaseList}
                className="mt-4 inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Return to Case List
                <List className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      );
    }
  
    const transformedCase = transformCaseData(caseData);
    const imageReports = transformedCase.imageReports || [];
    const currentReport = imageReports[currentImageIndex] || {
      image_type: 'Unknown/Not Stated',
      image_date: 'N/A',
      ai_summary: 'No AI summary available',
      view_image_type: 'Unknown'
    };
  
    const setPScreen = () => {
      if (currentImageIndex > 0) {
        setCurrentImageIndex(currentImageIndex - 1);
      }
    };
  
    const setNScreen = () => {
      if (currentImageIndex < imageReports.length - 1) {
        setCurrentImageIndex(currentImageIndex + 1);
      }
    };
  
    return (
      <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
        {renderHeader()}
        <div className='center-content-overflow'>
          <div className="border-b border-gray-200 px-14 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{transformedCase.id}</h1>
                  <div className="text-sm text-gray-500">Date added: {transformedCase.dateAdded}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleBackToCaseList}
                  className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Return to Case List
                  <List className="w-4 h-4 ml-1" />
                </button>
                <button 
                  onClick={() => setActiveScreen('viewTriageResults')}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700"
                >
                  View Triage Results
                  <Scale className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
  
          <div className="px-14 py-1">
            <div className="rounded-lg border border-gray-200 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Clinical Information</h2>
                  <div className="text-sm text-gray-400 mb-2">This information has been attained and summarised from referral report</div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 ">&nbsp;</span>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Primary Concern</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 space-y-1 px-2 py-3 rounded max-h65">{transformedCase.primaryConcern}</p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Clinical History</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded max-h140">{transformedCase.clinicalHistory}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Presenting Symptoms</h3>
                        <ul className="bg-gray-100 text-sm text-gray-700 space-y-1 p-3 rounded max-h95">
                          {transformedCase.presentingSymptoms?.map((symptom, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Performance Status</h3>
                        <p style={{marginTop:25, fontWeight:"bold"}} className="bg-gray-100 text-lg text-black px-12 py-3">{transformedCase.performanceStatus}</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <button 
                        onClick={() => setShowLabModal(true)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700"
                      >
                        View Lab Results
                        <TestTube className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
  
                {/* Updated Image Report Section */}
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                      Image Report {imageReports.length > 1 && `(${currentImageIndex + 1}/${imageReports.length})`}
                    </h2>
                    <div className="flex items-center gap-2">
                      <button 
                        className={`p-1 rounded hover:bg-gray-100 ${
                          currentImageIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        onClick={setPScreen}
                        disabled={currentImageIndex === 0}
                      >
                        <ChevronLeftCircle className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        className={`p-1 rounded hover:bg-gray-100 ${
                          currentImageIndex === imageReports.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        onClick={setNScreen}
                        disabled={currentImageIndex === imageReports.length - 1}
                      >
                        <ChevronRightCircle className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-400 mb-2">This information has been attained and summarised from referral report</div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 ">&nbsp;</span>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Image Type</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 text-sm bg-gray-100 font-medium p-3 rounded ${
                          currentReport.image_type.includes('Unknown') ? 'text-red-800' : 'text-gray-700'
                        }`}>
                          {currentReport.image_type}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Image Date</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 text-sm bg-gray-100 font-medium rounded ${
                          currentReport.image_date.includes('N/A') ? 'text-red-800' : 'text-gray-700'
                        }`}>
                          {currentReport.image_date}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">AI Summary</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded max-h-40 overflow-y-auto">
                        {currentReport.ai_summary}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Original Referral Report</h3>
                        <button 
                          onClick={() => setShowPDFModal(true)}
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700"
                        >
                          See Full Report
                          <FileText className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">View Image Type</h3>
                        <button className="bg-gray-200 inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-500">
                          View Imaging
                          <FileImage className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPDFModal = () => {
    if (!showPDFModal || !caseData) return null;
    
    const transformedCase = transformCaseData(caseData);
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative overflow-auto max-h-[90vh]">
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-xl font-semibold">Original Referral Report<br />
              <span className="text-sm text-gray-500 mb-4">Date of Report: {formatDate(caseData.added_date)}</span>
            </h2>
            <button 
              onClick={() => setShowPDFModal(false)} 
              className="text-gray-600 hover:text-black"
            >
              Close Report <SquareX style={{display:"inline-block"}} className="w-4 h-4 ml-1 mb-1" />
            </button>
          </div>
          <iframe
            src={`/files/${transformedCase.reportFile}`}
            title="Full Report"
            className="w-full h-full rounded-b-lg"
            style={{height:"80vh"}}
          />
        </div>
      </div>
    );
  };

  const renderLabResultsModal = () => {
    if (!showLabModal || !caseData) return null;
    
    const transformedCase = transformCaseData(caseData);
    const reportDate = transformedCase.labReportDate || caseData.added_date;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative overflow-auto max-h-[90vh]">
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-xl font-semibold">Lab Results (Bloods)<br />
              <span className="text-sm text-gray-500 mb-4">
                Date of Report: {formatDate(reportDate)}
              </span>
            </h2>
            <button onClick={() => setShowLabModal(false)} className="text-gray-600 hover:text-black">
              Close Report <SquareX style={{display:"inline-block"}} className="w-4 h-4 ml-1 mb-1" />
            </button>
          </div>
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th style={{width:"40%"}} className="text-left p-2 font-medium">Test</th>
                <th style={{width:"30%"}} className="text-left p-2 font-medium">Value</th>
                <th style={{width:"30%"}} className="text-left p-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {transformedCase.labResult.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">
                    {item.test_name || item.test}
                    {item.unit && <span className="text-xs text-gray-500 ml-1">({item.unit})</span>}
                  </td>
                  <td className="p-2">{item.value || '-'}</td>
                  <td className="p-2">{formatDate(item.date) || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
};

  const viewTriageResults = () => {
    if (triageLoading) {
      return (
        <div className="flex-1 flex items-center justify-center" style={{backgroundColor:"#E5E7EB"}}>
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    if (triageError || !triageData) {
      return (
        <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
          {renderHeader()}
          <div className="center-content-overflow">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error! </strong>
              <span className="block sm:inline">{handleApiError(triageError || new Error('Triage data not found'))}</span>
              <button 
                onClick={handleBackToCaseView}
                className="mt-4 inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Return to Case View
                <FileText className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    const transformedTriage = transformTriageData(triageData);

    return (
      <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
        {renderHeader()}

        <div className="border-b border-gray-200 px-14 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <button 
                  onClick={handleBackToCaseView}
                  className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Return to Case View
                  <FileText className="w-4 h-4 ml-1" />
                </button>
                <div className="text-sm text-gray-500"></div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span style={{fontSize:14, color:"#6B7280"}}>
                Note: All validation responses are logged for audit purposes
              </span>
              <button style={{color:"#9CA3AF", borderColor:"#9CA3AF"}} onClick={() => setActiveScreen('viewTriageResults')}
              className="inline-flex items-center px-3 py-1.5 border text-sm font-medium rounded-md hover:bg-blue-700">
                Submit Validation
                <Send className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-14 py-1">
          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                <h1 className="p-2 text-lg font-semibold text-black-900 mb-5">AI Triage Output</h1>
                <span style={{display:"block", width:"100%",height:3, borderTop:"1px solid" }} className="mb-1 ">&nbsp;</span>
                <div className="space-y-6">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                      <div>
                        <h3 className="font-medium text-black-900 mb-2">Triage Findings</h3>
                        <p className="bg-gray-100 text-sm text-gray-700 space-y-1 px-2 py-3 rounded">
                          {transformedTriage.triageFindings || 'No triage findings available'}
                        </p>
                      </div>
                    </div>
                    <div className="col-span-6">
                      <div>
                        <h3 className="font-medium text-black-900 mb-2">TNM Staging</h3>
                        <p className="bg-gray-100 text-center text-sm text-gray-700 space-y-1 px-2 py-3 rounded">
                          Stage {transformedTriage.stage}<br />
                          <span style={{fontWeight:"bold"}}>
                            T{transformedTriage.T}, N{transformedTriage.N}, M{transformedTriage.M}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-black-900 mb-2">Care Pathway</h3>
                    <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                      <span style={{fontWeight:"bold"}}>
                        {transformedTriage.carePathway || 'No care pathway specified'}
                      </span>
                    </p>
                  </div>
                  
                  <div>
                    <div>
                      <h3 className="font-medium text-black-900 mb-2">AI Reasoning</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                        {transformedTriage.aiReasoning || 'No AI reasoning provided'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-gray-200">
                    <button onClick={() => setShowPDFModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700">
                      Original Referral Report
                      <FileText className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">Clinical Validation Response</h2>
                  </div>
                  <div style={{fontSize:12}} className="text-sm text-gray-400 mb-2">
                    Please review the AI triage assessment and provide your clinical validation response.
                  </div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 ">&nbsp;</span>
                  
                  <div className="space-y-6">
                    <div style={{backgroundColor:"#E6F4EE", borderRadius:12, height:70, width:"100%", padding:15}}>
                      <span style={{marginRight:15, display:"inline-block", border:"2px solid", borderColor:"#0B3D2E", height:30, width:30, borderRadius:"50%"}}></span>
                      <span style={{ display:"inline-block"}}>
                        <span style={{fontWeight:"bold", color:"#0B3D2E", fontSize:20, display:"block", lineHeight:1 }}>Accept</span>
                        <span style={{color:"#6B7280", fontSize:14, display:"block"}}>AI assessment is clinically appropriate and accurate</span>
                      </span>
                    </div>
                    <div style={{backgroundColor:"#E6F4EE", borderRadius:12, height:70, width:"100%", padding:15, marginTop:10}}>
                      <span style={{marginRight:15, display:"inline-block", border:"2px solid", borderColor:"#0B3D2E", height:30, width:30, borderRadius:"50%"}}></span>
                      <span style={{ display:"inline-block"}}>
                        <span style={{fontWeight:"bold", color:"#0B3D2E", fontSize:20, display:"block", lineHeight:1 }}>Accept with Modifications</span>
                        <span style={{color:"#6B7280", fontSize:14, display:"block"}}>AI assessment is generally correct but requirements adjustment</span>
                      </span>
                    </div>
                    <div style={{backgroundColor:"#E6F4EE", borderRadius:12, height:70, width:"100%", padding:15, marginTop:10}}>
                      <span style={{marginRight:15, display:"inline-block", border:"2px solid", borderColor:"#0B3D2E", height:30, width:30, borderRadius:"50%"}}></span>
                      <span style={{ display:"inline-block"}}>
                        <span style={{fontWeight:"bold", color:"#0B3D2E", fontSize:20, display:"block", lineHeight:1 }}>Reject</span>
                        <span style={{color:"#6B7280", fontSize:14, display:"block"}}>AI assessment is clinically inappropriate and/or inaccurate</span>
                      </span>
                    </div>
                  </div> 
                </div>
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200" style={{marginTop:15}}>
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">Clinical Notes</h2>
                  </div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 ">&nbsp;</span>
                  
                  <div className="space-y-6">
                    <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                      Optional: Provide additional clinical context or justification for your validation response.
                      <span>&nbsp;</span><br /><span>&nbsp;</span><br /><span>&nbsp;</span><br /><span>&nbsp;</span><br /><span>&nbsp;</span><br /><span>&nbsp;</span><br />
                    </p>
                  </div> 
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeScreen) {
      case 'dashboard':
        return renderDashboard();
      case 'caselist':
        return renderCaseList();
      case 'caseview':
        return renderCaseView();
      case 'viewTriageResults':
        return viewTriageResults();        
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-0B3D2E text-white flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <img style={{height:40}} src="logo/logo-light.png" />
          </div>
        </div>

        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveScreen(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      item.active 
                        ? 'bg-145E46 text-white' 
                        : 'text-teal-100 hover:bg-teal-600 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span style={{color:"#111827"}} className="font-semibold text-sm">DN</span>
            </div>
            <div className="flex-1">
              <div style={{color:"#F9FAFB"}} className="text-sm font-medium">David Nasralla</div>
              <div style={{color:"#E5E7EB"}} className="text-xs">Chief Investigator</div>
            </div>
          </div>
        </div>
      </div>

      {renderContent()}
      {renderLabResultsModal()}
      {renderPDFModal()}
    </div>
  );
};

export default Dashboard; 