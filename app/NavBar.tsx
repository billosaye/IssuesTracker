import Link from "next/link";
import { AiFillAlert } from "react-icons/ai";

const NavBar = () => {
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
            className="text-sky-200 hover:text-sky-500 transition-colors"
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
