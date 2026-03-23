import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
export default function DashboardHome() {
    let navigate = useNavigate();
  return <>
      <div className='mt-52 flex justify-around'>
        <button onClick={()=>navigate('/contact-info')} className='text-2xl font-semibold border-0 main-gradient p-3 text-white rounded-xl'>Contact Info</button>
        <button onClick={()=>navigate('/news-info')} className='text-2xl font-semibold border-0 main-gradient py-3 px-6 text-white rounded-xl'>New Info</button>
        <button onClick={()=>navigate('/analysis')} className='text-2xl font-semibold border-0 main-gradient py-3 px-6 text-white rounded-xl'>Analysis</button>
      </div>
    </>
}
