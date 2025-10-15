import { ArrowLeft, Building2, IndianRupee, TrendingUp, Clock, CheckCircle, AlertCircle, Mail, Phone } from 'lucide-react';
import { Project, mockFundTrails, mockTimelines, mockAgencies } from '../data/mockData';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const fundTrails = mockFundTrails.filter(trail => trail.projectId === project.id);
  const timelines = mockTimelines.filter(timeline => timeline.projectId === project.id);
  const agency = mockAgencies.find(a => a.name === project.agency);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'ongoing':
        return <Clock className="text-blue-500" size={20} />;
      case 'pending':
        return <AlertCircle className="text-gray-400" size={20} />;
      default:
        return <Clock className="text-gray-400" size={20} />;
    }
  };

  const getFundTypeColor = (type: string) => {
    switch (type) {
      case 'allocated':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'disbursed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'utilised':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </button>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-sm font-mono bg-blue-500 px-3 py-1 rounded-lg">
              {project.id}
            </span>
            <h1 className="text-3xl font-bold mt-3">{project.name}</h1>
          </div>
          <span className={`px-4 py-2 rounded-lg font-bold text-sm ${
            project.status === 'completed' ? 'bg-green-500' :
            project.status === 'ongoing' ? 'bg-blue-500' :
            project.status === 'delayed' ? 'bg-red-500' :
            'bg-gray-500'
          }`}>
            {project.status.toUpperCase()}
          </span>
        </div>

        <p className="text-blue-100 text-lg mb-6">{project.description}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-blue-200 text-sm mb-1">Location</p>
            <p className="font-semibold">{project.district}, {project.state}</p>
          </div>
          <div>
            <p className="text-blue-200 text-sm mb-1">Category</p>
            <p className="font-semibold">{project.category}</p>
          </div>
          <div>
            <p className="text-blue-200 text-sm mb-1">Progress</p>
            <p className="font-semibold">{project.progress}%</p>
          </div>
          <div>
            <p className="text-blue-200 text-sm mb-1">Start Date</p>
            <p className="font-semibold">{new Date(project.startDate).toLocaleDateString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <IndianRupee className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(project.totalBudget)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Utilised Budget</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(project.utilisedBudget)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <IndianRupee className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Remaining Budget</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(project.totalBudget - project.utilisedBudget)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Fund Trails</h2>
          </div>
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="space-y-4">
              {fundTrails.map((trail) => (
                <div key={trail.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <IndianRupee className="text-blue-600" size={20} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full border ${getFundTypeColor(trail.type)}`}>
                        {trail.type.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-600">{new Date(trail.date).toLocaleDateString('en-IN')}</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{formatCurrency(trail.amount)}</p>
                    <p className="text-sm text-gray-600 mt-1">{trail.description}</p>
                    <p className="text-xs text-gray-500 mt-2">Approved by: {trail.approvedBy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Project Timeline</h2>
          </div>
          <div className="p-6 max-h-96 overflow-y-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              <div className="space-y-6">
                {timelines.map((milestone) => (
                  <div key={milestone.id} className="relative flex gap-4">
                    <div className="flex-shrink-0 relative z-10">
                      {getStatusIcon(milestone.status)}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-900">{milestone.milestone}</h3>
                        <span className="text-xs text-gray-500">{new Date(milestone.date).toLocaleDateString('en-IN')}</span>
                      </div>
                      <p className="text-sm text-gray-600">{milestone.description}</p>
                      <span className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded ${
                        milestone.status === 'completed' ? 'bg-green-100 text-green-700' :
                        milestone.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {milestone.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {agency && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Agency Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Building2 className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Agency Name</p>
                  <p className="font-bold text-gray-900">{agency.name}</p>
                  <span className={`inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full ${
                    agency.type === 'government' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {agency.type.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail size={18} className="text-gray-400" />
                  <span className="text-sm">{agency.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone size={18} className="text-gray-400" />
                  <span className="text-sm">{agency.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Building2 size={18} className="text-gray-400" />
                  <span className="text-sm">Contact: {agency.contactPerson}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Projects</p>
              <p className="text-2xl font-bold text-gray-900">{agency.projects}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Budget Managed</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(agency.totalBudget)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
