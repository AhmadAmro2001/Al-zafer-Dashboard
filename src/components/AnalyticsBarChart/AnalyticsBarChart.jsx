import React, { useEffect, useState } from 'react'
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
import axios from 'axios';
export default function AnalyticsBarChart() {
    const [chartData, setChartData] = useState([]);

  useEffect(() => {
    axios
      .get("https://el-zafer-backend.onrender.com/analytics/get-analytics")
      .then((res) => {
        const data = [
          { name: "Web Logs", value: res.data.visitsWeb || 0 },
          { name: "Mobile Logs", value: res.data.visitsMobile || 0 },
          { name: "Tracking Logs", value: res.data.trackingLogs || 0 },
        ];
        console.log(data);
        
        setChartData(data);
      })
      .catch((err) => {
        console.error("Failed to fetch analytics:", err);
      });
  }, []);
  return <>
      <div className='mt-52 font-bold' style={{ width: "100%", height: 400 }}>
      <h1 className='text-3xl text-red-700 mb-5'>Last Week Analytics</h1>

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
            <LabelList dataKey="value"  position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
    </>
}

