import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AppDetails = () => {
    const { id } = useParams();
    const [app, setApp] = useState(null);
    const [installed, setInstalled] = useState(false);
    useEffect(() => {
        fetch("/appsData.json")
            .then((res) => res.json())
            .then((data) => {
                const found = data.find((item) => item.id === parseInt(id));
                setApp(found)

            });
    }, [id])
    if (!app) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <p className='text-lg text-gray-500 font-medium'>Loading...</p>

            </div>
        );
    }
    const handleInstall = () => {
        setInstalled(true);
        toast.success(`${app.title} Installed Successful`, {
            position: "top-center",
        })
    }
    return (
        <div className='max-w-6xl mx-auto px-4 py-12'>
            {/* app info */}
            <div className='flex-flex-col md:flex-row items-center gap-8'>
                <img
                    className='w-64 h-64 object-cover rounded-2xl shadow-md'
                    src={app.image}
                    alt={app.title} />
            </div>
            <div className='flex-1'>
                <h1 className='text-4xl font-bold text-gray-800 mb-2'>{app.title}</h1>
                <p className='text-gray-500 mb-4'>{app.companyName}</p>
                <div className='flex flex-wrap gap-6 text-gray-700 mb-6'>
                    <p>
                        <span className='font-semibold'>{app.ratingAvg}</span>
                        Average rating
                    </p>
                    <p>
                        {" "}
                        <span className='font-semibold'>{app.downloads.toLocaleString()}</span>{" "}
                        downloads
                    </p>
                    <p>
                        {" "}
                        <span className='font-semibold'>{app.reviews}</span>
                        Reviews
                    </p>
                 
                </div>
                <button className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${installed ? "bg-gray-400 text-white cursor-not-allowed":"bg-[#632EE3] text-white hover:bg-[#4b23b3]"}`} onClick={handleInstall} disabled={installed}>
                    {installed ? "Installed":"install"}
                </button>
            </div>
            {/* charts section */}
            <div className='mt-12'>
                <h2 className='text-2xl font-bold mb-4 text-gray-800'>Rating</h2>
                <div className='w-full h-80 bg-white rounded-2xl shadow-sm p-4'>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={app.ratings}>
                        <XAxis dataKey="name"></XAxis>
                        <YAxis></YAxis>
                       <Tooltip/>
                        <Bar dataKey="count" fill='red'></Bar>
                        </BarChart>

                    </ResponsiveContainer>
                    {/* description */}
               
                </div>
                     <div className='mt-12'>
                        <h2 className='text-2xl font-bold mb-4 text-gray-800'>About {app.title}</h2>
                        <p>{app.description}</p>


                    </div>
                    
                    <ToastContainer></ToastContainer>
            </div>
        </div>
        
       
    );
};

export default AppDetails;