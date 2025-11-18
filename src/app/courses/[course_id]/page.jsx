import BgHeader from '@/component/shared/bg-header/page';
import React from 'react';
import { FaBook, FaHome, FaPenAlt, FaRegUser, FaShareAlt } from 'react-icons/fa';
import { LuBookText } from "react-icons/lu";
import { IoMdTime } from "react-icons/io";
import { AiOutlineGlobal } from "react-icons/ai";
import { TbShoppingBagPlus } from "react-icons/tb";
import de from '../../../../public/image/course-details-img.png'
import Image from 'next/image';
import { AiTwotoneTag } from "react-icons/ai";
import { SlCalender } from "react-icons/sl";
import { FaRegEye, FaStar } from 'react-icons/fa';
import { TbBrandPagekit } from "react-icons/tb";



const Details = async ({ params }) => {
    const { course_id } = await params
    const res = await fetch(`http://localhost:5000/course/${course_id}`)
    const course = await res.json();


    return (
        <div>
            <BgHeader page={"Course Details"} color={"Course Details"}></BgHeader>

            <div>

                <div className='grid grid-cols-3 gap-6 container mx-auto px-18 my-15'>
                    <div className='col-span-2 border border-gray-200 rounded-2xl px-8 py-6 '>
                        <div>
                            <Image src={de}></Image>
                            <div className='flex gap-6 items-center mt-6'>
                                <h1 className='bgp text-white font-semibold rounded-2xl px-2 py-1'>Best Seller</h1>
                                <h1 className='bgp text-white font-semibold rounded-2xl px-2 py-1'>Latest</h1>
                            </div>
                            <h1 className='cp text-3xl font-semibold mt-5'>User Experience Design Essentials - Adobe XD UI UX De1sign Course For Limted Time</h1>
                        </div>
                        <div className='flex gap-6 items-center my-4'>
                            <div className='flex gap-2 items-center'>
                                <Image className='rounded-full' src={course.authorImage} width={50} height={20}></Image>
                                <h1> Instructor: {course.instructor}</h1>
                            </div>
                            <div className='flex gap-2 items-center'>
                                <AiTwotoneTag className='cs' />
                                <h1>Web Development</h1>
                            </div>
                            <div className='flex gap-2 items-center' >
                                <SlCalender className='cs' />
                                <h1>04 April, 2022</h1>
                            </div>
                            <div className='flex gap-1 items-center'>

                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />

                                <h1>({course.rating})</h1>
                            </div>
                        </div>
                        <div className='flex justify-between items-center bg-[#F2F4F7] border border-gray-200 px-8 py-3'>
                            <h1 className='flex gap-1 items-center opacity-55'> <TbBrandPagekit /> Overview</h1>
                            <h1 className='flex gap-1 items-center opacity-55'><FaBook /> Curiculam</h1>
                            <h1 className='flex gap-1 items-center opacity-55'><FaRegUser />Instructor</h1>
                            <h1 className='flex gap-1 items-center '><FaStar className='text-[#07A698]' />Rivews</h1>
                        </div>
                        <div className='my-15 '>
                            <h1 className='cp text-3xl font-bold pb-2'>Description</h1>
                            <h1 className='cp opacity-55 text-[14px]'>{course.description}</h1>
                            <h1 className='cp text-3xl font-bold pb-2 pt-5'>What Will You Learn?</h1>
                            <h1 className='cp opacity-55 text-[14px]'>{course.whatWillLearn}</h1>
                        </div>

                    </div>
                    <div className='col-span-1'>
                        <div className=' border border-gray-200 px-10 py-8 rounded-2xl space-y-5' >
                            <div className='flex gap-4 items-center'>
                                <h1 className='cp text-3xl font-bold'>${course.price}.00</h1>
                                <div className='bgp rounded-2xl px-3 py-1 text-white text-xs '><h1>{course.discountPercentage}%off</h1></div>
                            </div>
                            <div className='bgp text-2xl text-white font-semibold px-8 py-3 text-center rounded-xl '><button className=''>Add to Cart </button></div>
                            <div className='bg-white border border-[#07A698] text-center text-2xl cp font-semibold px-8 py-3 rounded-xl cp'><button>Buy Now</button></div>
                        </div>
                        <div className='border border-gray-200 px-10 py-8 rounded-2xl space-y-5 mt-10'>
                            <h1 className='text-2xl font-bold text-center'>Course Information</h1>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <FaHome className='cs' />
                                <h1> Instructor: <span className='opacity-70'>{course.instructor}</span></h1>
                            </div>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <LuBookText className='cs' />
                                <h1> lessons: <span className='opacity-70'>{course.lessons}</span> </h1>
                            </div>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <IoMdTime className='cs' />
                                <h1> Duration: <span className='opacity-70'>{course.duration}</span> </h1>
                            </div>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <FaPenAlt className='cs' />
                                <h1> Course level: <span className='opacity-70'>{course.level}</span> </h1>
                            </div>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <AiOutlineGlobal className='cs' />
                                <h1> Language: <span className='opacity-70'>{course.language}</span> </h1>
                            </div>
                            <div className='cp flex gap-1 items-center justify-center font-semibold border-t border-dotted py-2'>
                                <TbShoppingBagPlus className='cs' />
                                <h1> Quizzes: <span className='opacity-70'>{course.quizzes}</span> </h1>
                            </div>
                            <div className='bg-[#F2F4F7] rounded-xl cs px-6 py-2 flex gap-1 items-center justify-center'> <FaShareAlt /><h1>Share This Course</h1></div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Details;