import Link from 'next/link';
import React from 'react';
import { BiSolidCategory } from "react-icons/bi";
import { FaChevronDown } from 'react-icons/fa';

const LastHeader = () => {
    return (
        <div>
            <div className=' border border-gray-200 py-4 text-xl'>
                <div className='flex gap-16 items-center container mx-auto px-18 text-[#162726]'>
                    <div className='flex gap-2 items-center font-bold border-r border-gray-200 pr-9'>
                        <BiSolidCategory className='text-[#07A698]' />
                        <h1>Categories</h1>
                    </div>
                    <div>
                        <ul className='flex gap-6 font-semibold'>
                            <li className='flex gap-1 items-center text-[#07A698]'><Link href="/home">Home</Link> <FaChevronDown /></li>
                            <li className='flex gap-1 items-center hover:text-[#07A698]'><Link href="/courses">Courses</Link> <FaChevronDown /></li>
                            <li className='flex gap-1 items-center hover:text-[#07A698]'><Link href="/shop">Shop</Link> <FaChevronDown /></li>
                            <li className='flex gap-1 items-center hover:text-[#07A698]'><Link href="/pages">Pages</Link> <FaChevronDown /></li>
                            <li className='flex gap-1 items-center hover:text-[#07A698]'><Link href="/blog">Blog</Link> <FaChevronDown /></li>
                            <li className=' hover:text-[#07A698]'><Link href="/contact">Contact</Link> </li>
                            
                        </ul>
                        
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LastHeader;