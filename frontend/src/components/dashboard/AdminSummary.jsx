import React from 'react';
import { FaUsers, FaBuilding, FaMoneyBill, FaFileAlt, FaCheck, FaClock, FaTimes } from 'react-icons/fa';

const AdminSummary = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Dashboard Overview</h2>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-teal-600 text-white mr-4">
            <FaUsers size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Total Employees</h3>
            <p className="text-2xl font-semibold">5</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-yellow-500 text-white mr-4">
            <FaBuilding size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Total Departments</h3>
            <p className="text-2xl font-semibold">3</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-red-500 text-white mr-4">
            <FaMoneyBill size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Monthly Pay</h3>
            <p className="text-2xl font-semibold">$2500</p>
          </div>
        </div>
      </div>
      {/* Leave Details Section */}
      <h2 className="text-2xl font-semibold mb-6">Leave Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-teal-600 text-white mr-4">
            <FaFileAlt size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Leave Applied</h3>
            <p className="text-2xl font-semibold">2</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-green-500 text-white mr-4">
            <FaCheck size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Leave Approved</h3>
            <p className="text-2xl font-semibold">2</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-yellow-500 text-white mr-4">
            <FaClock size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Leave Pending</h3>
            <p className="text-2xl font-semibold">1</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center">
          <div className="p-3 rounded-full bg-red-500 text-white mr-4">
            <FaTimes size={24} />
          </div>
          <div>
            <h3 className="text-gray-500">Leave Rejected</h3>
            <p className="text-2xl font-semibold">2</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSummary;
