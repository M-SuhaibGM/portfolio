import Link from "next/link";

const NavLink = ({ href, title, icon }) => {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-2 py-2 text-theme-subtext    hover:text-theme-text font-medium transition-colors"
    >
      <span className="text-sm">{title}</span>
    </Link>
  );
};

export default NavLink;
