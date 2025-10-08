import React from 'react'
import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from './Firebase/Firebase1';




const Login = () => {
    const auth = getAuth(app);

    
const [Email, SetEmail] = useState();
const [Password, SetPassword] = useState();

const handleSubmit = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, Email, Password)
        .then(() => {

            console.log("Account Lpgged in");


        })
        .catch((err) => {
            console.log(err);

        });
}


    return (

        <div className=''>
            <h1 className='text-center text-3xl underline'>Login </h1>
            <br />
            <form onSubmit={(e) => handleSubmit(e)} >
                <div className=' flex flex-col items-center justify-center'>
                    <label className='text-3xl' > Email</label>
                    <input type="text" onChange={(e) => SetEmail(e.target.value)} className='border-2 rounded-4xl px-3 py-3 text-3xl' placeholder='enter your Email' />

                    <label className='text-3xl' >Password</label>
                    <input type="text" onChange={(e) => SetPassword(e.target.value)} className='border-2 rounded-4xl px-3 py-3 text-3xl' placeholder='enter your password' />
                    <br />
                    <button className=' border rounded-3xl  p-1 px-4 m-2 bg-black text-white'>Submit</button>
                </div>
            </form>
        </div>

    )
}

export default Login