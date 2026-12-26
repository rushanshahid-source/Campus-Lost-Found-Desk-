import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Package, MapPin, Calendar, Eye, X } from 'lucide-react';
import { foundItems, categories, locations, users } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const FoundItems: React.FC = () => {
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredItems = filterStatus === 'all' 
    ? foundItems 
    : foundItems.filter(item => item.status === filterStatus);

  const item = foundItems.find(i => i.item_id === selectedItem);
  const itemCategory = item ? categories.find(c => c.category_id === item.category_id) : null;
  const itemLocation = item ? locations.find(l => l.location_id === item.location_id) : null;
  const loggedBy = item ? users.find(u => u.user_id === item.logged_by) : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Found Items</h1>
          <p className="text-gray-600">Items logged by desk operators</p>
        </div>
        {(user?.role === 'admin' || user?.role === 'operator') && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Log Found Item
          </motion.button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all', 'available', 'claimed', 'returned'].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filterStatus === status
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((foundItem, index) => {
          const category = categories.find(c => c.category_id === foundItem.category_id);
          const location = locations.find(l => l.location_id === foundItem.location_id);
          
          return (
            <motion.div
              key={foundItem.item_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedItem(foundItem.item_id)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg cursor-pointer transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{category?.icon}</div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  foundItem.status === 'available'
                    ? 'bg-green-100 text-green-700'
                    : foundItem.status === 'claimed'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {foundItem.status}
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{foundItem.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{foundItem.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>{location?.location_name}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{foundItem.found_date}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedItem(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-6xl">{itemCategory?.icon}</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{item.title}</h2>
                  <p className="text-sm text-gray-500">{itemCategory?.category_name}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Location Found</p>
                  <p className="font-medium text-gray-900">{itemLocation?.location_name}</p>
                  <p className="text-sm text-gray-500">{itemLocation?.building}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Date Found</p>
                  <p className="font-medium text-gray-900">{item.found_date}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Logged By</p>
                  <p className="font-medium text-gray-900">{loggedBy?.full_name}</p>
                  <p className="text-sm text-gray-500 capitalize">{loggedBy?.role}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <p className={`font-medium capitalize ${
                    item.status === 'available' ? 'text-green-600' :
                    item.status === 'claimed' ? 'text-yellow-600' : 'text-blue-600'
                  }`}>{item.status}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Add Item Modal */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Log Found Item</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Item Title</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., Blue Student ID Card"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                    {categories.map(cat => (
                      <option key={cat.category_id} value={cat.category_id}>
                        {cat.icon} {cat.category_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                    {locations.map(loc => (
                      <option key={loc.location_id} value={loc.location_id}>
                        {loc.location_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                  placeholder="Describe the item in detail..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Found</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                >
                  Log Item
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default FoundItems;
