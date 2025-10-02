import React from 'react';
import Uncle from './Uncle';
import Aunt from './Aunt';
import Mama from './Mama';

const GrandFather = () => {
    return (
        <div>
            <h1>Grand Father</h1>
            <div className='flex'>
                <Uncle></Uncle>
                <Aunt></Aunt>
                <Mama></Mama>
            </div>
        </div>
    );
};

export default GrandFather;