import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone } from 'lucide-react';

export interface AppNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppNoticeModal: React.FC<AppNoticeModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 bg-slate-100 hover:bg-orange-100 text-slate-900 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-tr from-orange-500 to-orange-600 flex items-center justify-center shadow-md">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-serif text-slate-900 text-center mb-2">App is under development</h3>
              <p className="text-sm text-slate-600 text-center">
                We are polishing the experience. Stay tuned for the official release.
              </p>
              <div className="mt-6 flex gap-3 justify-center">
                <button
                  onClick={onClose}
                  className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-black"
                >
                  Got it
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AppNoticeModal;
