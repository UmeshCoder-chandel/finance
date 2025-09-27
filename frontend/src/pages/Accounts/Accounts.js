import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Plus, CreditCard, TrendingUp, TrendingDown, MoreVertical } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";

const Accounts = () => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data
  const accounts = [
    { id: 1, name: "Main Checking", type: "checking", balance: 5432.1, currency: "USD", bankName: "Chase Bank", accountNumber: "****1234" },
    { id: 2, name: "Savings Account", type: "savings", balance: 12500.0, currency: "USD", bankName: "Chase Bank", accountNumber: "****5678" },
    { id: 3, name: "Credit Card", type: "credit_card", balance: -1250.75, currency: "USD", bankName: "Chase Bank", accountNumber: "****9012" },
    { id: 4, name: "Investment Portfolio", type: "investment", balance: 25000.0, currency: "USD", bankName: "Fidelity", accountNumber: "****3456" },
  ];

  const getAccountIcon = (type) => {
    switch (type) {
      case "checking": return "🏦";
      case "savings": return "💰";
      case "credit_card": return "💳";
      case "investment": return "📈";
      case "loan": return "🏠";
      case "cash": return "💵";
      default: return "📊";
    }
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <>
      <Helmet>
        <title>Accounts - Finance Manager</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Accounts</h1>
            <p className="text-gray-500 mt-1">Manage all your financial accounts in one place.</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 md:mt-0 px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center hover:bg-indigo-700 transition duration-200"
          >
            <Plus className="h-4 w-4 mr-2" /> Add Account
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-md flex flex-col items-center">
            <h3 className="text-gray-500 text-sm">Total Balance</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{formatCurrency(totalBalance)}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md flex flex-col items-center">
            <h3 className="text-gray-500 text-sm">Accounts</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{accounts.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md flex flex-col items-center">
            <h3 className="text-gray-500 text-sm">Net Worth</h3>
            <p className={`text-2xl font-bold mt-2 ${totalBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(totalBalance)}
            </p>
          </div>
        </div>

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map((account) => (
            <div key={account.id} className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition duration-200">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getAccountIcon(account.type)}</div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{account.name}</h3>
                    <p className="text-sm text-gray-500">{account.type.replace('_', ' ').toUpperCase()}</p>
                  </div>
                </div>
                <MoreVertical className="h-5 w-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
              </div>

              <div className="mt-4">
                <p className={`text-2xl font-bold ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(account.balance)}
                </p>
                <p className="text-sm text-gray-500 mt-1">{account.bankName} • {account.accountNumber}</p>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div className="flex items-center text-sm">
                  {account.balance >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  )}
                  <span className={account.balance >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {account.balance >= 0 ? 'Positive' : 'Negative'}
                  </span>
                </div>
                <button className="text-indigo-600 text-sm hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Account Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-start pt-20 z-50">
            <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Account</h3>
              <p className="text-sm text-gray-500 mb-4">This is a placeholder form for adding accounts.</p>
              <div className="flex justify-end space-x-3">
                <button onClick={() => setShowAddModal(false)} className="px-3 py-1 bg-gray-300 rounded-lg hover:bg-gray-400">Cancel</button>
                <button onClick={() => setShowAddModal(false)} className="px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Add Account</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Accounts;
