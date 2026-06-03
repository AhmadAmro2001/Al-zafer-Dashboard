import React, { useEffect, useState } from 'react'
import AnalyticsBarChart from '../AnalyticsBarChart/AnalyticsBarChart'

export default function AnalysisPage() {
    
  return <>
      <div className="analysis-page bg-white rounded-xl p-10 shadow-md min-h-[80vh]">
        <AnalyticsBarChart />
      </div>
    </>
}


