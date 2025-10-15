export interface Project {
  id: string;
  name: string;
  state: string;
  district: string;
  agency: string;
  totalBudget: number;
  utilisedBudget: number;
  progress: number;
  status: 'ongoing' | 'completed' | 'delayed' | 'pending';
  startDate: string;
  expectedEndDate: string;
  actualEndDate?: string;
  category: string;
  description: string;
  coordinates: { lat: number; lng: number };
}

export interface FundTrail {
  id: string;
  projectId: string;
  date: string;
  amount: number;
  type: 'allocated' | 'disbursed' | 'utilised';
  description: string;
  approvedBy: string;
}

export interface Timeline {
  id: string;
  projectId: string;
  date: string;
  milestone: string;
  status: 'completed' | 'ongoing' | 'pending';
  description: string;
}

export interface Agency {
  id: string;
  name: string;
  type: 'government' | 'private';
  projects: number;
  totalBudget: number;
  contactPerson: string;
  email: string;
  phone: string;
}

export const STATES = [
  'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Gujarat',
  'Rajasthan', 'West Bengal', 'Madhya Pradesh', 'Delhi', 'Punjab'
];

export const DISTRICTS: Record<string, string[]> = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane'],
  'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Meerut'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain'],
  'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda']
};

export const mockProjects: Project[] = [
  {
    id: 'PROJ-2024-001',
    name: 'Smart City Infrastructure Development',
    state: 'Maharashtra',
    district: 'Mumbai',
    agency: 'Mumbai Metropolitan Region Development Authority',
    totalBudget: 50000000000,
    utilisedBudget: 32000000000,
    progress: 64,
    status: 'ongoing',
    startDate: '2023-01-15',
    expectedEndDate: '2025-12-31',
    category: 'Infrastructure',
    description: 'Development of smart city infrastructure including roads, public transport, and digital connectivity',
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: 'PROJ-2024-002',
    name: 'Rural Electrification Project',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    agency: 'UP Power Corporation Ltd',
    totalBudget: 15000000000,
    utilisedBudget: 14500000000,
    progress: 97,
    status: 'ongoing',
    startDate: '2022-06-01',
    expectedEndDate: '2024-03-31',
    category: 'Energy',
    description: 'Providing electricity access to remote rural areas',
    coordinates: { lat: 26.8467, lng: 80.9462 }
  },
  {
    id: 'PROJ-2024-003',
    name: 'Metro Rail Phase 3',
    state: 'Karnataka',
    district: 'Bangalore',
    agency: 'Bangalore Metro Rail Corporation',
    totalBudget: 80000000000,
    utilisedBudget: 48000000000,
    progress: 60,
    status: 'ongoing',
    startDate: '2023-03-20',
    expectedEndDate: '2027-06-30',
    category: 'Transport',
    description: 'Extension of metro rail network covering 120 km',
    coordinates: { lat: 12.9716, lng: 77.5946 }
  },
  {
    id: 'PROJ-2023-045',
    name: 'Water Supply Enhancement',
    state: 'Tamil Nadu',
    district: 'Chennai',
    agency: 'Chennai Metropolitan Water Supply',
    totalBudget: 12000000000,
    utilisedBudget: 12000000000,
    progress: 100,
    status: 'completed',
    startDate: '2021-01-10',
    expectedEndDate: '2023-12-31',
    actualEndDate: '2023-11-20',
    category: 'Water',
    description: 'Improving water supply infrastructure and distribution network',
    coordinates: { lat: 13.0827, lng: 80.2707 }
  },
  {
    id: 'PROJ-2024-004',
    name: 'Highway Expansion Project',
    state: 'Gujarat',
    district: 'Ahmedabad',
    agency: 'Gujarat State Road Development Corporation',
    totalBudget: 25000000000,
    utilisedBudget: 8000000000,
    progress: 32,
    status: 'delayed',
    startDate: '2023-08-01',
    expectedEndDate: '2025-07-31',
    category: 'Infrastructure',
    description: '6-lane highway expansion connecting major cities',
    coordinates: { lat: 23.0225, lng: 72.5714 }
  },
  {
    id: 'PROJ-2024-005',
    name: 'Digital Education Initiative',
    state: 'Delhi',
    district: 'New Delhi',
    agency: 'Delhi Education Department',
    totalBudget: 5000000000,
    utilisedBudget: 1200000000,
    progress: 24,
    status: 'ongoing',
    startDate: '2024-01-01',
    expectedEndDate: '2025-12-31',
    category: 'Education',
    description: 'Digital infrastructure for 2000+ government schools',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: 'PROJ-2024-006',
    name: 'Solid Waste Management System',
    state: 'Maharashtra',
    district: 'Pune',
    agency: 'Pune Municipal Corporation',
    totalBudget: 8000000000,
    utilisedBudget: 3200000000,
    progress: 40,
    status: 'ongoing',
    startDate: '2023-05-15',
    expectedEndDate: '2025-05-15',
    category: 'Environment',
    description: 'Modern waste management and recycling facility',
    coordinates: { lat: 18.5204, lng: 73.8567 }
  },
  {
    id: 'PROJ-2024-007',
    name: 'Healthcare Infrastructure Upgrade',
    state: 'Rajasthan',
    district: 'Jaipur',
    agency: 'Rajasthan Medical Services Corporation',
    totalBudget: 18000000000,
    utilisedBudget: 0,
    progress: 0,
    status: 'pending',
    startDate: '2024-04-01',
    expectedEndDate: '2026-03-31',
    category: 'Healthcare',
    description: 'Upgrading 50+ primary health centers with modern facilities',
    coordinates: { lat: 26.9124, lng: 75.7873 }
  }
];

export const mockFundTrails: FundTrail[] = [
  {
    id: 'FT-001',
    projectId: 'PROJ-2024-001',
    date: '2023-01-15',
    amount: 10000000000,
    type: 'allocated',
    description: 'Initial budget allocation for Phase 1',
    approvedBy: 'Ministry of Urban Development'
  },
  {
    id: 'FT-002',
    projectId: 'PROJ-2024-001',
    date: '2023-02-01',
    amount: 8000000000,
    type: 'disbursed',
    description: 'First tranche released',
    approvedBy: 'Finance Department'
  },
  {
    id: 'FT-003',
    projectId: 'PROJ-2024-001',
    date: '2023-06-30',
    amount: 7500000000,
    type: 'utilised',
    description: 'Q1-Q2 expenditure on infrastructure',
    approvedBy: 'Project Director'
  },
  {
    id: 'FT-004',
    projectId: 'PROJ-2024-001',
    date: '2023-07-15',
    amount: 15000000000,
    type: 'allocated',
    description: 'Phase 2 budget allocation',
    approvedBy: 'Ministry of Urban Development'
  },
  {
    id: 'FT-005',
    projectId: 'PROJ-2024-001',
    date: '2023-08-01',
    amount: 12000000000,
    type: 'disbursed',
    description: 'Second tranche released',
    approvedBy: 'Finance Department'
  },
  {
    id: 'FT-006',
    projectId: 'PROJ-2024-001',
    date: '2023-12-31',
    amount: 11500000000,
    type: 'utilised',
    description: 'Q3-Q4 expenditure on infrastructure',
    approvedBy: 'Project Director'
  }
];

export const mockTimelines: Timeline[] = [
  {
    id: 'TL-001',
    projectId: 'PROJ-2024-001',
    date: '2023-01-15',
    milestone: 'Project Initiation',
    status: 'completed',
    description: 'Project kick-off and initial planning completed'
  },
  {
    id: 'TL-002',
    projectId: 'PROJ-2024-001',
    date: '2023-03-30',
    milestone: 'Site Survey & Assessment',
    status: 'completed',
    description: 'Complete site assessment and feasibility study'
  },
  {
    id: 'TL-003',
    projectId: 'PROJ-2024-001',
    date: '2023-06-15',
    milestone: 'Design & Planning Phase',
    status: 'completed',
    description: 'Detailed project design and planning finalized'
  },
  {
    id: 'TL-004',
    projectId: 'PROJ-2024-001',
    date: '2023-12-31',
    milestone: 'Phase 1 Construction',
    status: 'completed',
    description: 'First phase of infrastructure development'
  },
  {
    id: 'TL-005',
    projectId: 'PROJ-2024-001',
    date: '2024-06-30',
    milestone: 'Phase 2 Construction',
    status: 'ongoing',
    description: 'Second phase infrastructure work in progress'
  },
  {
    id: 'TL-006',
    projectId: 'PROJ-2024-001',
    date: '2024-12-31',
    milestone: 'Digital Integration',
    status: 'pending',
    description: 'Integration of smart systems and IoT devices'
  },
  {
    id: 'TL-007',
    projectId: 'PROJ-2024-001',
    date: '2025-06-30',
    milestone: 'Testing & Commissioning',
    status: 'pending',
    description: 'System testing and quality assurance'
  },
  {
    id: 'TL-008',
    projectId: 'PROJ-2024-001',
    date: '2025-12-31',
    milestone: 'Project Completion',
    status: 'pending',
    description: 'Final handover and project closure'
  }
];

export const mockAgencies: Agency[] = [
  {
    id: 'AG-001',
    name: 'Mumbai Metropolitan Region Development Authority',
    type: 'government',
    projects: 12,
    totalBudget: 125000000000,
    contactPerson: 'Dr. Rajesh Kumar',
    email: 'rajesh.kumar@mmrda.gov.in',
    phone: '+91-22-2652-7678'
  },
  {
    id: 'AG-002',
    name: 'UP Power Corporation Ltd',
    type: 'government',
    projects: 8,
    totalBudget: 45000000000,
    contactPerson: 'Mr. Amit Sharma',
    email: 'amit.sharma@uppcl.gov.in',
    phone: '+91-522-2286-452'
  },
  {
    id: 'AG-003',
    name: 'Bangalore Metro Rail Corporation',
    type: 'government',
    projects: 5,
    totalBudget: 180000000000,
    contactPerson: 'Ms. Priya Nair',
    email: 'priya.nair@bmrc.gov.in',
    phone: '+91-80-2234-5678'
  },
  {
    id: 'AG-004',
    name: 'Chennai Metropolitan Water Supply',
    type: 'government',
    projects: 15,
    totalBudget: 65000000000,
    contactPerson: 'Mr. Suresh Babu',
    email: 'suresh.babu@cmwssb.gov.in',
    phone: '+91-44-2234-5678'
  },
  {
    id: 'AG-005',
    name: 'Gujarat State Road Development Corporation',
    type: 'government',
    projects: 18,
    totalBudget: 95000000000,
    contactPerson: 'Mr. Ketan Patel',
    email: 'ketan.patel@gsrdc.gov.in',
    phone: '+91-79-2657-8900'
  }
];
