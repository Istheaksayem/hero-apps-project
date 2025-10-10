import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { MdOutlineStarPurple500 } from "react-icons/md";

const TopApps = () => {
    const [apps, setApps] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("/appsData.json")
            .then((res) => res.json())
            .then((data) => {
                const topEight = data.slice(0, 8);
                setApps(topEight)
            });
    }, [])


    return (
        <div >
            {/* section title */}
            <div>
                <h2 className='text-3xl font-bold text-[#001931] text-center'>Trending Apps</h2>
                <p className='text-[#627382] text-center mb-5'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            {/* grid layout */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {apps.map((app) => (
                    <div key={app.id}
                        onClick={() => navigate(`/app/${app.id}`)}
                        className='bg-white shadow-md rounded-2xl p-4 cursor-pointer hover:shadow-lg transition-all border border-gray-100'
                    >
                        <img
                            src={app.image}
                            alt={app.title}
                            className="w-full h-40  rounded-xl mb-4"
                        />
                        <h3 className='text-lg font-semibold text-gray-800 mb-1'>{app.title}</h3>
                        <p className='text-sm text-gray-500 mb-2'>{app.companyName}</p>
                        <div className='flex justify-between text-sm text-gray-600'>
                            <span><FaCloudDownloadAlt /> {app.downloads.toLocaleString()}</span>
                            <span><MdOutlineStarPurple500 />{app.ratingAvg}</span>
                        </div>
                    </div>
                ))}


            </div>
            <div className='flex justify-center mt-5 mb-2'>
                <button onClick={() => navigate("/allApps")} className='text-white bg-[#632EE3] px-4 py-2 rounded-lg hover:bg-[#4f22b8] transition-all '>
                    Show All
                </button>
            </div>
        </div>
    );
};

export default TopApps;