import Image from 'next/image';
import React from 'react';
import about1 from '../../../../../public/image/about-img-1.jpg'
import about2 from '../../../../../public/image/about-img-2.jpg'
import about3 from '../../../../../public/image/about-1.png'
import about4 from '../../../../../public/image/about-2.png'
import { MdOutlineWifiCalling3 } from "react-icons/md";
import Button1 from '@/component/shared/Button1/Button1';
import Button from '@/component/shared/button/Button';
const About = () => {
    return (
        <div>
            <div className='grid grid-cols-2 justify-between contaimer mx-auto px-18 mt-16 mb-10'>
                <div className='flex gap-4'>
                    <div>
                        <Image src={about1} className='rounded-tr-[48px] rounded-bl-[48px]'></Image>
                        <div className='flex gap-2 items-center text-center bgp px-6 py-4 rounded-tr-[48px] rounded-bl-[48px] mt-4'>
                            <div className='bg-white rounded-full p-3'>< MdOutlineWifiCalling3 className='text-cs' /></div>
                            <div className='text-white'>
                                <h1>Online Support</h1>
                                <h1>+258 152 3659</h1>
                            </div>
                        </div>
                    </div>
                    <div className='mt-25'>
                        <Image src={about2} className='rounded-tl-[48px] rounded-br-[48px]'></Image>
                    </div>
                </div>
                <div>
                    <Button1 tex={"Get More About Us"}></Button1>
                    <div>
                        <h1 className='cp text-3xl font-bold space-y-3 py-8'>Over 10 Years in Distant learning <br /> for Skill Development</h1>
                        <h1 className='cp text-[14px] space-y-3 opacity-70'>Compellingly procrastinate equity invested markets with efficient process improvements. actualize mission-critical partnerships with integrated portals. Authoritatively optimize low-risk high-yield metrics and plug-and-play potentialities.</h1>
                    </div>
                    <div className='flex gap-6 items-center pt-8'>
                        <div className='flex gap-3 items-center'>
                            <div className='bg-white p-5 rounded-full border border-gray-200 shadow-2xl'><Image src={about3}></Image></div>
                           <div> <h1 className='cs text-5xl font-bold'>9.5k+</h1>
                            <h1 className='text-xs opacity-70'>Total active students taking <br /> gifted courses</h1></div>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <div className='bg-white p-5 rounded-full border border-gray-200 shadow-2xl'><Image src={about4}></Image></div>
                           <div> <h1 className='cs text-5xl font-bold'>6.7k+</h1>
                            <h1 className='text-xs opacity-70'>Total active students taking <br /> gifted courses</h1></div>
                        </div>
                    </div>
                    <div className='flex my-7'>
                        <Button text={"Start Free Trial"}></Button>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default About;