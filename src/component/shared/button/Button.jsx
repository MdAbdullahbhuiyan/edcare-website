import React from 'react';

const Button = ({text}) => {
    return (
        <div>
            <div className='bg-[#07A698] text-white px-6 py-3 rounded-3xl font-bold'>
                {text}
            </div>
        </div>
    );
};

export default Button;