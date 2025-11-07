"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { UseLoginDialog } from "../auth/use-login-dialog";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface StarButtonProps {
  startupId: string;
  initialCount: number;
  initialStarred: boolean;
}

export default function StarButton({
  startupId,
  initialCount,
  initialStarred,
}: StarButtonProps) {
  const { data: session } = useSession();
  const { openDialog } = UseLoginDialog();
  const router = useRouter();
  const [count, setCount] = useState(initialCount);
  const [starred, setStarred] = useState(initialStarred);
  const [loading, setLoading] = useState(false);
  const handleStar = async () => {
    if (!session) {
      openDialog();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/startup/${startupId}/star`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) return;

      const data = await res.json();
      setStarred(data.starred);
      setCount(data.totalStars);
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleStar}
      disabled={loading}
      className="cursor-pointer flex items-center gap-1.5 select-none"
    >
      <motion.div
        key={starred ? "filled" : "empty"}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        {starred ? (
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4 text-yellow-400"
            initial={{ scale: 0.8, rotate: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <path
              fillRule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clipRule="evenodd"
            />
          </motion.svg>
        ) : (
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
            />
          </motion.svg>
        )}
      </motion.div>

      <div className="relative flex mt-0.5 justify-center items-center w-1.5 h-1.5">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={count}
            initial={{ y: starred ? 8 : -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: starred ? -8 : 8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute text-xs leading-none"
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </div>
    </button>
  );
}
