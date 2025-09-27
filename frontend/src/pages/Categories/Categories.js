import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Plus, Tag, MoreVertical } from "lucide-react";

const Categories = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { id: 1, name: "Food & Dining", type: "expense", color: "#ef4444", icon: "🍽️", transactionCount: 45 },
    { id: 2, name: "Transportation", type: "expense", color: "#dc2626", icon: "🚗", transactionCount: 23 },
    { id: 3, name: "Salary", type: "income", color: "#22c55e", icon: "💼", transactionCount: 12 },
    { id: 4, name: "Entertainment", type: "expense", color: "#f59e0b", icon: "🎬", transactionCount: 18 },
    { id: 5, name: "Bills & Utilities", type: "expense", color: "#8b5cf6", icon: "⚡", transactionCount: 8 },
    { id: 6, name: "Freelance", type: "income", color: "#06b6d4", icon: "💻", transactionCount: 5 },
    { id: 7, name: "Healthcare", type: "expense", color: "#f97316", icon: "🏥", transactionCount: 3 },
    { id: 8, name: "Shopping", type: "expense", color: "#ec4899", icon: "🛍️", transactionCount: 15 },
  ];

  const incomeCategories = categories.filter((cat) => cat.type === "income");
  const expenseCategories = categories.filter((cat) => cat.type === "expense");

  const getTypeColor = (type) => {
    switch (type) {
      case "income":
        return "text-green-700 bg-green-100";
      case "expense":
        return "text-red-700 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeLabel = (type) => (type === "income" ? "Income" : type === "expense" ? "Expense" : "Other");

  return (
    <>
      <Helmet>
        <title>Categories - Finance Manager</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
            <p className="mt-1 text-sm text-gray-500">
              Organize your transactions with custom categories.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus className="h-4 w-4 mr-2" /> Add Category
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-xl shadow p-4 flex items-center">
            <Tag className="h-8 w-8 text-indigo-600" />
            <div className="ml-4">
              <p className="text-sm text-gray-500">Total Categories</p>
              <p className="text-lg font-semibold text-gray-900">{categories.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-4 flex items-center">
            <div className="h-8 w-8 bg-green-100 text-green-700 flex items-center justify-center rounded-full font-bold">+</div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Income Categories</p>
              <p className="text-lg font-semibold text-gray-900">{incomeCategories.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-4 flex items-center">
            <div className="h-8 w-8 bg-red-100 text-red-700 flex items-center justify-center rounded-full font-bold">-</div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Expense Categories</p>
              <p className="text-lg font-semibold text-gray-900">{expenseCategories.length}</p>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...incomeCategories, ...expenseCategories].map((category) => (
            <div
              key={category.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center hover:shadow-lg transition"
            >
              <div className="flex items-center">
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white text-lg mr-3"
                  style={{ backgroundColor: category.color }}
                >
                  {category.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{category.name}</p>
                  <p className="text-xs text-gray-500">{category.transactionCount} transactions</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(category.type)}`}>
                  {getTypeLabel(category.type)}
                </span>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Category Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start pt-24 z-50">
            <div className="bg-white rounded-xl p-6 shadow-lg w-96">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Category</h3>
              <p className="text-sm text-gray-500 mb-4">This is a placeholder for the add category form.</p>
              <div className="flex justify-end space-x-3">
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">Cancel</button>
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Add Category</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Categories;
