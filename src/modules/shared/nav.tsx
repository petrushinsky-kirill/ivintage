import { NavLink } from "react-router";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Phones", path: "/phones" },
  { label: "Tablets", path: "/tablets" },
  { label: "Accessories", path: "/accessories" },
] as const;

export const Navbar = () => {
  return (
    <nav className="tablet:flex tablet:self-stretch">
      <ul className="flex flex-col gap-3 tablet:flex-row tablet:gap-6 desktop:gap-12 items-center tablet:items-stretch">
        {NAV_LINKS.map((link) => (
          <li
            key={link.path}
            className="flex items-center justify-center px-2 tablet:px-4 desktop:px-6 tablet:items-stretch"
          >
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `relative pt-2 pb-1.5 font-semibold tablet:flex tablet:items-center tablet:py-0 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:content-[''] after:bg-foreground after:origin-center after:transition-transform after:duration-200 after:ease-out ${
                  isActive ? "text-foreground after:scale-x-100" : "text-secondary after:scale-x-0"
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
