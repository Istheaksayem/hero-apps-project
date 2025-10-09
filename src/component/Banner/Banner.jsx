import React from 'react';

const Banner = () => {
    return (
        <div className='flex flex-col justify-center items-center text-center'>
            <h1 className='text-5xl font-semibold'>We Build <br /><span className='text-[#632EE3]'>Productive</span> Apps</h1>
            <p className='text-gray-600 mt-2'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

            <div className='mb-2 m-2'>
                <a href='https://play.google.com/store' type="submit" className="btn bg-[#D2D2D2] text-black"><img src="../../../public/fi_16076057.png" alt="" />Google Play</a>
                <a href='https://www.apple.com/app-store/' type="submit" className="btn bg-[#D2D2D2] text-black"><img src="../../../public/fi_5977575.png" alt="" />App Store</a>           </div>
        </div>
    );
};

export default Banner;