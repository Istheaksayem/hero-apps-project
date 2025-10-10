import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const AllApps = () => {
    const [apps, setApps] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetch("/appsData.json")
            .then((res) => res.json())
            .then((data) => setApps(data))
    }, []);
    //  scarch filter
    const filteredApps = apps.filter((app) =>
        app.title.toLowerCase().includes(search.toLowerCase())
    )
    console.log(filteredApps)

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            {/* Title Section */}
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold text-gray-800 mb-2">Our All Applications</h2>
                <p className="text-gray-500">Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            {/* scarch input  */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <p className="text-gray-600 font-medium">
                    <span className="font-semibold">{filteredApps.length} Apps Found</span>
                </p>

                <input
                    className="border border-gray-300 px-4 py-2 rounded-lg w-full sm:w-72 focus:outline-none focus:ring-2 focus:ring-[#632EE3]"
                    type="text"
                    placeholder="Search apps"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}

                />
            </div>

            {/* App Cards Section */}
            {filteredApps.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredApps.map((app) => (
                        <div
                            className="bg-white shadow-md rounded-2xl p-4 cursor-pointer hover:shadow-lg transition-all border border-gray-100"
                            key={app.id}
                            onClick={() => navigate(`/app/${app.id}`)}

                        >
                            <img
                                className="w-full h-40  rounded-xl mb-4"
                                src={app.image}
                                alt={app.title}

                            />
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                {app.title}
                            </h3>
                            <p className="text-sm text-gray-500 mb-2">{app.companyName}</p>

                            <div className="flex justify-between text-sm text-gray-600">
                                <span>{app.downloads.toLocaleString()}</span>
                                <span>{app.ratingAvg}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // No App Found 
                <p className="text-center text-gray-500 mt-10 text-lg">
                    No App Found
                </p>
            )}
        </div>

    );
};

export default AllApps;