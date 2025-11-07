"use client";

import SearchInput from "./search";
import FoundlyLink from "./foundly-link";
import ToggleSession from "./auth/toggle-session";
import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Session = typeof auth.$Infer.Session;

export default function Header({ session }: { session: Session | null }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      setScrolled(y > 30); // smaller threshold = faster trigger
    });
    return () => unsubscribe();
  }, [scrollY]);

  if (pathname === "/publish") return null;

  return (
    <motion.header
      initial={false}
      animate={{
        opacity: 1,
        boxShadow: scrolled
          ? "0 2px 8px rgba(0,0,0,0.08)"
          : "0 0 0 rgba(0,0,0,0)",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-5xl mx-auto p-3 transition-all duration-300">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-10">
            <FoundlyLink />
            <Link href={"/explore"} className="text-xs hover:link mt-0.5">
              Explore
            </Link>
          </div>
          <SearchInput />
          <ToggleSession session={session!} />
        </nav>
      </div>

      {/* Animated bottom border */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: scrolled ? 1 : 0,
          opacity: scrolled ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute bottom-0 left-0 origin-left h-px bg-neutral-300 dark:bg-neutral-700 w-full z-30"
      />
    </motion.header>
  );
}
