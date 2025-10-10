import React from 'react';

const StaticSection = () => {
    return (
        <section>
            {/* phone */}
            <div className='flex justify-center'>
                <img className='rounded-lg' src="/hero.png" alt="" />
            </div>
            {/* Trusted by Millions, Built for You */}
            <div className='bg-gradient-to-r from-[#7C3AED] to-[#9F7AEA] text-white py-16 mb-5'>
                <h2 className='text-3xl sm:text-4xl font-bold mb-10 text-center'>Trusted by Millions, Built for You </h2>
                <div className='flex flex-col sm:flex-row justify-center items-center gap-8'>
                    <div>
                        <p className='text-sm'>Total Downloads</p>
                        <h3 className='text-4xl font-bold'>29.6M</h3>
                        <p className='text-sm opacity-80'>21% more than last month</p>
                    </div>
                    <div>
                        <p className='text-sm'>Total Reviews</p>
                        <h3 className='text-4xl font-bold'>906K</h3>
                        <p className='text-sm opacity-80'>46% more than last month</p>
                    </div>
                    <div>
                        <p className='text-sm'>Active Apps</p>
                        <h3 className='text-4xl font-bold'>132+</h3>
                        <p className='text-sm opacity-80'>31 more will Launch</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StaticSection;