import { NavLink } from "react-router";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Phones", path: "/phones" },
  { label: "Tablets", path: "/tablets" },
  { label: "Accessories", path: "/accessories" },
] as const;

export const Navbar = () => {
  return (
    <nav>
      <ul className="flex flex-col gap-3 tablet:flex-row tablet:gap-6 desktop:gap-12 items-center">
        {NAV_LINKS.map((link) => (
          <li
            key={link.path}
            className="flex items-center justify-center px-2 tablet:px-4 desktop:px-6"
          >
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `border-b-2 pt-2 pb-1.5 font-semibold tablet:pt-4 tablet:pb-3.5 desktop:pt-6 desktop:pb-5.5 ${
                  isActive
                    ? "border-foreground text-foreground"
                    : "border-transparent text-secondary"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
