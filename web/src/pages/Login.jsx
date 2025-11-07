import React, { useContext } from 'react';
import { signInWithPopup } from 'firebase/auth';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom'
import { auth, provider } from '../Utils/Firebase';
import { UserContext } from '../contexts/UserContext';

const Login = () => {


    axios.defaults.withCredentials = true;

    const navigate = useNavigate();

    const { backendUrl, getUser } = useContext(UserContext);

    const googleLogin = async () => {

        try {
            const response = await signInWithPopup(auth, provider)
            const user = response.user;
            const userData = {
                username: user.displayName,
                email: user.email,
                profilePicUrl: user.photoURL,
            }

            await axios.post(backendUrl + "/api/user/login-or-register", userData)
                .then(res => {
                    navigate('/dashboard');
                    localStorage.setItem('token', res.data.token)
                    toast.success(res.data.message);
                    console.log(res.data);
                })
                .catch(error => {
                    toast.error(error.response.data.message);
                    console.log("api error!", error);
                })

        } catch (error) {
            toast.error(error.message);
            console.log("api error!", error);
        }
    }


    return (
        <div className="w-full h-screen flex items-center justify-center text-white bg-[#1f1f1f]">
            <div className='relative w-[40%] flex items-center justify-center text-white'>
                <div className='w-full py-15 gap-10 rounded-2xl backdrop-blur-2xl bg-[#00000022] border-2 border-[#ffffff77] flex flex-col items-center'>
                    <h3 className='text-3xl font-semibold text-[cyan]'>Continue with Google</h3>
                    <button
                        onClick={googleLogin}
                        className="w-[60%] bg-[#00000022] backdrop-blur-2xl text-xl font-medium border border-[#ffffff77] py-4 rounded-md hover:bg-[#ffffff44] cursor-pointer"
                    >
                        Login or Register
                    </button>
                    {/* <p className='text-lg'>Don't have an account? <Link to="/register" className='text-[#ff6cff] underline underline-offset-2'>Register <i className='ri-arrow-right-line' /></Link></p> */}
                </div>
            </div>
        </div>
    )
}

export default Login
