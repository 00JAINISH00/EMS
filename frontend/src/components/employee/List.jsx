import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DepartmentButtons } from "../../utils/DepartmentHelper";
import { columns, EmployeeButtons } from "../../utils/EmployeeHelper";
import DataTable from "react-data-table-component";

import axios from "axios";

const List = () => {
  const [employee, setEmployee] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);
  const [searchDep, setSearchDep] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      setEmpLoading(true);
      try {
        const response = await axios.get("http://localhost:3000/api/employee", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.data.success) {
          let sno = 1;
          
          const data = await response.data.employee.map((emp) => ({
            _id: emp._id,
            sno: sno++,
            dep_name: emp.department ? emp.department.dep_name : "N/A",
            // name: emp.userId,
            name: emp.userId ? emp.userId.name : "N/A",

            dob: emp.dob ? new Date(emp.dob).toLocaleDateString() : "N/A",
            profileImage: (
              <img width={50} height={50} className="rounded-full"
                src={emp.userId && emp.userId.profileImage ? `http://localhost:3000/uploads/${emp.userId.profileImage}` : "default-profile.png"}
              />
            ),
            action: <EmployeeButtons Id={emp._id} />,
          }));
          setEmployee(data);
          console.log(data)
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setEmpLoading(false);
      }
    };
    fetchEmployee();
  }, []);

  const filteredEmployees = employee.filter(emp =>
    emp.dep_name.toLowerCase().includes(searchDep.toLowerCase()) ||
    emp.name.toLowerCase().includes(searchDep.toLowerCase())
  );

  return (
    <div className="p-5">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold">Manage Employee</h3>
      </div>
      <div className="flex flex-wrap justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search By Dep Name"
          className="px-4 py-1.5 border rounded"
          value={searchDep}
          onChange={(e) => setSearchDep(e.target.value)}
          
        />
        <Link
          to="/admin-dashboard/add-employee"
          className="px-4 py-1.5 bg-teal-600 text-white rounded"
        >
          Add New Employee
        </Link>
      </div>
      <div>
        {/* <DataTable columns={columns} data={employee} /> */}
        <DataTable
          title="Employee List"
          columns={columns}
          data={filteredEmployees}
          defaultSortField="employeeId"
          defaultSortAsc={true}
          pagination
        />
      </div>
    </div>
  );
};

export default List;
