import { createContext, useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const UserContext = createContext();

export const UserContextProvider = ({ children }) => {

    axios.defaults.withCredentials = true;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const navigate = useNavigate();

    const [user, setUser] = useState();
    const token = localStorage.getItem('token')

    const [isLoading, setIsLoading] = useState(true);

    const getUser = async () => {
        await axios.get(backendUrl + '/api/user/get-user-profile', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => {
                if (response.data.success) {
                    setUser(response.data.user)
                    setIsLoading(false)
                }
            })
            .catch(error => {
                console.error(error);
                // localStorage.removeItem('token')
                navigate('/login')
            })
    }

    const value = {
        user, setUser,
        backendUrl,
        getUser,
        isLoading
    }

    useEffect(() => {
        getUser();
        if (!token) {
            navigate('/login');
        }
    }, []);

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    )
}
