"use client";

import { cn } from "@/lib/utils";
import React, { useEffect } from "react";
import { motion, useAnimate } from "motion/react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
  status?: "idle" | "loading" | "success" | "error";
}

export const Button = ({
  className,
  children,
  status = "idle",
  ...props
}: ButtonProps) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const runAnimation = async () => {
      if (status === "loading") {
        await animate(
          ".loader",
          { width: 20, scale: 1, display: "block" },
          { duration: 0.2 }
        );
      } else if (status === "success") {
        await animate(
          ".loader",
          { width: 0, scale: 0, display: "none" },
          { duration: 0.2 }
        );
        await animate(
          ".check",
          { width: 20, scale: 1, display: "block" },
          { duration: 0.2 }
        );
        await animate(
          ".check",
          { width: 0, scale: 0, display: "none" },
          { delay: 2, duration: 0.2 }
        );
      } else if (status === "error") {
        await animate(
          ".loader",
          { width: 0, scale: 0, display: "none" },
          { duration: 0.2 }
        );
        await animate(
          scope.current,
          { x: [-5, 5, -5, 5, 0] },
          { duration: 0.3 }
        ); // pequeño shake
      } else {
        await animate(".loader", { width: 0, scale: 0, display: "none" });
        await animate(".check", { width: 0, scale: 0, display: "none" });
      }
    };

    runAnimation();
  }, [status, animate, scope]);

  return (
    <motion.button
      ref={scope}
      className={cn(
        "flex min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-full bg-green-500 px-4 py-2 font-medium text-white ring-offset-2 transition duration-200 hover:ring-2 hover:ring-green-500 dark:ring-offset-black",
        className
      )}
      {...props}
    >
      <motion.div layout className="flex items-center gap-2">
        <Loader />
        <CheckIcon />
        <motion.span layout>{children}</motion.span>
      </motion.div>
    </motion.button>
  );
};

const Loader = () => (
  <motion.svg
    animate={{ rotate: [0, 360] }}
    transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
    initial={{ scale: 0, width: 0, display: "none" }}
    style={{ scale: 0.5, display: "none" }}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="loader text-white"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 3a9 9 0 1 0 9 9" />
  </motion.svg>
);

const CheckIcon = () => (
  <motion.svg
    initial={{ scale: 0, width: 0, display: "none" }}
    style={{ scale: 0.5, display: "none" }}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="check text-white"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12l2 2l4 -4" />
  </motion.svg>
);
