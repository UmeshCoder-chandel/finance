import React from "react";
import { Helmet } from "react-helmet-async";
import {
  TrendingUp,
  TrendingDown,
  CreditCard,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    { name: "Total Balance", value: "$12,345.67", change: "+12.5%", type: "positive", icon: DollarSign },
    { name: "Monthly Income", value: "$5,432.10", change: "+8.2%", type: "positive", icon: TrendingUp },
    { name: "Monthly Expenses", value: "$3,210.45", change: "-2.1%", type: "negative", icon: TrendingDown },
    { name: "Active Accounts", value: "4", change: "+1", type: "positive", icon: CreditCard },
  ];

  const recentTransactions = [
    { id: 1, description: "Grocery Shopping", amount: -85.5, date: "2024-01-15", category: "Food & Dining", account: "Main Checking" },
    { id: 2, description: "Salary Deposit", amount: 3500, date: "2024-01-14", category: "Salary", account: "Main Checking" },
    { id: 3, description: "Gas Station", amount: -45.2, date: "2024-01-13", category: "Transportation", account: "Credit Card" },
    { id: 4, description: "Coffee Shop", amount: -12.75, date: "2024-01-12", category: "Food & Dining", account: "Credit Card" },
  ];

  const formatAmount = (amount) => (amount > 0 ? `+$${amount.toFixed(2)}` : `-$${Math.abs(amount).toFixed(2)}`);

  return (
    <>
      <Helmet>
        <title>Dashboard - Finance Manager</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-500">Welcome back! Here's a snapshot of your finances.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition">
                <div className="flex items-center">
                  <div className="p-3 bg-indigo-50 rounded-full">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div className="ml-4 w-full">
                    <p className="text-sm text-gray-500">{stat.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xl font-semibold text-gray-900">{stat.value}</p>
                      <div className={`flex items-center text-sm font-medium ${stat.type === "positive" ? "text-green-600" : "text-red-600"}`}>
                        {stat.type === "positive" ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts & Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending Chart */}
          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Spending Overview</h2>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <TrendingUp className="h-12 w-12 text-gray-400" />
              <p className="mt-2 text-gray-500 text-sm">Chart will appear here</p>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white shadow rounded-xl overflow-hidden">
            <h2 className="text-lg font-medium text-gray-900 p-6 border-b">Recent Transactions</h2>
            <ul className="divide-y divide-gray-200">
              {recentTransactions.map((tx) => (
                <li key={tx.id} className="flex justify-between items-center px-6 py-4 hover:bg-gray-50 transition">
                  <div className="flex items-center">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${tx.amount > 0 ? "bg-green-100" : "bg-red-100"}`}>
                      {tx.amount > 0 ? <ArrowUpRight className="h-5 w-5 text-green-600" /> : <ArrowDownRight className="h-5 w-5 text-red-600" />}
                    </div>
                    <div className="ml-4">
                      <p className="text-gray-900 font-medium">{tx.description}</p>
                      <p className="text-gray-500 text-sm">{tx.category} • {tx.account}</p>
                    </div>
                  </div>
                  <p className={`font-medium ${tx.amount > 0 ? "text-green-600" : "text-red-600"}`}>{formatAmount(tx.amount)}</p>
                </li>
              ))}
            </ul>
            <div className="p-4 border-t text-right">
              <a href="/transactions" className="text-indigo-600 hover:text-indigo-500 font-medium text-sm">
                View all transactions →
              </a>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">Add Transaction</button>
            <button className="bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition">Create Account</button>
            <button className="bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition">Add Category</button>
            <button className="bg-gray-100 text-gray-900 py-2 rounded-lg hover:bg-gray-200 transition">View Reports</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
