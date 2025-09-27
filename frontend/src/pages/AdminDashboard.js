import React from 'react';
import { Helmet } from 'react-helmet-async';

const AdminDashboard = () => {
  return (
    <div className="max-w-6xl mx-auto py-10">
      <Helmet>
        <title>Admin Dashboard | Finance Manager</title>
      </Helmet>
      <h1 className="text-3xl font-bold mb-6 text-center text-primary-700">Admin Dashboard</h1>
      <div className="bg-white rounded-lg shadow p-8">
        <p className="text-lg text-gray-700 mb-4">Welcome, Admin! Here you can view and manage all users, transactions, categories, and accounts.</p>
        {/* Add admin controls, stats, and management tables here */}
        <div className="text-gray-500">(Admin features coming soon...)</div>
      </div>
    </div>
  );
};

export default AdminDashboard;
