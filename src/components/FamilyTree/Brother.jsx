import React, { useContext } from 'react';
import { AssetsContext } from './FamilyTree';

const Brother = () => {
    const assets = useContext(AssetsContext);
    console.log(assets)
    return (
        <div>
            <h1>Brother</h1>
            {/* <P>Assets: {assets}</P> */}
        </div>
    );
};

export default Brother;