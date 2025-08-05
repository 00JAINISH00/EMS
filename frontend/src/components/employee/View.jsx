import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const View = () => {

  const {id} = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async() => {
      const res = await axios.get(`http://localhost:3000/api/Employee/${id}`, 
        {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(res.data.success) {
          setEmployee(res.data.employee)
      } 
    } 
    fetchEmployee(); 
  }, [id]);

  return (
    <> {employee ? (
    <div className= "max-w-3xl mx-auto mt-10 bg-white p-8 rounded-mg shadow-md">
      <h2 className='text-2xl font-bold mb-8 text-center'>
        Employee detail
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
      <div>
        <img src={`http://localhost:3000/uploads/${employee.userId.profileImage}`} 
        className='rounded-full border w-72'
        />
      </div>
      <div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Name:</p>
            <p className='text-lg'>{employee.userId.name}</p>
        </div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Employee ID:</p>
            <p className='text-lg'>{employee.employeeId}</p>
        </div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Date of Birth:</p>
            <p className='text-lg'>
              {
                new Date(employee.dob).toLocaleDateString()
              }
            </p>
        </div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Gender:</p>
            <p className='text-lg'>{employee.gender}</p>
        </div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Department:</p>
            <p className='text-lg'>{employee.department ? employee.department.dep_name : "N/A"}</p>
        </div>
        <div className='flex space-x-3 mb-5'>
            <p className='text-lg font-bold'>Marital Status:</p>
            <p className='text-lg'>{employee.maritalStatus}</p>
        </div>
      </div>
      </div>
    </div>
    ): <div>Loading...</div>}</>
  )
}

export default View