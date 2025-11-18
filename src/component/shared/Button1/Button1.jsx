import React from 'react';
import { AiFillThunderbolt } from "react-icons/ai";
const Button1 = ({tex}) => {
    return (
        <div className='flex'>
            <div className='px-4 py-1 text-center rounded-3xl text-[#162726] shadow-2xl flex gap-2 items-center bg-white border border-gray-200'>
               <AiFillThunderbolt className='rounded-full border border-gray-200 text-[#07A698] px-2 text-4xl' /> {tex}
            </div>
        </div>
    );
};

export default Button1;