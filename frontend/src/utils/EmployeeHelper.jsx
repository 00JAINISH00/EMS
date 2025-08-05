import axios from "axios";
// import { SortOrder } from "react-data-table-component";
import DataTable from 'react-data-table-component';
import { useNavigate } from "react-router-dom";

export const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    sortable: true,
    width: "75px"
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
    width: "120px"
  },
  {
    name: "Image",
    selector: (row) => row.profileImage,
    width: "100px"
  },
  {
    name: "Department",
    selector: (row) => row.dep_name,
    width: "120px"
  },
   {
    name: "DOB",
    selector: (row) => row.dob,
    sortable: true,
    width: "120px"
  },
  {
    name: "Action",
    selector: (row) => row.action,
    sortable: true,
    center: true,
  },
];

const fetchDepartments = async () => {
    let departments

    try{
    const res = await axios.get("http://localhost:3000/api/departments", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    });
    if(res.data.success) { 
        departments = res.data.departments
    } 
    } catch(error) {
        if(error.response && !error.response.data.success) {
            alert(error.response.data.error)
        }
    }
    return departments
  };

  export const EmployeeButtons = ({Id}) => {
    const navigate = useNavigate();
  
    return(
      <div className="flex gap-2 flex-row">
        <button 
          className="px-3 py-1 bg-teal-700 text-white rounded"
          onClick={() => navigate(`/admin-dashboard/employee/${Id}`)}
        >View</button>

        <button 
          className="px-3 py-1 bg-blue-700 text-white rounded"  
          onClick={() => navigate(`/admin-dashboard/edit-employee/${Id}`)}
        >Edit</button>

        <button className="px-3 py-1 bg-yellow-700 text-white rounded"  
        >Salary</button>

        <button className="px-3 py-1 bg-red-700 text-white rounded"  
        >Leave</button>
      </div>
    )
  }

export {fetchDepartments}
