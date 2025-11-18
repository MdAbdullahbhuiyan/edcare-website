import React from 'react';
import bg from '../../../../public/image/page-header-bg.png'
import shape1 from '../../../../public/image/page-header-shape-1.png'
import shape2 from '../../../../public/image/page-header-shape-2.png'
import shape3 from '../../../../public/image/page-header-shape-3.png'
import Image from 'next/image';
import Link from 'next/link';


const BgHeader = ({ page, color }) => {
    return (
        <div style={{
            backgroundImage: `url(${bg.src})`
        }} className='bg-contain bg-no-repeat h-[60vh] relative  '>
            <div className='bg-gradient-to-r from-[#a0c6ec] to-[#EEF1F3] '>
                <div className='absolute left-0 bottom-10'>
                <Image src={shape1}></Image>
            </div>
            <div className='absolute left-150 bottom-12'>
                <Image src={shape2}></Image>
            </div>
            <div className='absolute right-0 top-0'>
                <Image src={shape3}></Image>
            </div>
            <div className='absolute left-100 top-40 '>
                <span className='text-5xl cp font-bold'>{page}</span> <br /> <Link href="/home" className='hover:text-[#07A698] font-semibold '>Home</Link> / <span className=' font-semibold text-[#07A698]'>{color}</span>
            </div>
            </div>
        </div>
    );
};

export default BgHeader;