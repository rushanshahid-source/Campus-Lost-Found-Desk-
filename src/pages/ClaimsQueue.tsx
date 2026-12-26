import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock, ArrowUp, ArrowDown, AlertTriangle } from 'lucide-react';
import { claimRequests, foundItems, users, categories } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const ClaimsQueue: React.FC = () => {
  const { user } = useAuth();
  const [sortBy, setSortBy] = useState<'priority' | 'time'>('priority');

  // Sort claims: by priority (category priority_level DESC) then by request_time ASC
  const sortedClaims = [...claimRequests]
    .filter(c => c.status === 'pending')
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const itemA = foundItems.find(i => i.item_id === a.item_id);
        const itemB = foundItems.find(i => i.item_id === b.item_id);
        const catA = categories.find(c => c.category_id === itemA?.category_id);
        const catB = categories.find(c => c.category_id === itemB?.category_id);
        const priorityDiff = (catB?.priority_level || 0) - (catA?.priority_level || 0);
        if (priorityDiff !== 0) return priorityDiff;
      }
      return new Date(a.request_time).getTime() - new Date(b.request_time).getTime();
    });

  const approvedClaims = claimRequests.filter(c => c.status === 'approved');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Claims Queue</h1>
          <p className="text-gray-600">FIFO queue with priority handling for valuable items</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSortBy('priority')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              sortBy === 'priority'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
            By Priority
          </button>
          <button
            onClick={() => setSortBy('time')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              sortBy === 'time'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            By Time
          </button>
        </div>
      </div>

      {/* Priority Info Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-amber-900">Priority Queue Active</p>
          <p className="text-sm text-amber-700 mt-1">
            High-priority items (ID Cards, Laptops, Phones) are served first. Within the same priority level, claims are processed FIFO (first-in, first-out).
          </p>
        </div>
      </div>

      {/* Pending Claims */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-500" />
            Pending Claims ({sortedClaims.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-50">
          {sortedClaims.map((claim, index) => {
            const foundItem = foundItems.find(i => i.item_id === claim.item_id);
            const claimant = users.find(u => u.user_id === claim.user_id);
            const category = categories.find(c => c.category_id === foundItem?.category_id);
            const isHighPriority = (category?.priority_level || 0) >= 4;

            return (
              <motion.div
                key={claim.claim_id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-6 hover:bg-gray-50 transition-colors ${
                  isHighPriority ? 'border-l-4 border-l-amber-400' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-sm font-bold text-primary-700">
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          <span className="text-2xl">{category?.icon}</span>
                          {foundItem?.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Claimed by: <span className="font-medium">{claimant?.full_name}</span>
                          <span className="text-gray-400 ml-2">({claimant?.reg_no})</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Requested: {new Date(claim.request_time).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {isHighPriority && (
                          <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full flex items-center gap-1">
                            <ArrowUp className="w-3 h-3" />
                            High Priority
                          </span>
                        )}
                        {(user?.role === 'admin' || user?.role === 'operator') && (
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors"
                              title="Approve Claim"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
                              title="Reject Claim"
                            >
                              <XCircle className="w-5 h-5" />
                            </motion.button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Approved Claims */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            Approved Claims ({approvedClaims.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-50">
          {approvedClaims.map((claim) => {
            const foundItem = foundItems.find(i => i.item_id === claim.item_id);
            const claimant = users.find(u => u.user_id === claim.user_id);
            const category = categories.find(c => c.category_id === foundItem?.category_id);

            return (
              <div key={claim.claim_id} className="p-6 flex items-center gap-4">
                <div className="text-3xl">{category?.icon}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{foundItem?.title}</p>
                  <p className="text-sm text-gray-500">Returned to {claimant?.full_name}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                  Approved
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default ClaimsQueue;
