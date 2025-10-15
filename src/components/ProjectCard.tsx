import { MapPin, Building2, Calendar, TrendingUp, IndianRupee, ChevronRight } from 'lucide-react';
import { Project } from '../data/mockData';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (projectId: string) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'ongoing':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delayed':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'pending':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden group">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {project.id}
              </span>
              <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getStatusColor(project.status)}`}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-400 transition-colors">
              {project.name}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} className="text-gray-400" />
            <span>{project.district}, {project.state}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Building2 size={16} className="text-gray-400" />
            <span className="truncate">{project.category}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-bold text-gray-900">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                project.progress >= 75
                  ? 'bg-green-500'
                  : project.progress >= 50
                  ? 'bg-blue-500'
                  : project.progress >= 25
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
              <IndianRupee size={12} />
              <span>Total Budget</span>
            </div>
            <p className="text-sm font-bold text-gray-900">{formatCurrency(project.totalBudget)}</p>
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
              <TrendingUp size={12} />
              <span>Utilised</span>
            </div>
            <p className="text-sm font-bold text-gray-900">{formatCurrency(project.utilisedBudget)}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-600 mb-4">
          <Calendar size={14} className="text-gray-400" />
          <span>
            {new Date(project.startDate).toLocaleDateString('en-IN')} - {new Date(project.expectedEndDate).toLocaleDateString('en-IN')}
          </span>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={() => onViewDetails(project.id)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-400 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 font-medium group-hover:shadow-lg"
          >
            View Details
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
