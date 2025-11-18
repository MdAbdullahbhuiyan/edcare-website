import React from 'react';
import { IoIosCall } from "react-icons/io";
import { FaFacebook, FaLongArrowAltRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { FaSkype } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import Image from 'next/image';
import post from '../../../../../../public/image/footer-post-1.png'
import post1 from '../../../../../../public/image/footer-post-2.png'

const FooterMid = () => {
    return (
        <div className='mt-12 text-white mb-8'>
            <div className='grid grid-cols-4'>
                <div className='space-y-5'>
                    <h1 className='text-xl font-semibold '><span className='border-b pb-2'>GET IN</span> TOUCH!</h1>
                    <h1 className='text-[14px]'>Fusce varius, dolor tempor interdum <br /> tristiquei bibendum.</h1>
                    <div className='flex items-center gap-2'>
                        <IoIosCall />
                        <h1 className='text-2xl font-bold'>(702) 123-1478</h1>
                    </div>
                    <h1>info@company.com</h1>
                    <div className='flex gap-4 items-center'>


                        <FaFacebook />
                        <FaInstagram />
                        <FaBehance />
                        <FaSkype />
                        <FaYoutube />
                    </div>
                </div>
                <div className='space-y-5'>
                    <h1 className='text-xl font-semibold '><span className='border-b pb-2'>COMPA</span>NY INFO</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />About Us</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Resource Center</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Careers</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Instructor</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Become A Teacher</h1>
                    
                </div>
                <div className='space-y-5'>
                    <h1 className='text-xl font-semibold '><span className='border-b pb-2'>USEFU</span>L LINKS</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />All Courses</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Digital Marketing</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Design & Branding</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />Storytelling & Voice Over</h1>
                    <h1 className='flex items-center gap-1'> <FaLongArrowAltRight />News & Blogs</h1>
                    
                </div>
                <div className='space-y-5'>
                    <h1 className='text-xl font-semibold '><span className='border-b pb-2'>RECEN</span>T POST</h1>
                    <div>
                        <div className='flex gap-4 items-center'>
                            <Image src={post}></Image>
                           <div> 
                            <h1>Where Dreams Find a <br />   Home</h1>
                            <h1 className='flex items-center gap-1 text-[14px]'> <SlCalender className='cs' /> 20 April,2025</h1></div>
                        </div>
                        <div className='flex gap-4 items-center pt-6'>
                            <Image src={post1}></Image>
                           <div> 
                            <h1>Where Dreams Find a <br />   Home</h1>
                            <h1 className='flex items-center gap-1 text-[14px]'> <SlCalender className='cs' /> 20 April,2025</h1></div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default FooterMid;