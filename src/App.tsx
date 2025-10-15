import { useState } from 'react';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';
import ProjectDetails from './components/ProjectDetails';
import { mockProjects } from './data/mockData';
import { Folder, Clock, Building2, FileText, BarChart3 } from 'lucide-react';
import ProjectsList from './pages/ProjectsList';
import { Route, Routes } from 'react-router-dom';
import ProjectFundFlow from './components/ProjectFundFlow';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleViewProject = (projectId: string) => {
    setSelectedProjectId(projectId);
  };

  const handleBackToHome = () => {
    setSelectedProjectId(null);
  };

  const selectedProject = selectedProjectId
    ? mockProjects.find(p => p.id === selectedProjectId)
    : null;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-0">
        <div className="max-w-7xl mx-auto">
          {selectedProject ? (
            <ProjectDetails project={selectedProject} onBack={handleBackToHome} />
          ) : (
            <>
              {activeTab === 'home' && <HomePage onViewProject={handleViewProject} />}
              {activeTab === 'projects' && (
                <PlaceholderPage
                  title="All Projects"
                  description="View and manage all government projects across different states and categories"
                  icon={Folder}
                />
              )}
              {activeTab === 'funds' && (
                <ProjectsList/>
              )}
              {activeTab === 'pending' && (
                <PlaceholderPage
                  title="Pending Projects"
                  description="Monitor projects awaiting approval and pending fund allocation"
                  icon={Clock}
                />
              )}
              {activeTab === 'agencies' && (
                <PlaceholderPage
                  title="Agency Details"
                  description="View all government and private agencies managing projects"
                  icon={Building2}
                />
              )}
              {activeTab === 'reports' && (
                <PlaceholderPage
                  title="Reports"
                  description="Generate and download detailed reports on project progress and fund utilization"
                  icon={FileText}
                />
              )}
              {activeTab === 'analytics' && (
                <PlaceholderPage
                  title="Analytics"
                  description="View advanced analytics and insights on project performance and fund efficiency"
                  icon={BarChart3}
                />
              )}
            </>
          )}
        </div>
      </main>
      <Routes>
        <Route path="/projects/:id" element={<ProjectFundFlow />} />
      </Routes>
    </div>
  );
}

export default App;
