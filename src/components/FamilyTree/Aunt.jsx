import React from 'react';
import Brother from './Brother';
import Sister from './Sister';

const Aunt = () => {
    return (
        <div>
            <h1>Aunty</h1>
            <div className='flex'>
                <Brother></Brother>
                <Sister></Sister>
            </div>
        </div>
    );
};

export default Aunt;