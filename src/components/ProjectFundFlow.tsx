import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
import { ArrowDownCircle, AlertCircle, CheckCircle } from "lucide-react";

const COLORS = ["#22c55e", "#3b82f6", "#eab308", "#ef4444", "#8b5cf6"];

const mockProjectDetails = {
  id: "PROJ-2024-001",
  name: "Smart City Infrastructure Development",
  state: "Maharashtra",
  district: "Mumbai",
  agency: "MMRDA",
  totalBudget: 5000,
  utilisedBudget: 3200,
  startDate: "2023-01-15",
  expectedEndDate: "2025-12-31",
  status: "Ongoing",
  fundFlow: [
    {
      stage: "Central Govt → State",
      amount: 1500,
      date: "2023-03-05",
      delay: false,
      reason: "-",
    },
    {
      stage: "State → District",
      amount: 1000,
      date: "2023-05-10",
      delay: true,
      reason: "Approval process delay",
    },
    {
      stage: "District → Agency",
      amount: 500,
      date: "2023-06-01",
      delay: false,
      reason: "-",
    },
    {
      stage: "Agency → Beneficiary",
      amount: 200,
      date: "2023-07-01",
      delay: true,
      reason: "Bank transfer issue",
    },
  ],
  utilisation: [
    { name: "Infrastructure", value: 1800 },
    { name: "Technology", value: 700 },
    { name: "Wages", value: 400 },
    { name: "Administration", value: 200 },
    { name: "Maintenance", value: 100 },
  ],
};

export default function ProjectFundFlow() {
  const { id } = useParams();
  const project = mockProjectDetails; // (fetch dynamically in real app)

  return (
    <div className="p-6 space-y-8">
      <Link to="/projects" className="text-blue-600 hover:underline">
        ← Back to Projects
      </Link>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold">{project.name}</h1>
        <p className="text-gray-600">
          {project.state}, {project.district} — Managed by{" "}
          <b>{project.agency}</b>
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card title="Total Budget" value={`₹${project.totalBudget} Cr`} color="blue" />
        <Card title="Utilised" value={`₹${project.utilisedBudget} Cr`} color="green" />
        <Card
          title="Duration"
          value={`${project.startDate} → ${project.expectedEndDate}`}
          color="yellow"
        />
      </motion.div>

      {/* FUND FLOW TIMELINE */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-semibold mb-6">Fund Flow Timeline</h2>

        <div className="relative border-l-4 border-blue-500 ml-6">
          {project.fundFlow.map((f, i) => (
            <motion.div
              key={i}
              className="mb-8 ml-4 relative"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div
                className={`absolute -left-[30px] flex items-center justify-center w-6 h-6 rounded-full ${
                  f.delay ? "bg-red-500" : "bg-green-500"
                }`}
              >
                {f.delay ? (
                  <AlertCircle size={14} color="white" />
                ) : (
                  <CheckCircle size={14} color="white" />
                )}
              </div>
              <div className="bg-gray-50 border rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-800">{f.stage}</h3>
                <p className="text-sm text-gray-600">
                  Amount: ₹{f.amount} Cr | Date: {f.date}
                </p>
                {f.delay && (
                  <p className="text-red-600 text-sm mt-1">
                    ⏱ Delay Reason: {f.reason}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* UTILISATION FLOW */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-md p-6"
      >
        <h2 className="text-2xl font-semibold mb-4">Fund Utilisation Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={project.utilisation}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {project.utilisation.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </motion.section>
    </div>
  );
}

// ✅ Reusable summary card
function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: "blue" | "green" | "yellow";
}) {
  const colorClasses = {
    blue: "bg-blue-100 border-blue-500",
    green: "bg-green-100 border-green-500",
    yellow: "bg-yellow-100 border-yellow-500",
  }[color];
  return (
    <div className={`border-l-4 ${colorClasses} p-4 rounded-lg shadow-sm`}>
      <p className="text-gray-700">{title}</p>
      <h2 className="text-xl font-semibold">{value}</h2>
    </div>
  );
}
