import { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function PlaceholderPage({ title, description, icon: Icon }: PlaceholderPageProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
          <Icon className="text-blue-400" size={40} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
        <p className="text-gray-600 text-lg max-w-md mx-auto">
          {description}
        </p>
        <div className="mt-8 inline-block px-6 py-3 bg-gray-100 text-gray-500 rounded-lg">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
