import React from 'react';
import bookImg from '../../assets/books.png';

const Banner = () => {
    return (
        <div className="m-5 md:m-10 rounded-3xl flex flex-col md:flex-row justify-between items-center p-6 md:p-12 bg-slate-300">
            
            {/* Left Section */}
            <div className="text-center md:text-left md:w-1/2">
                <h3 className="font-bold text-2xl sm:text-3xl md:text-5xl">
                    Books to freshen up your bookshelf
                </h3>
                <button className="bg-[#0ABE48] rounded-lg font-bold text-lg sm:text-xl md:text-2xl px-6 py-3 text-white mt-5">
                    View The List
                </button>
            </div>
            
            {/* Right Section (Image) */}
            <div className="mt-6 md:mt-0 md:w-1/2 flex justify-center">
                <img
                    className="w-3/4 sm:w-2/3 md:w-full max-w-sm md:max-w-md"
                    src={bookImg}
                    alt="book"
                />
            </div>
        </div>
    );
};

export default Banner;
