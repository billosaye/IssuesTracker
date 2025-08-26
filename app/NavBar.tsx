"use client"; //the useapthname is dependent on client side rendering therefore we need to add this directive

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillAlert } from "react-icons/ai";

const NavBar = () => {
  const currentPath = usePathname();

  const links = [
    { name: "DashBoard", path: "/dashbord" },
    { name: "Issues", path: "/issues" },
  ];
  return (
    <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center ">
      <Link href="/">
        <AiFillAlert />
      </Link>
      <ul className="flex space-x-6">
        {links.map((link) => (
          <Link
            key={link.path}
            className={`${
              link.path === currentPath ? "text-sky-200" : "text-zinc-300"
            } hover:text-sky-400 transition-colors`}
            href={link.path}
          >
            {link.name}
          </Link>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
