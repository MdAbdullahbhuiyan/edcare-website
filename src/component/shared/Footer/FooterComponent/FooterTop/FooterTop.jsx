import Button from '@/component/shared/button/Button';
import React from 'react';
import { MdEmail } from "react-icons/md";

const FooterTop = () => {
    return (
        <div>
            <div className='flex justify-between items-center text-white border border-gray-100 rounded-2xl px-16  py-12'>
                <div>
                    <h1 className='text-3xl font-bold'>Subscribe Our Newsletter For</h1>
                    <h1 className='text-3xl font-bold'>Latest Updates</h1>
                </div>
                <div className='flex gap-2 items-center border border-gray-100 px-6 py-3 rounded-2xl pr-30'>
                    <MdEmail />
                    <h1>Enter Your E-mail</h1>
                </div>
                <div>
                    <Button text={"Subscribe Now"}></Button>
                </div>
            </div>
        </div>
    );
};

export default FooterTop;