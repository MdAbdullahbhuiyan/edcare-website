import Button1 from '@/component/shared/Button1/Button1';
import Image from 'next/image';
import React from 'react';
import { MdContactPage } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { FaRegEye, FaStar } from 'react-icons/fa';

import Link from 'next/link';

const Feature = async () => {
    const res = await fetch("http://localhost:5000/course");
    const course = await res.json();

    return (
        <div>
            <div className='flex justify-center'>
                <Button1 tex={"Top Class Courses"} />
            </div>

            <h1 className='text-4xl font-bold cp text-center my-6'>
                Explore Featured Courses
            </h1>

            <div className='grid grid-cols-3 gap-6 my-10 container mx-auto px-18 space-y-5'>
                {course.map(item =>
                    <div key={item.id} className='p-4 border border-gray-200 rounded-xl  '>
                        <Image
                            src={item.image}
                            width={80}
                            height={60}
                            alt='Course'

                        />
                        <div className='flex my-8'>
                            <div className='cs bg-[#F3F7FB]  py-1 rounded-2xl px-4 '>
                            {item.category}
                        </div>
                        </div>

                        <h1 className='font-bold text-lg'>{item.title}</h1>

                        <div className='flex gap-4 items-center my-2 opacity-55'>
                            <h1 className='flex gap-1 items-center'><MdContactPage /> Lesons {item.lessons}</h1>
                            <h1 className='flex gap-1 items-center'><CiUser /> Students {item.students}</h1>
                            <h1 className='flex gap-1 items-center'><FaRegEye />View:{item.views}</h1>
                        </div>

                        <div className='flex justify-between items-center '>
                            <Image
                                src={item.authorImage}
                                width={60}
                                height={60}
                                alt='Author'
                                className='rounded-full'
                            />
                            <div>
                                <h1 className='cp' >Kevin Perry</h1>
                                <h1 className='text-xs cs'>Instructor</h1>
                            </div>
                            <div className='flex gap-1 items-center'>

                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />
                                <FaStar className='text-[#07A698]' />

                                <h1>({item.rating})</h1>
                            </div>
                        </div>
                        <div className='flex justify-between items-center border-t border-gray-200 py-6 font-bold '>
                            <h1>${item.price}.00</h1>
                            <div className='border border-gray-200 px-4 py-1 rounded-3xl font-bold'><Link href={`/courses/${item.id}`}>View Details</Link></div>
                        </div>
                    </div>

                )}

            </div>
        </div>
    );
};

export default Feature;
