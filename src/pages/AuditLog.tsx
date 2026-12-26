import React from 'react';
import { motion } from 'framer-motion';
import { ScrollText, ArrowRight, Clock, User } from 'lucide-react';
import { auditLog, users } from '../data/mockData';

const AuditLog: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Audit Log</h1>
        <p className="text-gray-600">Automatic history of all claim status changes (populated by database triggers)</p>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-200 rounded-2xl p-4 flex items-start gap-3">
        <ScrollText className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-primary-900">Trigger-Based Logging</p>
          <p className="text-sm text-primary-700 mt-1">
            This log is automatically populated by an <code className="bg-primary-100 px-1 rounded">AFTER UPDATE</code> trigger on the <code className="bg-primary-100 px-1 rounded">Claim_Requests</code> table. Every status change is recorded with the old and new status, who made the change, and when.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Activity Timeline</h2>
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          <div className="space-y-6">
            {auditLog.map((entry, index) => {
              const changedBy = users.find(u => u.user_id === entry.changed_by);
              
              return (
                <motion.div
                  key={entry.log_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex items-start gap-4 pl-12"
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-4 w-5 h-5 rounded-full border-4 border-white shadow-sm ${
                    entry.new_status === 'approved'
                      ? 'bg-green-500'
                      : entry.new_status === 'rejected'
                      ? 'bg-red-500'
                      : 'bg-blue-500'
                  }`}></div>

                  {/* Content */}
                  <div className="flex-1 bg-gray-50 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{entry.item_title}</p>
                        <p className="text-sm text-gray-600">
                          Claimed by <span className="font-medium">{entry.claimant_name}</span>
                        </p>
                      </div>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(entry.log_time).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        entry.old_status === 'pending' ? 'bg-blue-100 text-blue-700' :
                        entry.old_status === 'approved' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {entry.old_status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        entry.new_status === 'pending' ? 'bg-blue-100 text-blue-700' :
                        entry.new_status === 'approved' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {entry.new_status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Changed by: {changedBy?.full_name} ({changedBy?.role})
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SQL Trigger Reference */}
      <div className="bg-gray-900 rounded-2xl p-6 text-white">
        <h3 className="text-sm font-medium text-gray-400 mb-3">SQL Trigger (Audit_Log)</h3>
        <pre className="text-sm text-green-400 overflow-x-auto">
{`CREATE TRIGGER trg_audit_claim_status
AFTER UPDATE ON Claim_Requests
FOR EACH ROW
BEGIN
  IF OLD.status <> NEW.status THEN
    INSERT INTO Audit_Log (claim_id, old_status, new_status, 
                           changed_by, log_time)
    VALUES (NEW.claim_id, OLD.status, NEW.status, 
            @current_user, NOW());
  END IF;
END;`}
        </pre>
      </div>
    </motion.div>
  );
};

export default AuditLog;
