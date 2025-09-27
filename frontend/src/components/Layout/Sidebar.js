import React from "react";
import { NavLink } from "react-router-dom";
import { Home, CreditCard, TrendingUp, Tag, User, LogOut } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

const Sidebar = () => {
  const { logout, user } = useAuthStore();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Accounts", href: "/accounts", icon: CreditCard },
    { name: "Transactions", href: "/transactions", icon: TrendingUp },
    { name: "Categories", href: "/categories", icon: Tag },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-gray-200 shadow-sm">
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="h-10 w-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <h1 className="ml-3 text-xl font-semibold text-gray-900">Finance</h1>
        </div>
      </div>

      {/* User Info */}
      <div className="flex items-center px-4 py-4 border-b border-gray-200">
        <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-600 font-medium text-sm">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">{user?.name || "User"}</p>
          <p className="text-xs text-gray-500">{user?.email || ""}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-primary-100 text-primary-900 shadow-inner"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <Icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="flex-shrink-0 px-4 py-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3 text-gray-400" />
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
