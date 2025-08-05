import React, { useEffect, useState } from "react";
import { fetchDepartments } from "../../utils/EmployeeHelper";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const [employee ,setEmployee] = useState({
    name : '',
    maritalStatus: '',
    designation: '',
    salary: 0,
    department: ''
});
  const [departments ,setDepartments] = useState([]);
  const navigate = useNavigate();
  const {id} = useParams();

  useEffect(()=> {
      const getDepartments = async () => {
        const departments =await fetchDepartments();
        console.log("Fetched departments:", departments);
        setDepartments(departments);
      }
      getDepartments();
    }, []);


  useEffect(() => {
    const fetchEmployee = async() => {
      const res = await axios.get(`http://localhost:3000/api/employee/${id}`, 
        {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(res.data.success) {
            const employee = res.data.employee;
          setEmployee((prev) => ({...prev,
            name: employee.userId.name,
            maritalStatus: employee.maritalStatus,
            designation: employee.designation,
            salary: employee.salary,
            department: employee.department._id
          }));
      } 
    } 
    fetchEmployee(); 
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;  
      setEmployee({...employee, [name]: value });   
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    try {
        const response = await axios.put(`http://localhost:3000/api/employee/${id}`,
            employee,{
          headers: {
            "Authorization" : `Bearer ${localStorage.getItem('token')}`
          }
        });
        if(response.data.success) {
            navigate("/admin-dashboard/employee");
        }
    } catch (error) {
      if(error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
      <h2 className="text-2xl font-bold mb-6">Edit Employee</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Insert Name"
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Marital Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Marital Status</label>
          <select
            name="maritalStatus"
             onChange={handleChange}
             value={employee.maritalStatus}
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
            required
          >
            <option value="">Select Status</option>
            <option value="single">Single</option>
            <option value="married">Married</option>
          </select>
        </div>

        {/* Designation */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Designation</label>
          <input
            type="text"
            name="designation"
            onChange={handleChange}
            value={employee.designation}
            placeholder="Designation"
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
            required
          />
        </div>


        {/* Salary */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Salary</label>
          <input
            type="number"
            name="salary"
            onChange={handleChange}
            value={employee.salary}
            placeholder="Salary"
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
            required
          />
        </div>

        
        {/* Department */}
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700">Department</label>
          <select
            name="department"
            onChange={handleChange}
            value={employee.department}
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md"
            required
          >
            <option value="">Select Department</option>
            {departments.map(dep => (
              <option key={dep._id} value={dep._id}>{dep.dep_name}</option>
            ))}

          </select>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md mt-4"
          >
            Edit Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
