import Button1 from '@/component/shared/Button1/Button1';
import React from 'react';

const Topcourse = async() => {
     const res=await fetch("http://localhost:5000/course")
     const course=await res.json()

   
    return (
        <div>
            <div className='flex justify-center my-6'><Button1 tex={"Top Class Courses"}></Button1></div>
            <h1 className='text-center cp text-4xl font-semibold'>Explore Featured Courses</h1>
            <div>
               <div className='flex justify-between items-center  conatiner mx-auto px-18 my-12' >
                    <h1 className='border border-gray-200 rounded-xl px-6 py-2'>All Categories</h1>
                   {course.map(item=> 
                    <div>
                        <div className='border border-gray-200 rounded-xl '>
                            
                            <h1 className='px-6 py-2 '>{item.category}</h1>
                        </div>
                    </div>
                   )}
               </div>
               <div>
                
              
               </div>
            </div>
        </div>
    );
};

export default Topcourse;