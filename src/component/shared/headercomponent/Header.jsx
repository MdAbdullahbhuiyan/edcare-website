import React from 'react';
import TopHeader from './TopHeader';
import MidHeader from './MidHeader';
import LastHeader from './LastHeader';

const Header = () => {
    return (
        <div>
            <TopHeader></TopHeader>
            <MidHeader></MidHeader>
            <LastHeader></LastHeader>
        </div>
    );
};

export default Header;