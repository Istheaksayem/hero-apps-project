import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';

const MyInstallation = () => {
    const [installedApps,setInstalledApps]=useState([])

    const [sortOrder,setSortOder]=useState("")
    useEffect(()=>{
        const stored =JSON.parse(localStorage.getItem("installedApps"))||[];
        setInstalledApps(stored)
    },[])
    const handleUninstall=(id)=>{
        const updated =installedApps.filter((app)=> app.id !==id);
        setInstalledApps(updated)
        localStorage.setItem("installedApps",JSON.stringify(updated));
        toast.warn("App uninstall successfully ")
    };

    const handleSortChange = (e) => {
        const value =e.target.value;
        setSortOder(value);

        let sortedApps =[...installedApps];
        if(value === 'high-low'){
            sortedApps.sort((a,b)=>a.size -b.size)
        }
        setInstalledApps(sortedApps);
    }
    return (
        <div className='max-w-6xl mx-auto px-4 py-12'>
            <h1 className='text-3xl font-bold mb-8 text-gray-800 text-center'>Your Installed Apps</h1>
            <p className='text-gray-500 text-center'>Explore All Trending Apps on the Market developed by us</p>
          {/* Dropdown for sorting */}
      {installedApps.length > 0 && (
        <div className="flex justify-end mb-6">
          <select
            value={sortOrder}
            onChange={handleSortChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
          >
            <option value="">Sort by size</option>
            <option value="high-low">High-Low</option>
            <option value="low-high">Low-High</option>
          </select>
        </div>
)}



            {installedApps.length ===0 ?( <p className='text-gray-500 text-center mt-20'>
                No apps installed yet
            </p>
            ):( 
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
                {installedApps.map((app) => ( 
                    <div key={app.id}
                    className='bg-white p-4 rounded-2xl shadow hover:shadow-md transition'
                    >
                        <img
                        className='w-full h-40 object-cover rounded-xl mb-4'
                        src={app.image}
                         alt={app.title}
                          />
                          <h2 className='text-lg font-semibold'>{app.title}</h2>
                          <p className='text-gray-500 mb-3'>{app.companyName}</p>
                          <button 
                          className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition'
                          onClick={()=> handleUninstall(app.id)}>
                            Uninstall
                          </button>
                          </div>
                ))}
                </div>

            )}
            <ToastContainer position='top-center'></ToastContainer>
        </div>
    );
};

export default MyInstallation;