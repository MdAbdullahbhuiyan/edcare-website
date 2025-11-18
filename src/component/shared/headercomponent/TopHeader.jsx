import React from 'react';
import { IoMdCall } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";
import { MdAccessTime } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { FaSkype } from "react-icons/fa";
const TopHeader = () => {
    return (
        <div className='bg-[#1F2C30] text-white py-2'>
            <div className='flex justify-between items-center container mx-auto px-18'>
                <div className='flex items-center gap-8'>
                <div className='flex gap-4 items-center'>
                    <IoMdCall />
                    <h1>256 214 203 215</h1>
                </div>
                <div className='flex gap-4 items-center'>
                    <CiLocationOn />
                    <h1>258 Helano Street, New York</h1>
                </div>
                <div className='flex gap-4 items-center'>
                    <MdAccessTime />
                    <h1>Mon - Sat: 8:00 - 15:00</h1>
                </div>
            </div>
            <div className='flex gap-8 items-center'>
                <div className='flex gap-4 items-center'>
                    <CiUser />
                    <h1>Login / Register</h1>
                </div>
                <div className='flex gap-4 items-center'>

                    <h1>Follow Us</h1>
                    <FaFacebook />
                    <FaInstagram />
                    <FaBehance />
                    <FaSkype />
                    <FaYoutube />
                </div>

            </div>
            </div>
        </div>
    );
};

export default TopHeader;