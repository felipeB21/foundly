"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface NotFoundProps {
  title?: string;
  message?: string;
}

export default function NotFoundComponent({
  title = "Page not found",
  message = "Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.",
}: NotFoundProps) {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-7xl font-bold text-primary mb-4"
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-2xl font-semibold text-neutral-800 dark:text-neutral-200"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-3 text-neutral-500 max-w-md"
      >
        {message}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Link
          href="/"
          className="btn btn-primary mt-8 px-6 py-2 rounded-xl text-white"
        >
          Go back home
        </Link>
      </motion.div>
    </div>
  );
}
