import React, { createContext } from 'react';
import GrandFather from './GrandFather';
import './familyTree.css'

export const AssetsContext = createContext('');
const FamilyTree = () => { 
    const assets = 'gold'
    return (
        <div className='allDiv'>
            <div>
                <h1>This is Family tree</h1>
                <AssetsContext.Provider value={assets}>
                    <GrandFather></GrandFather>
                </AssetsContext.Provider>
            </div>
        </div>
    );
};

export default FamilyTree;