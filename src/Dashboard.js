import React, { useState } from 'react';
import { 
  Home, 
  List, 
  BarChart3, 
  Settings, 
  User, 
  FileText, 
  Eye,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  ArrowLeft,
  Download,
  TestTube,
  Bell,
  FileImage,
  CircleChevronLeft,
  CircleChevronRight,
  Landmark
} from 'lucide-react';

const Dashboard = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [selectedCase, setSelectedCase] = useState(null);

  const sidebarItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', active: activeScreen === 'dashboard' },
    { id: 'caselist', icon: List, label: 'Case List', active: activeScreen === 'caselist' },
    { id: 'insights', icon: BarChart3, label: 'Insights', active: false },
    { id: 'settings', icon: Settings, label: 'Settings', active: false },
  ];

  const pendingCases = [
    {
      id: 'RF Patient Case 1',
      date: '16/06/25',
      dateAdded: '15/06/25',
      status: 'In Review',
      primaryConcern: 'Pancreatic head lesion causing biliary obstruction. Suspicion of pancreatic malignancy. Query for staging or consideration for Hot Whipple procedure.',
      clinicalHistory: 'Patient evaluated for mild right upper quadrant pain and pale stools/dark urine. No previous history of malignancy, medical conditions, medications, or allergies. Imaging revealed a suspicious lesion in the pancreatic head with ductal compression. Mild cholecystitis and biliary obstruction noted. Pancreatic head compression noted. Appear to be extension by lesion causing pancreatic ductal obstruction.',
      presentingSymptoms: ['Dark urine', 'Pale stools', 'Mild right upper quadrant pain'],
      performanceStatus: '0-Fully Active',
      imageType: 'Unknown/Not Stated',
      imageDate: 'N/A',
      aiSummary: 'Findings demonstrate biliary obstruction due to a lesion in the pancreatic head with associated ductal narrowing and compression, suspicious for an underlying pancreatic lesion. Cholecystitis and biliary obstruction noted. Recommend further staging in emergency admit for workup plan. No gallstones or metastatic disease identified.'
    },
    {
      id: 'RF Patient Case 2', 
      date: '16/06/25',
      dateAdded: '15/06/25',
      status: 'In Review'
    }
  ];

  const handleViewCase = (caseData) => {
    setSelectedCase(caseData);
    setActiveScreen('caseview');
  };

  const handleBackToCaseList = () => {
    setSelectedCase(null);
    setActiveScreen('caselist');
  };

  const renderDashboard = () => (
    <div className="flex-1 bg-gray-100 p-8">
      <div className="h-full flex flex-col">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Bell className="w-4 h-4" />
              <span>Centre: Royal Free London</span>
            </div>
          </div>
        </div>

        {/* Pending Cases Section */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-center mb-12">
            <div className="bg-gray-100 rounded-xl p-8 text-center">
              <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-10 h-10 text-gray-600" />
              </div>
              <h2 className="text-3xl font-semibold text-gray-900 mb-2">2</h2>
              <p className="text-gray-600 text-lg">Pending Cases</p>
            </div>
          </div>

          {/* Action Cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gray-100 rounded-xl border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer flex flex-col justify-center"
                 onClick={() => setActiveScreen('caselist')}>
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-20 bg-gray-200 rounded-xl flex items-center justify-center">
                  <List className="w-10 h-10 text-gray-600" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Case List</h3>
              <p className="text-gray-600 text-center text-lg">View and manage all cases requiring review</p>
            </div>

            <div className="bg-gray-100 rounded-xl border border-gray-200 p-12 hover:shadow-lg transition-shadow cursor-pointer flex flex-col justify-center">
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-20 bg-gray-200 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-10 h-10 text-gray-600" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Results & Analytics</h3>
              <p className="text-gray-600 text-center text-lg">View performance metrics and validation outcomes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCaseList = () => (
    <div className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Case List</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Bell className="w-4 h-4" />
            <span>Centre: Royal Free London</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
              <div className="col-span-6">Hospital Reference ID</div>
              <div className="col-span-3">Status</div>
              <div className="col-span-3"></div>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {pendingCases.map((case_, index) => (
              <div key={index} className="px-6 py-4 hover:bg-gray-50">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{case_.id}</div>
                        <div className="text-sm text-gray-500">Date Received: {case_.date}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      {case_.status}
                    </span>
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <button 
                      onClick={() => handleViewCase(case_)}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Case
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-3 Cases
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
    </div>
  );

  const renderCaseView = () => (
    <div className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleBackToCaseList}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{selectedCase?.id}</h1>
              <div className="text-sm text-gray-500">Date added: {selectedCase?.dateAdded}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Bell className="w-4 h-4" />
              <span>Centre: Royal Free London</span>
            </div>
            <button 
              onClick={handleBackToCaseList}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <List className="w-4 h-4 mr-1" />
              Return to Case List
            </button>
            <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
              <Landmark className="w-4 h-4 mr-1" />
              View Triage Results
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Clinical Information */}
            <div className="p-6 border-r border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Clinical Information</h2>
              <div className="text-sm text-gray-600 mb-6">This information has been extracted and summarised from referral report</div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Primary Concern</h3>
                  <p className="text-sm text-gray-700">{selectedCase?.primaryConcern}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Clinical History</h3>
                  <p className="text-sm text-gray-700">{selectedCase?.clinicalHistory}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Presenting Symptoms</h3>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {selectedCase?.presentingSymptoms?.map((symptom, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Performance Status</h3>
                    <p className="text-sm text-gray-700">{selectedCase?.performanceStatus}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <TestTube className="w-4 h-4 mr-2" />
                    View Lab Results
                  </button>
                </div>
              </div>
            </div>

            {/* Image Report */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Image Report</h2>
                <div className="flex items-center gap-2">
                  <button className="p-1 rounded hover:bg-gray-100">
                    <CircleChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-100">
                    <CircleChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-100">
                    <MoreHorizontal className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-6">This information has been extracted and summarised from referral report</div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Image Type</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      {selectedCase?.imageType}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Image Date</h3>
                    <p className="text-sm text-gray-700">{selectedCase?.imageDate}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">AI Summary</h3>
                  <p className="text-sm text-gray-700">{selectedCase?.aiSummary}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Original Referral Report</h3>
                    <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                      <FileText className="w-4 h-4 mr-1" />
                      See Full Report
                    </button>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">View Image Type</h3>
                    <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                      <FileImage className="w-4 h-4 mr-1" />
                      View Imaging
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeScreen) {
      case 'dashboard':
        return renderDashboard();
      case 'caselist':
        return renderCaseList();
      case 'caseview':
        return renderCaseView();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-teal-700 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-teal-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-lg font-semibold">cansr</span>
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
                    onClick={() => setActiveScreen(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      item.active 
                        ? 'bg-teal-600 text-white' 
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
        <div className="p-4 border-t border-teal-600">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-teal-700 font-semibold text-sm">DN</span>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white">David Nazarian</div>
              <div className="text-xs text-teal-200">Chief Investigator</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {renderContent()}
    </div>
  );
};

export default Dashboard;