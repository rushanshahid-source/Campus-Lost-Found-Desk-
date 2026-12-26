import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, Calendar, Tag } from 'lucide-react';
import { foundItems, categories, locations } from '../data/mockData';

const PublicBoard: React.FC = () => {
  const availableItems = foundItems.filter(item => item.status === 'available');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center py-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg mb-4"
        >
          <Globe className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Public Board</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Unclaimed items currently at the Lost & Found desk. If you recognize any item, please visit the desk with your student ID.
        </p>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {availableItems.map((item, index) => {
          const category = categories.find(c => c.category_id === item.category_id);
          const location = locations.find(l => l.location_id === item.location_id);

          return (
            <motion.div
              key={item.item_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Item Icon Header */}
              <div className="h-32 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center relative">
                <span className="text-6xl">{category?.icon}</span>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-primary-700 rounded-full shadow-sm">
                    {category?.category_name}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 text-primary-500" />
                    <span>{location?.location_name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 text-primary-500" />
                    <span>{item.found_date}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400 text-center">
                    Visit the desk to claim this item
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {availableItems.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎉</div>
          <p className="text-xl font-medium text-gray-600">All items have been claimed!</p>
        </div>
      )}
    </motion.div>
  );
};

export default PublicBoard;
