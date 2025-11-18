import Button from '@/component/shared/button/Button';
import Button1 from '@/component/shared/Button1/Button1';
import { IoTriangleSharp } from "react-icons/io5"
import React from 'react';
import Image from 'next/image'
import hero from '../../../public/image/hero-img-1.png'
import logo1 from '../../../public/image/hero-shape-1.png'
import avatar1 from '../../../public/image/hero-author-1.png'
import avatar2 from '../../../public/image/hero-author-2.png'
import avatar3 from '../../../public/image/hero-author-3.png'
import avatar4 from '../../../public/image/hero-author-4.png'
import shape from '../../../public/image/hero-shape-2.png'
import About from './homesection/about/page';
import CourseCatagory from './homesection/coursecatagory/page';
import Topcourse from './homesection/topcourse/page';


const Home = () => {
    return (
        <div >
            <div className='bg-[#EAF0F7] cp'>
                <div className='flex justify-between container mx-auto px-18 py-20 '>
                    <div className='space-y-4 pt-20'>

                        <Button1 tex={"Welcome to Online Education"}></Button1>
                        <h1 className='cp text-5xl font-bold'>Start learning from</h1>
                        <h1 className='cp text-4xl font-bold'>the world’s <span className='cs'>best institutions</span></h1>
                        <div className='flex gap-6 items-center'>
                            <Button text={"Get Started"}></Button>
                            <div className='flex gap-3 items-center'>
                                <h1 className='rounded-full p-4 bg-white'><IoTriangleSharp className='text-[#07A698]' /></h1>
                                <h1>Watch the Video</h1>
                            </div>
                        </div>
                        <div className='flex items-center gap-4'>
                            <div className="avatar-group -space-x-6">
                                <div className="avatar">
                                    <div className="w-12">
                                        <Image src={avatar1}></Image>
                                    </div>
                                </div>
                                <div className="avatar">
                                    <div className="w-12">
                                        <Image src={avatar2}></Image>
                                    </div>
                                </div>
                                <div className="avatar">
                                    <div className="w-12">
                                        <Image src={avatar3}></Image>
                                    </div>
                                </div>
                                <div className="avatar">
                                    <div className="w-12">
                                        <Image src={avatar4}></Image>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h1 ><span className='cs'>10k</span> Enrolment</h1>
                            </div>
                        </div>
                        <div>
                            <h1 className='text-2xl font-bold'>Explore <span className='cs'>1350+</span> Courses within Subject</h1>
                        </div>
                        <div>
                            <Image src={shape}></Image>
                        </div>

                    </div>
                    <div>
                        <div className='relative'>
                            <div className='bg-white px-6 py-4 absolute bottom-40 z-30 -left-15 rounded-2xl '>
                                <h1 className='cs text-2xl font-bold '>256+ <br /> <span className='cp text-xl font-semibold'>Crashed Courses</span></h1></div>
                            <Image src={hero} className='rounded-3xl -z-10'></Image>
                            <Image src={logo1} className='absolute bottom-40 z-30  translate-y-5 -right-15'></Image>

                        </div>
                    </div>
                </div>
            </div>
            <About></About>
            <CourseCatagory></CourseCatagory>
            <Topcourse></Topcourse>
        </div>
    );
};

export default Home;