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
  MoreHorizontal
} from 'lucide-react';

const Dashboard = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');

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
      status: 'In Review'
    },
    {
      id: 'RF Patient Case 2', 
      date: '16/06/25',
      status: 'In Review'
    }
  ];

  const renderDashboard = () => (
    <div className="flex-1 bg-gray-100 p-8">
      <div className="h-full flex flex-col">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <User className="w-4 h-4" />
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
            <User className="w-4 h-4" />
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
                    <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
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
      {activeScreen === 'dashboard' ? renderDashboard() : renderCaseList()}
    </div>
  );
};

export default Dashboard;