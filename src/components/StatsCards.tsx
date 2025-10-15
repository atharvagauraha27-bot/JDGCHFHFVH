import { Folder, IndianRupee, TrendingUp, Clock } from 'lucide-react';

interface StatsCardsProps {
  totalProjects: number;
  totalBudget: number;
  utilisedBudget: number;
  pendingProjects: number;
}

export default function StatsCards({ totalProjects, totalBudget, utilisedBudget, pendingProjects }: StatsCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const utilisationPercentage = ((utilisedBudget / totalBudget) * 100).toFixed(1);

  const stats = [
    {
      title: 'Total Projects',
      value: totalProjects.toString(),
      icon: Folder,
      bgColor: 'bg-gradient-to-br from-blue-500 to-blue-400',
      iconBg: 'bg-blue-400',
    },
    {
      title: 'Total Budget',
      value: formatCurrency(totalBudget),
      icon: IndianRupee,
      bgColor: 'bg-gradient-to-br from-green-500 to-green-600',
      iconBg: 'bg-green-400',
    },
    {
      title: 'Budget Utilised',
      value: formatCurrency(utilisedBudget),
      subValue: `${utilisationPercentage}%`,
      icon: TrendingUp,
      bgColor: 'bg-gradient-to-br from-orange-500 to-orange-600',
      iconBg: 'bg-orange-400',
    },
    {
      title: 'Pending Projects',
      value: pendingProjects.toString(),
      icon: Clock,
      bgColor: 'bg-gradient-to-br from-red-500 to-red-600',
      iconBg: 'bg-red-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className={`${stat.bgColor} rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-all duration-300`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-medium opacity-90 mb-2">{stat.title}</p>
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                {stat.subValue && (
                  <p className="text-sm opacity-90">{stat.subValue} of total</p>
                )}
              </div>
              <div className={`${stat.iconBg} p-3 rounded-lg`}>
                <Icon size={24} />
              </div>
            </div>
            <div className="h-1 bg-white bg-opacity-20 rounded-full">
              <div className="h-full bg-white rounded-full w-3/4"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
