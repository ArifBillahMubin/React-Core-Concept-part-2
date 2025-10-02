import React from 'react';

const FormAction = () => {
    const handleAction = (fromData)=>{
        console.log(fromData.get('name'))
        console.log(fromData.get('email'))
        
    }
    return (
        <div>
            <form action={handleAction}>
                <input type="text" name='name' placeholder='Type your name' />
                <br />
                <input type="email" name="email" id="" placeholder='Email' />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default FormAction;