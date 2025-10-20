import React from 'react';
import NotFoundImage from '../assets/not_found.jpg';

const NotFound = () => {
    return (
        <div className='max-h-full max-w-full'>
            <img src={NotFoundImage} className='w-full' alt="Not found page image" />
        </div>  
    );
};

export default NotFound;