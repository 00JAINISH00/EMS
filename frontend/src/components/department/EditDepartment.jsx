import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const EditDepartment = () => {
  const {id} = useParams()
  const [department, setDepartment] = useState([])
  const[depLoading,setDepLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDepartments = async() => {
      setDepLoading(true)
      const res = await axios.get(`http://localhost:3000/api/departments/${id}`, 
        {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`
        }
      });
      if(res.data.success) {
          setDepartment(res.data.department)
      } 
      setDepLoading(false)
    } 
    fetchDepartments(); 
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  }

  if (depLoading || !department) return <div>Loading...</div>

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
        const response = await axios.put(`http://localhost:3000/api/departments/${id}`,department,{
          headers: {
            "Authorization" : `Bearer ${localStorage.getItem('token')}`
          }
        })
        console.log("API Response:", response.data); // Debug line
        if(response.data.success) {
            navigate("/admin-dashboard/departments")
        }
    } catch (error) {
      console.log("API Error:", error); // Debug line
      if(error.response && !error.response.data.success) {
        alert(error.response.data.error)
      }
    }
  }

  return (
     <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96">
      <h2 className="text-2xl font-bold mb-6">Edit Department</h2>
      <form onSubmit={handleSubmit}> {/* Attach handleSubmit to the form */}
        <div>
          <label 
            htmlFor="dep_name" 
            className="text-sm font-medium text-gray-700"
          >
            Department Name
          </label>
          <input 
            type="text" 
            id="dep_name" // Added id for better accessibility
            name="dep_name" 
            placeholder="Department Name" 
            className="mt-1 w-full p-2 border border-gray-300 rounded-md" 
            value={department.dep_name} // Controlled component
            onChange={handleChange} // Attach handleChange
            required 
          />
        </div>

        <div className="mt-3">
          <label 
            htmlFor="description" 
            className="block text-sm font-medium text-gray-700"
          >
            Description
          </label>
          <textarea 
            id="description" // Added id for better accessibility
            name="description" 
            placeholder="Description" 
            className="mt-1 p-2 block w-full border border-gray-300 rounded-md" 
            rows="4"
            value={department.description} // Controlled component
            onChange={handleChange} // Attach handleChange
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md"
        >
          Edit Department
        </button>
      </form>
    </div>
  )
}

export default EditDepartment