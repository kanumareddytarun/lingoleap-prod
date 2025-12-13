import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';

const DashboardLayout = () => {
    // A gap of 1rem (16px) around the edges
    const gap = '1rem'; 
    // Sidebar width
    const sidebarWidth = '280px'; 

    return (
        <div style={{ backgroundColor: '#F4F7FA', minHeight: '100vh', padding: gap }}>
            <Sidebar />
            <main style={{ 
                marginLeft: `calc(${sidebarWidth} + ${gap})`, 
                width: `calc(100% - ${sidebarWidth} - (2 * ${gap}))`, 
                minHeight: `calc(100vh - (2 * ${gap}))`,
                position: 'relative'
             }}>
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;