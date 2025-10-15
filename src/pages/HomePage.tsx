import { useState, useMemo } from 'react';
import Map from '../components/Map';
import Filters from '../components/Filters';
import StatsCards from '../components/StatsCards';
import ProjectCard from '../components/ProjectCard';
import { mockProjects } from '../data/mockData';

interface HomePageProps {
  onViewProject: (projectId: string) => void;
}

export default function HomePage({ onViewProject }: HomePageProps) {
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesState = !selectedState || project.state === selectedState;
      const matchesDistrict = !selectedDistrict || project.district === selectedDistrict;
      const matchesSearch = !searchQuery || project.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesState && matchesDistrict && matchesSearch;
    });
  }, [selectedState, selectedDistrict, searchQuery]);

  const stats = useMemo(() => {
    const totalBudget = filteredProjects.reduce((sum, p) => sum + p.totalBudget, 0);
    const utilisedBudget = filteredProjects.reduce((sum, p) => sum + p.utilisedBudget, 0);
    const pendingProjects = filteredProjects.filter(p => p.status === 'pending').length;

    return {
      totalProjects: filteredProjects.length,
      totalBudget,
      utilisedBudget,
      pendingProjects,
    };
  }, [filteredProjects]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Dashboard</h1>
        <p className="text-gray-600">Track government projects and fund allocation across India</p>
      </div>

      <StatsCards {...stats} />

      <Map
        projects={filteredProjects}
        selectedState={selectedState}
        onStateSelect={setSelectedState}
        selectedDistrict={selectedDistrict}
        onDistrictChange={setSelectedDistrict}
      />

      <Filters
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        searchQuery={searchQuery}
        onStateChange={setSelectedState}
        onDistrictChange={setSelectedDistrict}
        onSearchChange={setSearchQuery}
      />

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Projects {filteredProjects.length > 0 && `(${filteredProjects.length})`}
          </h2>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-200">
            <p className="text-gray-500 text-lg">No projects found matching your filters</p>
            <button
              onClick={() => {
                setSelectedState('');
                setSelectedDistrict('');
                setSearchQuery('');
              }}
              className="mt-4 text-blue-400 hover:text-blue-500 font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={onViewProject}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
