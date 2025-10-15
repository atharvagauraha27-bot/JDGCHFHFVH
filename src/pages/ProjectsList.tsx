import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Filter } from "lucide-react";

const mockProjects = [
  {
    id: "PROJ-2024-001",
    name: "Smart City Infrastructure",
    state: "Maharashtra",
    district: "Mumbai",
    fundStatus: "Utilising",
    released: 320,
    total: 500,
    progress: 64,
  },
  {
    id: "PROJ-2024-002",
    name: "Rural Electrification",
    state: "Uttar Pradesh",
    district: "Lucknow",
    fundStatus: "Utilised",
    released: 145,
    total: 150,
    progress: 97,
  },
  {
    id: "PROJ-2024-003",
    name: "Irrigation Project",
    state: "Bihar",
    district: "Patna",
    fundStatus: "Released",
    released: 40,
    total: 200,
    progress: 20,
  },
];

export default function ProjectsList() {
  const [search, setSearch] = useState("project");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    return mockProjects.filter(
      (p) =>
        (p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.state.toLowerCase().includes(search.toLowerCase()) ||
          p.district.toLowerCase().includes(search.toLowerCase())) &&
        (status === "All" || p.fundStatus === status)
    );
  }, [search, status]);

  const totalFunds = mockProjects.reduce((a, b) => a + b.total, 0);
  const releasedFunds = mockProjects.reduce((a, b) => a + b.released, 0);
  const avgProgress = Math.round(
    mockProjects.reduce((a, b) => a + b.progress, 0) / mockProjects.length
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Government Project Fund Tracker
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-xl shadow-sm">
          <p className="text-gray-600">Total Sanctioned Funds</p>
          <h2 className="text-xl font-semibold">₹{totalFunds} Cr</h2>
        </div>
        <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-xl shadow-sm">
          <p className="text-gray-600">Funds Released</p>
          <h2 className="text-xl font-semibold">₹{releasedFunds} Cr</h2>
        </div>
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-xl shadow-sm">
          <p className="text-gray-600">Average Progress</p>
          <h2 className="text-xl font-semibold">{avgProgress}%</h2>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by name, state, or district"
            className="pl-9 pr-3 py-2 border rounded-xl w-full outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-600" />
          <select
            className="border px-3 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>All</option>
            <option>Released</option>
            <option>Reached</option>
            <option>Utilising</option>
            <option>Utilised</option>
          </select>
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3 border">Project</th>
              <th className="text-left p-3 border">State</th>
              <th className="text-left p-3 border">District</th>
              <th className="text-left p-3 border">Status</th>
              <th className="text-left p-3 border">Released/Total</th>
              <th className="text-left p-3 border">Progress</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr
                key={p.id}
                className="hover:bg-blue-50 transition cursor-pointer"
              >
                <td className="p-3 border text-blue-700 font-medium">
                  <Link to={`/projects/${p.id}`}>{p.name}</Link>
                </td>
                <td className="p-3 border">{p.state}</td>
                <td className="p-3 border">{p.district}</td>
                <td className="p-3 border">
                  <span
                    className={`px-2 py-1 rounded-full text-sm font-medium ${
                      p.fundStatus === "Utilised"
                        ? "bg-green-200 text-green-800"
                        : p.fundStatus === "Utilising"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {p.fundStatus}
                  </span>
                </td>
                <td className="p-3 border">
                  ₹{p.released} / ₹{p.total} Cr
                </td>
                <td className="p-3 border">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full"
                      style={{ width: `${p.progress}%` }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
