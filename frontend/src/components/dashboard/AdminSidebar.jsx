import React from "react";
import { NavLink } from "react-router-dom";
import { BiSolidDashboard } from "react-icons/bi";
import { MdGroup, MdBusinessCenter, MdEventNote, MdAttachMoney, MdSettings } from "react-icons/md";

const AdminSidebar = () => {
    return (
        <div className="w-64 bg-[#1a2234] text-white sticky top-0 h-screen">
            <div className="p-4 text-2xl font-sevillana border-b border-gray-700">
                Employee MS
            </div>
            <nav className="mt-4">
                <NavLink to="/admin-dashboard" 
                    end
                    className={({ isActive }) =>
                        `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                    }>
                    <BiSolidDashboard className="mr-3" />
                    Dashboard
                </NavLink>
                <NavLink to="/admin-dashboard/employee" className={({ isActive }) =>
                    `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }>
                    <MdGroup className="mr-3" />
                    Employees
                </NavLink>
                <NavLink to="/admin-dashboard/departments" className={({ isActive }) =>
                    `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }>
                    <MdBusinessCenter className="mr-3" />
                    Departments
                </NavLink>
                <NavLink to="/admin/leaves" className={({ isActive }) =>
                    `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }>
                    <MdEventNote className="mr-3" />
                    Leaves
                </NavLink>
                <NavLink to="/admin/salary" className={({ isActive }) =>
                    `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }>
                    <MdAttachMoney className="mr-3" />
                    Salary
                </NavLink>
                <NavLink to="/admin/settings" className={({ isActive }) =>
                    `flex items-center p-4 ${isActive ? 'bg-teal-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }>
                    <MdSettings className="mr-3" />
                    Setting
                </NavLink>
            </nav>
        </div>
    );
};

export default AdminSidebar;