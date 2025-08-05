import React from 'react';
import {useAuth} from '../../context/AuthCountext'


const Navbar = () => {
  const [user, login, logout, loading] = useAuth()
  return (
    <header className="bg-teal-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl">Welcome, Admin</h1>
      <button className="bg-teal-700 px-4 py-2 rounded hover:bg-teal-800" onClick={logout}>
        Logout
      </button>
    </header>
  );
};

export default Navbar;
