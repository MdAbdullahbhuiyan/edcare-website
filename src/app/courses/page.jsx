import BgHeader from '@/component/shared/bg-header/page';
import React from 'react';
import Feature from './coursessection/feature/page';

const Courses = () => {
    return (
        <div>
            <div>
                <BgHeader page={"Product Page" } color={"Product Page"}></BgHeader>
                <Feature></Feature>
            </div>
        </div>
    );
};

export default Courses;