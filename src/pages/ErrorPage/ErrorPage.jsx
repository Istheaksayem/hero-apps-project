import React from 'react';
import { useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate =useNavigate()
    return (
        <div className='flex flex-col justify-center items-center text-center'>
            <img className='' src="/OBJECTS.png" alt="" />
            <h2 className='font-semibold text-5xl text-[#001931] mb-2'>Oops, page not found!</h2>
            <p className='text-gray-600 mb-4'>The page you are looking for is not available.</p>
            <button onClick={() =>navigate("/")} className='btn btn-primary'>Go Back!</button>

        </div>
    );
};

export default ErrorPage;