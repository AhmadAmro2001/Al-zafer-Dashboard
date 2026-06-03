import React, { useEffect, useState } from "react";
// import './AnalyticsBarChart.css';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import axios from "axios";

export default function AnalyticsBarChart() {
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState(7);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(
        `https://el-zafer-backend.onrender.com/analytics/get-analytics?days=${days}`
      );

      const data = [
        { name: "Web Logs", value: res.data.visitsWeb || 0 },
        { name: "Mobile Logs", value: res.data.visitsMobile || 0 },
        { name: "Tracking Logs", value: res.data.trackingLogs || 0 },
        { name: "Quotes Logs", value: res.data.totalQuotes || 0 },
      ];

      setChartData(data);
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [days]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mt-52 font-bold analytics-print" style={{ width: "100%", height: 400 }}>
      <div className="flex items-center gap-4 mb-5 print-hidden">
        <label className="font-bold">Show logs for last:</label>

        <input
          type="number"
          min="1"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="border border-gray-400 rounded px-3 py-2 w-24"
        />

        <span>days</span>

        <button
          onClick={handlePrint}
          className="bg-red-700 text-white px-4 py-2 rounded"
        >
          Print / Save PDF
        </button>
      </div>

      <h1 className="text-3xl text-red-700 mb-5">
        Last {days} Days Analytics
      </h1>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 30, right: 20, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value" barSize={50} fill="#3b82f6">
            <LabelList dataKey="value" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}