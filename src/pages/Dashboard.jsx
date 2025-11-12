import React from 'react';
import Sidebar from '../components/Sidebar.jsx';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      

      
      <main className="flex-1 p-6 bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Welcome to your dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">Widget 1</div>
          <div className="bg-white p-4 rounded shadow">Widget 2</div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
