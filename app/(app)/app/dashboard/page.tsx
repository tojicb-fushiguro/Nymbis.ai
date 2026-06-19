import { MOCK_METRICS, MOCK_CONVERSATIONS } from "@/lib/mockData";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Good morning! Your AI handled{" "}
          <span className="font-semibold text-indigo-700">4 calls</span> overnight.
        </p>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {MOCK_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow"
          >
            <p className="text-sm font-medium text-gray-500 mb-1">{metric.title}</p>
            <p className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</p>
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                {metric.trend}
              </span>
              <span className="text-xs text-gray-400">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Conversations */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Recent Conversations</h2>
          <Link
            href="/app/conversations"
            className="text-sm text-indigo-700 font-medium hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Intent
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_CONVERSATIONS.map((conv) => (
                <tr key={conv.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{conv.date}</td>
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {conv.customer}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{conv.intent}</td>
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{conv.duration}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={conv.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Booked: "bg-emerald-100 text-emerald-700",
    "Follow-up": "bg-amber-100 text-amber-700",
    Resolved: "bg-gray-100 text-gray-600",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
