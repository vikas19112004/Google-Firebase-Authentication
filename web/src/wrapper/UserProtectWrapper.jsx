import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom';


const UserProtectWrapper = ({ children }) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { getUser, isLoading } = useContext(UserContext);

    useEffect(() => {
        const verifyUser = async () => {
            if (!token) {
                navigate('/login')
            } else {
                await getUser();
            }
        }
        verifyUser();
    }, [token]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <svg className="animate-spin h-10 w-10 text-blue-500" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" stroke="currentColor" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4.93 4.93a10 10 0 0 1 14.14 14.14l-1.41-1.41a8 8 0 1 0-11.31-11.31L4.93 4.93z"></path>
                </svg>
            </div>
        )
    }

    return (children)
}

export default UserProtectWrapper;
