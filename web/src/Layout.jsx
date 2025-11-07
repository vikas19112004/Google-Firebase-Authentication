import React, { useContext, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { UserContext } from './contexts/UserContext';

export default function Layout() {
    const [collapsed, setCollapsed] = useState(false);

    const { user, getUser } = useContext(UserContext)

    return (
        <div className="min-h-screen w-full bg-gray-50 text-gray-800 flex">
            <aside className={`h-screen sticky top-0 transition-all duration-300 ${collapsed ? 'w-20' : 'w-65'} bg-white border-r border-gray-200 flex flex-col shadow-lg`}>
                <div className='flex items-center justify-between px-4 h-15 border-b border-gray-100'>
                    <div className={`text-xl font-bold text-blue-600 ${collapsed ? 'hidden' : 'block'}`}>MoneyTracker</div>
                    <button
                        onClick={() => setCollapsed((s) => !s)}
                        aria-label="Toggle sidebar"
                        className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-50 text-blue-500 transform transition-all duration-300 hover:scale-110 ${collapsed ? 'rotate-180' : ''}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                </div>

                <div className="px-3 py-4">
                    <nav className="space-y-3 text-gray-600 text-sm">
                        <MenuItem to="/dashboard" label="Dashboard" collapsed={collapsed} icon="ri-dashboard-fill" />
                        <MenuItem to="/settings" label="Settings" collapsed={collapsed} icon="ri-settings-fill" />
                    </nav>
                </div>
            </aside>

            <main className="flex-1">
                <header className="sticky top-0 z-50 flex items-center justify-between bg-[#ffffff44] backdrop-blur-lg mb-6 h-15 px-6 border-b border-gray-200 shadow-sm">
                    <div className="text-sm text-gray-600">October 27, 2025</div>
                    <div className="flex items-center space-x-4">
                        <div className="text-sm text-gray-600">Welcome, {user.username}</div>
                        <div className="w-9 h-9 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold shadow-sm hover:shadow transition-shadow duration-300">
                            <img src={user.profilePicUrl} alt="U" className='object-cover' />
                        </div>
                    </div>
                </header>

                <div className='p-8'>
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

function MenuItem({ to, label, collapsed, icon }) {
    return (
        <NavLink
            to={to}
            className={({ isActive = false }) => {
                return `flex items-center ${collapsed ? 'justify-start' : 'justify-start'} 
                    space-x-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-300 
                    group hover:bg-blue-50 
                    ${isActive ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' : 'text-gray-500 hover:text-blue-600'}`
            }}>
            {({ isActive = false }) => (
                <div className={`w-6 h-6 ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'} 
                    rounded-lg flex items-center justify-center text-xs
                    transition-all duration-300 group-hover:scale-110 
                    group-hover:bg-blue-100 group-hover:text-blue-600
                    shadow-sm`}>
                    {label[0]}
                </div>
            )}

            <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-start'}`}>
                {
                    collapsed ? (
                        <div className="transition-all duration-300 group-hover:translate-x-1">
                            {<i className={`${icon} text-xl`}></i>}
                        </div>
                    ) : (
                        <div className="transition-all duration-300 group-hover:translate-x-1">
                            <i className={`${icon} text-xl`}></i> {label}
                        </div>
                    )
                }
            </div>
        </NavLink>
    );
}
