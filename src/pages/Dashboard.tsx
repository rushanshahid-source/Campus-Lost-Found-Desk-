import React from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  FileText,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { dashboardStats, foundItems, categories, locations } from '../data/mockData';

const Dashboard: React.FC = () => {
  const stats = [
    {
      label: 'Total Found Items',
      value: dashboardStats.totalFound,
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      label: 'Lost Reports',
      value: dashboardStats.totalLost,
      icon: FileText,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
    {
      label: 'Items Returned',
      value: dashboardStats.totalReturned,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      label: 'Pending Claims',
      value: dashboardStats.pendingClaims,
      icon: Clock,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
  ];

  const recentItems = foundItems.slice(0, 5);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of lost and found items at PAF-IAST campus</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.bgColor} p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Found Items */}
        <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Found Items</h2>
            <Package className="w-5 h-5 text-primary-500" />
          </div>
          <div className="space-y-4">
            {recentItems.map((foundItem, index) => {
              const category = categories.find(c => c.category_id === foundItem.category_id);
              const location = locations.find(l => l.location_id === foundItem.location_id);
              
              return (
                <motion.div
                  key={foundItem.item_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="text-3xl">{category?.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{foundItem.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {location?.location_name}
                      </span>
                      <span className="text-xs text-gray-500">{foundItem.found_date}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    foundItem.status === 'available'
                      ? 'bg-green-100 text-green-700'
                      : foundItem.status === 'claimed'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {foundItem.status}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={item} className="space-y-6">
          {/* Available Items */}
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Available Items</h3>
              <Package className="w-5 h-5 opacity-80" />
            </div>
            <p className="text-4xl font-bold mb-2">{dashboardStats.availableItems}</p>
            <p className="text-sm opacity-90">Ready to be claimed</p>
          </div>

          {/* Matched Items */}
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Matched Items</h3>
              <CheckCircle className="w-5 h-5 opacity-80" />
            </div>
            <p className="text-4xl font-bold mb-2">{dashboardStats.matchedItems}</p>
            <p className="text-sm opacity-90">Found their owners</p>
          </div>

          {/* Priority Alert */}
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <AlertCircle className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Priority Items</h3>
            </div>
            <p className="text-sm opacity-90">
              2 high-priority items (ID Card, Laptop) awaiting claims
            </p>
          </div>
        </motion.div>
      </div>

      {/* Categories Overview */}
      <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Items by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.slice(0, 5).map((category, index) => {
            const itemCount = foundItems.filter(item => item.category_id === category.category_id).length;
            return (
              <motion.div
                key={category.category_id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <p className="text-sm font-medium text-gray-900">{category.category_name}</p>
                <p className="text-2xl font-bold text-primary-600 mt-1">{itemCount}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
