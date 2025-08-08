// Updated Dashboard.js with API integration
import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/authContext';
import { casesAPI, triageAPI } from './services/api';
import { useNavigate } from 'react-router-dom';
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
  SquareX,
  LogOut
} from 'lucide-react';

const Dashboard = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [selectedCase, setSelectedCase] = useState(null);
  const [showLabModal, setShowLabModal] = useState(false);
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [cases, setCases] = useState([]);
  const [dashboardStats, setDashboardStats] = useState({ pendingCases: 0, totalCases: 0 });
  const [loading, setLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Fixed: Destructure all needed properties from useAuth
  const { isAuthenticated, user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const sidebarItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', active: activeScreen === 'dashboard' },
    { id: 'caselist', icon: List, label: 'Case List', active: activeScreen === 'caselist' },
    { id: 'insights', icon: ChartNoAxesCombined, label: 'Insights', active: false },
    { id: 'settings', icon: Settings, label: 'Settings', active: false },
  ];

  // Fixed: Authentication check with proper authLoading
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      console.log('Not authenticated, redirecting to login');
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Fixed: Load data only when authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      console.log('User authenticated, loading dashboard data');
      if (activeScreen === 'dashboard') {
        loadDashboardStats();
      } else if (activeScreen === 'caselist') {
        loadCases();
      }
    }
  }, [activeScreen, isAuthenticated, authLoading]);

  // Enhanced error handling and logging
  const loadDashboardStats = async () => {
    try {
      console.log('Loading dashboard stats...');
      setLoading(true);
      const response = await casesAPI.getDashboardStats();
      console.log('Dashboard stats response:', response.data);
      setDashboardStats(response.data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCases = async () => {
    try {
      console.log('Loading cases...');
      setLoading(true);
      const response = await casesAPI.getCasesByStatus('In Review');
      console.log('Cases response:', response.data);
      setCases(response.data);
    } catch (error) {
      console.error('Error loading cases:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCaseDetails = async (caseId) => {
    try {
      setLoading(true);
      const response = await casesAPI.getCaseById(caseId);
      setSelectedCase(response.data);
    } catch (error) {
      console.error('Error loading case details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewCase = async (caseData) => {
    if (caseData.id) {
      await loadCaseDetails(caseData.id);
    } else {
      setSelectedCase(caseData);
    }
    setActiveScreen('caseview');
  };

  const handleBackToCaseList = () => {
    setSelectedCase(null);
    setActiveScreen('caselist');
  };

  const handleBackToCaseView = () => {
    setActiveScreen('caseview');
  };

  // Handle image navigation for cases with multiple image reports
  const navigateImages = (direction) => {
    if (!selectedCase?.imageReports) return;
    
    // Convert JSON string to array if needed
    const imageReports = Array.isArray(selectedCase?.imageReports) ? 
      selectedCase.imageReports : 
      JSON.parse(selectedCase?.imageReports || '[]');
    
    if (imageReports.length <= 1) return;
    
    if (direction === 'next') {
      setCurrentImageIndex((prev) => 
        prev >= imageReports.length - 1 ? 0 : prev + 1
      );
    } else {
      setCurrentImageIndex((prev) => 
        prev <= 0 ? imageReports.length - 1 : prev - 1
      );
    }
  };

  // Get current image data
  const getCurrentImageData = () => {
    if (!selectedCase?.imageReports) return null;
    
    const imageReports = Array.isArray(selectedCase.imageReports) ? 
      selectedCase.imageReports : 
      JSON.parse(selectedCase.imageReports || '[]');
    
    return imageReports[currentImageIndex] || null;
  };

  // Process lab results
  const processLabResults = (labResults) => {
    if (!labResults) return [];
    
    if (typeof labResults === 'string') {
      try {
        labResults = JSON.parse(labResults);
      } catch (e) {
        return [];
      }
    }
    
    if (labResults.tests && Array.isArray(labResults.tests)) {
      return labResults.tests.map(test => ({
        test: test.test_name,
        value: test.value,
        date: test.date,
        unit: test.unit
      }));
    }
    
    return [];
  };

  // Fixed: Show loading state and prevent render before auth check
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-lg font-semibold">Loading...</div>
          <div className="text-gray-500">Checking authentication...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Don't render anything while redirecting
  }

  const renderHeader = () => (
    <div style={{height:64, backgroundColor:"#FFFFFF", borderBottom: "4px solid #0B3D2E"}}>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold"> </h1>
          <div className="flex items-center gap-4">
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
            {user && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Welcome, {user.fullName}</span>
                <button 
                  onClick={logout}
                  className="p-2 text-gray-600 hover:text-red-600"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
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
            <div className="gap-12" style={{marginBottom:10}}>
              <div className="bg-F4FDF6 border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer mx-auto justify-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-20 h-20 icon-dashboard flex items-center justify-center">
                    <FileText className="w-10 h-10" />
                  </div>
                </div>
                <h1 style={{fontSize:48, color: "#111827", fontWeight: 700}} className="text-center">
                  {loading ? '...' : dashboardStats.pendingCases}
                </h1>
                <p style={{fontSize:48, color: "#6B7280"}} className="text-center">Pending Cases</p>
                {/* Debug info - remove in production */}
                {process.env.NODE_ENV === 'development' && (
                  <div className="text-xs text-gray-400 mt-2 text-center">
                    Debug: Total={dashboardStats.totalCases}, Pending={dashboardStats.pendingCases}, Loading={loading.toString()}
                  </div>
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
        
        {loading ? (
          <div className="text-center py-8">Loading cases...</div>
        ) : (
          <div className="divide-y divide-gray-200" style={{marginTop:10}}>
            {cases.map((case_, index) => (
              <div key={index} className="cl-F4FDF6 px-6 py-4 hover:bg-gray-50" style={{borderRadius:10, marginTop:5}}>
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 cl-F4FDF6 rounded flex items-center justify-center" style={{border:"1px solid"}}>
                        <User className="w-4 h-4 cl-F4FDF6" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{case_.title}</div>
                        <div className="text-sm text-gray-500">Date Received: {case_.dateReceived}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-4" style={{textAlign:"right"}}>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-FFC20E text-black">
                      {case_.status}
                    </span>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <button 
                      onClick={() => handleViewCase(case_)}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700"
                    >
                      View Case
                      <Eye className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="px-6 py-4 border-t border-gray-200 cl-F4FDF6" style={{marginTop:15}}>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {cases.length} Cases
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1 rounded hover:bg-gray-200">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 py-1 text-sm">1</span>
              <button className="p-1 rounded hover:bg-gray-200">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCaseView = () => {
    const currentImage = getCurrentImageData();
    const labResults = processLabResults(selectedCase?.labResults);
    const presentingSymptoms = selectedCase?.presentingSymptoms ? 
      selectedCase.presentingSymptoms.split(',').map(s => s.trim()) : [];

    return (
      <div className="flex-1" style={{backgroundColor:"#E5E7EB"}}>
        {renderHeader()}
        <div style={{ overflow:"auto"}}>
          <div className="border-b border-gray-200 px-14 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{selectedCase?.title}</h1>
                  <div className="text-sm text-gray-500">Date added: {selectedCase?.added}</div>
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
                <button onClick={() => setActiveScreen('viewTriageResults')}
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700">
                  View Triage Results
                  <Scale className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>

          <div className="px-14 py-1">
            <div className="rounded-lg border border-gray-200 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {/* Clinical Information */}
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">Clinical Information</h2>
                  <div className="text-sm text-gray-400 mb-2">This information has been attained and summarised from referral report</div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 "> </span>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Primary Concern</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 space-y-1 px-2 py-3 rounded max-h65">{selectedCase?.primaryConcern}</p>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Clinical History</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded max-h140">{selectedCase?.clinicalHistory}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Presenting Symptoms</h3>
                        <ul className="bg-gray-100 text-sm text-gray-700 space-y-1 p-3 rounded max-h95">
                          {presentingSymptoms.map((symptom, index) => (
                            <li key={index} className="flex gap-2">
                              <span className="span-dot"><span className="span-dot w-1.5 h-1.5 bg-gray-400 rounded-full"></span></span>
                              <span style={{width:215}} >{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Performance Status</h3>
                        <p style={{marginTop:25, fontWeight:"bold"}} className="bg-gray-100 text-lg text-black px-12 py-3">{selectedCase?.performanceStatus}</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <button onClick={() => setShowLabModal(true)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700">
                        View Lab Results
                        <TestTube className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Image Report */}
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">Image Report</h2>
                    <div className="flex items-center gap-2">
                      <button className="p-1 rounded hover:bg-gray-100" onClick={() => navigateImages('prev')}>
                        <ChevronLeftCircle className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-1 rounded hover:bg-gray-100" onClick={() => navigateImages('next')}>
                        <ChevronRightCircle className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-gray-400 mb-2">This information has been attained and summarised from referral report</div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 "> </span>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Image Type</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 text-sm bg-gray-100 font-medium p-3 rounded ${
                          (currentImage?.image_type || selectedCase?.viewImageType)?.includes('Unknown')? ' text-red-800'
                          :'text-gray-700 '} `}>
                          {currentImage?.image_type || selectedCase?.viewImageType || 'N/A'}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Image Date</h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5text-sm bg-gray-100 font-medium rounded ${
                          (currentImage?.image_date || selectedCase?.dateReceived)?.includes('N/A')? 'text-red-800 '
                          :'text-gray-700 '} `}>
                          {currentImage?.image_date || selectedCase?.dateReceived || 'N/A'}
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">AI Summary</h3>
                      <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded max-h140">
                        {currentImage?.ai_summary || (typeof selectedCase?.aiSummary === 'string' ? selectedCase.aiSummary : JSON.stringify(selectedCase?.aiSummary)) || 'No AI summary available'}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Original Referral Report</h3>
                        <button onClick={() => setShowPDFModal(true)}
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-0059B2 hover:bg-blue-700">
                          See Full Report
                          <FileText className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">View Image Type</h3>
                        <button className="bg-gray-200 inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-500 ">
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

  const renderLabResultsModal = () => {
    if (!showLabModal) return null;
    const labResults = processLabResults(selectedCase?.labResults);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="modal-margin bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative overflow-auto max-h-[90vh]">
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-xl font-semibold">Lab Results (Bloods)<br />
              <span className="text-sm text-gray-500 mb-4">Date of Report: {selectedCase?.dateReceived || 'N/A'}</span>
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
              {labResults.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">{item.test}</td>
                  <td className="p-2">{item.value} {item.unit}</td>
                  <td className="p-2">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPDFModal = () => {
    if (!showPDFModal) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div className="modal-margin bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative overflow-auto max-h-[90vh]">
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-xl font-semibold">Original Referral Report<br />
              <span className="text-sm text-gray-500 mb-4">Date of Report: {selectedCase?.dateReceived || 'N/A'}</span>
            </h2>
            <button onClick={() => setShowPDFModal(false)} className="text-gray-600 hover:text-black">
              Close Report <SquareX style={{display:"inline-block"}} className="w-4 h-4 ml-1 mb-1" />
            </button>
          </div>
          <div className="p-4 bg-gray-100 rounded">
            <p className="text-gray-700">{selectedCase?.originalReferralReport || 'No referral report available'}</p>
          </div>
        </div>
      </div>
    );
  };

  const viewTriageResults = () => {
    // Get the latest triage data from the selected case
    const latestTriage = selectedCase?.aiTriages?.[selectedCase.aiTriages.length - 1];
    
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
              <button style={{color:"#9CA3AF", borderColor:"#9CA3AF"}} 
                className="inline-flex items-center px-3 py-1.5 border text-sm font-medium rounded-md">
                Submit Validation
                <Send className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-14 py-1">
          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              {/* AI Triage Output */}
              <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                <h1 className="p-2 text-lg font-semibold text-black-900 mb-5">AI Triage Output</h1>
                <span style={{display:"block", width:"100%",height:3, borderTop:"1px solid" }} className="mb-1 "> </span>
                <div className="space-y-6">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                      <div>
                        <h3 className="font-medium text-black-900 mb-2">Triage Findings</h3>
                        <p className="bg-gray-100 text-sm text-gray-700 space-y-1 px-2 py-3 rounded">
                          Case classified as:<br/>
                          <span style={{fontWeight:"bold"}}>{latestTriage?.triageFindings || 'N/A'}</span>
                        </p>
                      </div>
                    </div>
                    <div className="col-span-6">
                      <div>
                        <h3 className="font-medium text-black-900 mb-2">TNM Staging</h3>
                        <p className="bg-gray-100 text-center text-sm text-gray-700 space-y-1 px-2 py-3 rounded">
                          Stage {latestTriage?.stage || '?'}<br />
                          <span style={{fontWeight:"bold"}}>
                            {latestTriage?.t || 'T?'}, {latestTriage?.n || 'N?'}, {latestTriage?.m || 'M?'}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-black-900 mb-2">Care Pathway</h3>
                    <p style={{maxHeight:90, overflowY:'auto'}} className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                      <span style={{fontWeight:"bold"}}>{latestTriage?.carePathway || 'No care pathway available'}</span>
                    </p>
                  </div>
                  
                  <div>
                    <div>
                      <h3 className="font-medium text-black-900 mb-2">AI Reasoning</h3>
                      <p style={{maxHeight:105, overflowY:'auto'}} className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                        {latestTriage?.aiReasoning || 'No AI reasoning available'}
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

              {/* Clinical Validation Response */}
              <div>
                <div className="p-3 border-r rounded-lg cl-F4FDF6 border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">Clinical Validation Response</h2>
                  </div>
                  <div style={{fontSize:12}} className="text-sm text-gray-400 mb-2">Please review the AI triage assessment and provide your clinical validation response.</div>
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 "> </span>
                  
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
                  <span style={{display:"block", width:"100%",height:5, borderTop:"1px solid" }} className="mb-1 "> </span>
                  <div className="space-y-6">
                    <p className="bg-gray-100 text-sm text-gray-700 p-3 rounded">
                      Optional: Provide additional clinical context or justification for your validation response.
                      <br /><br /><br /><br /><br /><br />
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
      {/* Sidebar */}
      <div className="w-64 bg-0B3D2E text-white flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <img style={{height:40}} src="logo/logo-light.png" alt="Logo" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button 
                    onClick={() => { if(['dashboard','caselist'].includes(item.id)){setActiveScreen(item.id)}}}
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

        {/* User Profile */}
        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span style={{color:"#111827"}} className="font-semibold text-sm">
                {user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'}
              </span>
            </div>
            <div className="flex-1">
              <div style={{color:"#F9FAFB"}} className="text-sm font-medium">
                {user?.fullName || 'User'}
              </div>
              <div style={{color:"#E5E7EB"}} className="text-xs">
                {user?.role === 'ADMIN' ? 'Administrator' : 'Chief Investigator'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {renderContent()}
      {renderLabResultsModal()}
      {renderPDFModal()}
    </div>
  );
};

export default Dashboard;