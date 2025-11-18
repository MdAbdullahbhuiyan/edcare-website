import React from 'react';
import { BiCategory } from "react-icons/bi";
import { FaAngleDown } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import Button from '../button/Button';
import logo from '../../../../public/image/logo-1.png'
import Image from 'next/image';
const MidHeader = () => {
    return (
        <div className='bg-[#FFFFFF] py-3'>
            <div>
                <div className='container mx-auto px-18 py-3'>
                    <div className='flex items-center justify-between text-[#162726] '>
                        <div><Image src={logo}></Image></div>
                        <div className='flex items-center gap-3 border border-gray-200 rounded-3xl px-4 py-2 bg-[#F2F4F7]'>
                            <BiCategory />
                            <h1>Categories</h1>
                            <FaAngleDown />
                            <input type="search" placeholder='Search here...' className='pl-6 focus-within:outline-0 border-l border-gray-200'/>
                            <div className='bg-[#07A698] text-white px-4 py-2 rounded-3xl font-semibold'>
                                <button className='flex gap-1 items-center'> <CiSearch /> Search</button>
                            </div>
                        </div>
                        <div className='flex items-center gap-4'>
                            <div className='border rounded-full p-3 border-gray-200'><FaRegHeart /></div>
                            <div className='border rounded-full p-3 border-gray-200'><IoCartOutline /></div>
                            <Button text={"Start Free Trial"}></Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MidHeader;