import { useState } from "react";

const ControlledField = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = e => {
        e.preventDefault();
    }
    const handleChangePassword = e => {
        console.log(e.target.value)
        setPassword(e.target.value);

        if (password.length < 6) {
            setError('password less then 6 character')
        } else {
            setError('');
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" id="" placeholder="email" required />
                <br />
                <input type="password" onChange={handleChangePassword} defaultValue={password} name="password" id="" placeholder="password" required />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p>{error}</p>
        </div>
    );
};

export default ControlledField;