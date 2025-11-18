import React from 'react';
import FooterTop from './FooterComponent/FooterTop/FooterTop';
import FooterMid from './FooterComponent/FooterMid/FooterMid';
import FooterLast from './FooterComponent/FooterLast/FooterLast';

const Footer = () => {
    return (
        <div>
            <div className='bg-[#162726] container px-18 mx-auto pt-30'>
                <FooterTop></FooterTop>
                <FooterMid></FooterMid>
                <FooterLast></FooterLast>
                
            </div>
        </div>
    );
};

export default Footer;