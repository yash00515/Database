import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import React, { useState } from 'react'
import { app } from './Firebase/Firebase1';


const SignUp = () => {
    const auth = getAuth(app);

    const [Email, SetEmail] = useState();
    const [Password, SetPassword] = useState();

    const handleSubmit = (e) => {
        e.preventDefault();

        createUserWithEmailAndPassword(auth, Email, Password)
            .then(() => {
                console.log("Created Successfully");
            })
            .catch((err) => {

                console.log(err);
            });
    }

    return (
        <div className=''>
            <h1 className='text-center text-3xl underline'>Sign Up</h1>
            <br />
            <form onSubmit={(e) => handleSubmit(e)} >
                <div className=' flex flex-col items-center justify-center'>
                    <label className='text-3xl' > Email</label>
                    <input required onChange={(e) => SetEmail(e.target.value)} type="text" className='border-2 rounded-4xl px-3 py-3 text-3xl' placeholder='enter your Email' />

                    <label className='text-3xl' >Password</label>
                    <input required onChange={(e) => SetPassword(e.target.value)} type="text" className='border-2 rounded-4xl px-3 py-3 text-3xl' placeholder='enter your password' />
                    <br />

                    <button type='submit' className=' border rounded-3xl  p-1 px-4 m-2 bg-black text-white'>Submit</button>
                </div>
            </form>
            <br /><br /><br />
        </div>
    )
}

export default SignUp