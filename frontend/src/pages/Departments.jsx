import React, { useState } from 'react';
import { FaEdit, FaTrash, FaSearch } from 'react-icons/fa';

const Departments = () => {
  const [departments] = useState([
    { id: 1, name: 'IT' },
    { id: 2, name: 'Database' },
    { id: 3, name: 'Logistic' },
  ]);

  return (
    <div className="flex-1 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Manage Departments</h1>
        <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">
          Add New Department
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative">
        <input
          type="text"
          placeholder="Search By Department"
          className="w-64 pl-10 pr-4 py-2 border rounded"
        />
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
      </div>

      {/* Departments Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                S No
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {departments.map((dept) => (
              <tr key={dept.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {dept.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {dept.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-white bg-green-500 px-3 py-1 rounded mr-2 hover:bg-green-600">
                    Edit
                  </button>
                  <button className="text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end mt-4 gap-2">
        <span className="text-sm text-gray-700">Rows per page:</span>
        <select className="border rounded px-2 py-1">
          <option>10</option>
          <option>20</option>
          <option>30</option>
        </select>
        <span className="text-sm text-gray-700">1-3 of 3</span>
        <div className="flex gap-1">
          <button className="p-1 rounded border hover:bg-gray-100">&lt;&lt;</button>
          <button className="p-1 rounded border hover:bg-gray-100">&lt;</button>
          <button className="p-1 rounded border hover:bg-gray-100">&gt;</button>
          <button className="p-1 rounded border hover:bg-gray-100">&gt;&gt;</button>
        </div>
      </div>
    </div>
  );
};

export default Departments; 