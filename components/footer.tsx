"use client";
import { usePathname } from "next/navigation";
export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/publish") return null;
  return <div>Footer</div>;
}
