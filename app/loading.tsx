"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gray-900 flex flex-col items-center justify-center"
    >
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-700 border-t-pink-500 rounded-full animate-spin"></div>
        <p className="text-white text-lg mt-6 animate-pulse">✨ Memuat...</p>
      </div>
    </motion.div>
  );
}