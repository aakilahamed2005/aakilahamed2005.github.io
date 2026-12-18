"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavbarProps = {
    logoName : string;
};

const buttonClass = `
  px-4 py-2 md:px-5 md:py-2
  font-inter md:text-xl
  bg-black text-white
  rounded-4xl
  hover:bg-gray-900
  transition-all duration-200
`;

export default function Navbar({ logoName }: NavbarProps) {
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-between p-4">
      <div className="text-lg md:text-2xl font-inter">
        <span className="text-red-500">{">."}</span>
        {logoName}
      </div>

      {pathname === "/" && (
        <Link href="/blog" className={buttonClass}>
          {"/: "}Blog
        </Link>
      )}

      {pathname === "/blog" && (
        <Link href="/" className={buttonClass}>
          {"/: "}Me
        </Link>
      )}
    </div>
  );
}