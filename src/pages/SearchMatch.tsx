import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { foundItems, lostReports, categories, locations } from '../data/mockData';

const SearchMatch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [searchType, setSearchType] = useState<'found' | 'lost'>('found');

  const items = searchType === 'found' ? foundItems : lostReports;

  const filteredItems = items.filter(item => {
    const matchesSearch = searchQuery === '' || 
      (searchType === 'found' 
        ? (item as any).title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item as any).description?.toLowerCase().includes(searchQuery.toLowerCase())
        : (item as any).description?.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = filterCategory === '' || item.category_id === parseInt(filterCategory);
    const matchesLocation = filterLocation === '' || item.location_id === parseInt(filterLocation);

    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Show potential matches
  const potentialMatches = foundItems
    .filter(fi => fi.status === 'available')
    .map(fi => {
      const matchingLost = lostReports.filter(lr => 
        lr.category_id === fi.category_id && 
        lr.location_id === fi.location_id &&
        lr.status === 'pending'
      );
      return { foundItem: fi, lostReports: matchingLost };
    })
    .filter(m => m.lostReports.length > 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search & Match</h1>
        <p className="text-gray-600">Search items and find potential matches between lost reports and found items</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setSearchType('found')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              searchType === 'found'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Found Items
          </button>
          <button
            onClick={() => setSearchType('lost')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              searchType === 'lost'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Lost Reports
          </button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or description..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.icon} {cat.category_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Locations</option>
              {locations.map(loc => (
                <option key={loc.location_id} value={loc.location_id}>
                  {loc.location_name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Potential Matches */}
      {potentialMatches.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Potential Matches ({potentialMatches.length})
          </h2>
          <div className="space-y-3">
            {potentialMatches.map((match, idx) => {
              const category = categories.find(c => c.category_id === match.foundItem.category_id);
              const location = locations.find(l => l.location_id === match.foundItem.location_id);
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-4 flex items-start gap-4"
                >
                  <div className="text-3xl">{category?.icon}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{match.foundItem.title}</p>
                    <p className="text-sm text-gray-500">
                      {location?.location_name} • {match.foundItem.found_date}
                    </p>
                    <p className="text-sm text-green-700 mt-2 font-medium">
                      Matches {match.lostReports.length} lost report{match.lostReports.length > 1 ? 's' : ''}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-green-600 text-white text-sm rounded-xl hover:bg-green-700 transition-colors">
                    Review
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search Results */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            Results ({filteredItems.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-50">
          {filteredItems.map((item, index) => {
            const category = categories.find(c => c.category_id === item.category_id);
            const location = locations.find(l => l.location_id === item.location_id);

            return (
              <motion.div
                key={(item as any).item_id || (item as any).report_id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.03 }}
                className="p-4 hover:bg-gray-50 transition-colors flex items-center gap-4"
              >
                <div className="text-3xl">{category?.icon}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {searchType === 'found' ? (item as any).title : category?.category_name}
                  </p>
                  <p className="text-sm text-gray-600">{(item as any).description}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {location?.location_name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {(item as any).found_date || (item as any).lost_date}
                    </span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  (item as any).status === 'available' || (item as any).status === 'pending'
                    ? 'bg-green-100 text-green-700'
                    : (item as any).status === 'claimed' || (item as any).status === 'matched'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {(item as any).status}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default SearchMatch;
