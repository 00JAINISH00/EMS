import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Departments from "./pages/Departments";
import AddDepartment from "./components/department/AddDepartment";
import DepartmentList from "./components/department/DepartmentList";
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";
import AdminSummary from "./components/dashboard/AdminSummary";
import EditDepartment from "./components/department/EditDepartment";
import Add from "./components/employee/Add";
import List from "./components/employee/List";
import View from "./components/employee/View";
import Edit from "./components/employee/Edit";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"  element={<EmployeeDashboard/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={
          <PrivateRoutes>
            <RoleBaseRoutes requiredRole={["admin"]}>
              <AdminDashboard />
            </RoleBaseRoutes>
          </PrivateRoutes>
        }>
          <Route index element={<AdminSummary />} />
          <Route path="departments" element={<DepartmentList />} />
          <Route path="add-department" element={<AddDepartment />} />
          <Route path="department/:id" element={<EditDepartment />} />
          <Route path="employee" element={<List/>} />
          <Route path="add-employee" element={<Add/>} />
          <Route path="employee/:id" element={<View/>} />
          <Route path="edit-employee/:id" element={<Edit/>} />
        </Route>
        <Route path="/employee/dashboard" element={
          <PrivateRoutes>
            <RoleBaseRoutes requiredRole={["employee"]}>
              <EmployeeDashboard />
            </RoleBaseRoutes>
          </PrivateRoutes>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
