import { Link } from "react-router";
import { Logo } from "./logo";
import { Navbar } from "./nav";
import { FavouritesIcon } from "./icons/favourites";
import { CartIcon } from "./icons/cart";
import { ThemeSwitch } from "./theme-switch";

export const Header = () => {
  return (
    <header className="flex items-center justify-between h-12 tablet:h-16 border border-b border-surface-2">
      <span className="flex items-center gap-4 tablet:gap-6 self-stretch">
        <Link to={"/"} className="px-2 tablet:px-4 desktop:px-6">
          <Logo className="h-6 w-20" />
        </Link>
        <Navbar />
      </span>
      <span className="flex">
        <ThemeSwitch />
        <Link
          to={"/favourites"}
          className="flex items-center justify-center h-12 w-12 tablet:h-16 tablet:w-16 border border-surface-2"
        >
          <FavouritesIcon className="h-4 w-4 text-foreground" />
        </Link>
        <Link
          to={"/cart"}
          className="flex items-center justify-center h-12 w-12 tablet:h-16 tablet:w-16"
        >
          <CartIcon className="h-4 w-4 text-foreground" />
        </Link>
      </span>
    </header>
  );
};
