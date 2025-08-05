import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import axios from "axios";
import { columns, DepartmentButtons } from "../../utils/DepartmentHelper";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [depLoading, setDepLoading] = useState(false);

  // Move fetchDepartments outside useEffect so it can be called after delete
  const fetchDepartments = async () => {
    setDepLoading(true);
    const res = await axios.get("http://localhost:3000/api/departments", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    });
    if(res.data.success) {
      let sno = 1;
      const data = await res.data.departments.map((dep)=>(
        {
          _id: dep._id,
          sno: sno++,
          dep_name: dep.dep_name,
          action: (<DepartmentButtons DepId={dep._id} onDepartmentDelete={onDepartmentDelete}/>)
        }))
      setDepartments(data)
      setDepLoading(false)
    } 
  }

  // Update onDepartmentDelete to refetch departments after delete
  const onDepartmentDelete = async (id) => {
    await fetchDepartments();
  }
 
  useEffect(() => {
    fetchDepartments(); 
  }, []);

  return (
    <>
    {depLoading ? <div>Loading...</div> :
    <div className="p-5">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold">Manage Departments</h3>
      </div>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search By Dep Name"
          className="px-4 py-1.5 border rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Link
          to="/admin-dashboard/add-department"
          className="px-4 py-1.5 bg-teal-600 text-white rounded"
        >
          Add New Department
        </Link>
      </div>

      <div  className="mt-5">
        <DataTable columns={columns} data={departments}/>
      </div>
    </div>
    }</>
  );
};

export default DepartmentList;
