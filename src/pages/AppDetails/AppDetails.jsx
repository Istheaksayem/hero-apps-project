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
                const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
                const isInstalled = installedApps.some((a) => a.id === found.id);
                setInstalled(isInstalled)
                    ;


            });
    }, [id])
    if (!app) return <p className='text-center mt-20 text-gray-500'>loading...</p>


    const handleInstall = () => {
        const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
        const alreadyInstalled = installedApps.some((a) => a.id === app.id);
        if (alreadyInstalled) {
            toast.info("this is already install")
            setInstalled(true)
            return;
        }
        installedApps.push(app);
        localStorage.setItem("installedApps", JSON.stringify(installedApps));
        setInstalled(true);
        toast.success(`${app.title} installed successful`);
    };

    return (
        <div className='max-w-6xl mx-auto px-4 py-12'>
            {/* app info */}
            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Left side: Image */}
                <div className="flex-shrink-0">
                    <img
                        className="w-64 h-64 object-cover rounded-2xl shadow-md"
                        src={app.image}
                        alt={app.title}
                    />
                </div>

                {/* Right side: Text content */}
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        {app.title}
                    </h1>
                    <p className="text-gray-400 mb-4">Developed by {app.companyName}</p>

                    <div className="flex flex-wrap gap-6 text-gray-700 mb-6">
                        <div>
                            <img src="/Vector.png" alt="" />
                            <p> Average rating</p>
                            <span className="font-bold">
                            {app.ratingAvg}</span>
                        </div>
                        <div>
                            <img src="/fi_18110198.png" alt="" />
                                  <p>downloads</p>
                            <span className="font-bold">
                            {app.downloads}</span> 
                            
                        </div>
                        <div>
                            <img src="/fi_17817684.png" alt="" />
                            <p>Reviews</p>
                            <span className="font-bold">
                                {app.reviews}</span> 
                        </div>
                    </div>

                    <button
                        className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${installed
                                ? "bg-gray-400 text-white cursor-not-allowed"
                                : "bg-[#632EE3] text-white hover:bg-[#4b23b3]"
                            }`}
                        onClick={handleInstall}
                        disabled={installed}
                    >
                        {installed ? "Installed" : "Install"}
                    </button>
                </div>
            </div>
            {/* charts section */}
            <div className='mt-12'>
                <h2 className='text-2xl font-bold mb-4 text-gray-800'>Rating</h2>
                <div className=' h-96 bg-white shadow-sm p-4'>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={app.ratings}
                            layout='vertical'
                            margin={{ top: 10, right: 10, left: 60, bottom: 10 }}>
                            <XAxis type='number' domain={[0, "dataMax + 2000"]}></XAxis>
                            <YAxis type='category' dataKey="name"></YAxis>
                            <Tooltip />
                            <Bar dataKey="count" fill='#FFA500' barSize={30} radius={[0, 10, 10, 0]}></Bar>
                        </BarChart>

                    </ResponsiveContainer>
                    {/* description */}

                </div>
                <div className='mt-12'>
                    <h2 className='text-2xl font-bold mb-4'>Description</h2>
                    <p>{app.description}</p>


                </div>

                <ToastContainer></ToastContainer>
            </div>
        </div>


    );
};

export default AppDetails;