"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  dailyBOLData,
  getMarchSummary,
  getWeeklyData,
  loadFinancials,
} from "@/data/march2026";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function KPICard({
  title,
  value,
  subtitle,
  color,
}: {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </p>
      </div>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

function PlaceholderBanner() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6">
      <p className="text-sm text-amber-800">
        <strong>Note:</strong> Invoice and margin figures are placeholder data.
        Connect Zoho Books API to pull live financials. BOL count (59) is
        verified from Slack + email cross-reference.
      </p>
    </div>
  );
}

export default function Dashboard() {
  const summary = useMemo(() => getMarchSummary(), []);
  const weeklyData = useMemo(() => getWeeklyData(), []);

  const dailyChartData = useMemo(
    () =>
      dailyBOLData.map((d) => ({
        date: new Date(d.date + "T00:00:00").toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        loads: d.count,
      })),
    []
  );

  const marginByLoad = useMemo(() => {
    return loadFinancials
      .sort((a, b) => {
        const numA = parseInt(a.bolId.replace("BOL-", ""));
        const numB = parseInt(b.bolId.replace("BOL-", ""));
        return numA - numB;
      })
      .map((l) => ({
        bol: l.bolId.replace("BOL-", "#"),
        margin: l.grossMarginPct,
        grossProfit: l.grossProfit,
      }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                V3 Logistics
              </h1>
              <p className="text-sm text-gray-500">Management Dashboard</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">March 2026</p>
              <p className="text-xs text-gray-400">
                Last updated: Apr 3, 2026
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <PlaceholderBanner />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <KPICard
            title="Loads Processed"
            value={summary.totalLoads.toString()}
            subtitle="Unique AES tickets (BOLs) in March"
            color="bg-blue-500"
          />
          <KPICard
            title="Total Invoiced"
            value={formatCurrency(summary.totalInvoiced)}
            subtitle={`Avg ${formatCurrency(summary.avgRevenuePerLoad)} per load`}
            color="bg-green-500"
          />
          <KPICard
            title="Avg Gross Margin"
            value={`${summary.avgGrossMarginPct}%`}
            subtitle={`${formatCurrency(summary.avgGrossMarginPerLoad)} avg profit per load`}
            color="bg-purple-500"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Loads Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Daily Loads Processed
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="loads" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Revenue & Profit */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Weekly Revenue vs Gross Profit
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis
                  tick={{ fontSize: 12 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                />
                <Legend />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="grossProfit"
                  name="Gross Profit"
                  fill="#8b5cf6"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Gross Margin % by Load
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={marginByLoad}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="bol" tick={{ fontSize: 10 }} interval={2} />
              <YAxis
                tick={{ fontSize: 12 }}
                domain={[0, 60]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                formatter={(value, name) =>
                  name === "Gross Margin %" ? `${value}%` : formatCurrency(Number(value))
                }
              />
              <Line
                type="monotone"
                dataKey="margin"
                name="Gross Margin %"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BOL Detail Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            March 2026 — Load Detail
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Date
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    BOLs Pushed to OI
                  </th>
                  <th className="text-right py-3 px-2 font-medium text-gray-500">
                    Count
                  </th>
                  <th className="text-right py-3 px-2 font-medium text-gray-500">
                    Revenue*
                  </th>
                  <th className="text-right py-3 px-2 font-medium text-gray-500">
                    COGS*
                  </th>
                  <th className="text-right py-3 px-2 font-medium text-gray-500">
                    Gross Profit*
                  </th>
                </tr>
              </thead>
              <tbody>
                {dailyBOLData.map((day) => {
                  const dayFinancials = loadFinancials.filter((f) =>
                    day.bols.includes(f.bolId)
                  );
                  const dayRevenue = dayFinancials.reduce(
                    (s, f) => s + f.invoiceAmount,
                    0
                  );
                  const dayCogs = dayFinancials.reduce(
                    (s, f) => s + f.cogs,
                    0
                  );
                  const dayProfit = dayFinancials.reduce(
                    (s, f) => s + f.grossProfit,
                    0
                  );

                  return (
                    <tr
                      key={day.date}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-2 text-gray-700">
                        {new Date(day.date + "T00:00:00").toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="py-3 px-2 text-gray-600 font-mono text-xs">
                        {day.bols.join(", ")}
                      </td>
                      <td className="py-3 px-2 text-right font-medium text-gray-900">
                        {day.count}
                      </td>
                      <td className="py-3 px-2 text-right text-gray-700">
                        {formatCurrency(dayRevenue)}
                      </td>
                      <td className="py-3 px-2 text-right text-gray-700">
                        {formatCurrency(dayCogs)}
                      </td>
                      <td className="py-3 px-2 text-right text-green-600 font-medium">
                        {formatCurrency(dayProfit)}
                      </td>
                    </tr>
                  );
                })}
                {/* Totals row */}
                <tr className="border-t-2 border-gray-300 font-semibold">
                  <td className="py-3 px-2 text-gray-900">Total</td>
                  <td className="py-3 px-2"></td>
                  <td className="py-3 px-2 text-right text-gray-900">
                    {summary.totalLoads}
                  </td>
                  <td className="py-3 px-2 text-right text-gray-900">
                    {formatCurrency(summary.totalInvoiced)}
                  </td>
                  <td className="py-3 px-2 text-right text-gray-900">
                    {formatCurrency(summary.totalCogs)}
                  </td>
                  <td className="py-3 px-2 text-right text-green-600">
                    {formatCurrency(summary.totalGrossProfit)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            * Revenue, COGS, and Gross Profit are placeholder figures. Connect
            Zoho Books API for live data.
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-gray-400 pb-8">
          V3 Logistics Management Dashboard &middot; Powered by SentryX
        </footer>
      </main>
    </div>
  );
}
