import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Navbar, Collapse, IconButton } from "@material-tailwind/react";

import { Bars3Icon, XMarkIcon, QrCodeIcon } from "@heroicons/react/24/outline";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [openNav, setOpenNav] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  // Smooth scroll
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Detect active section while scrolling
  useEffect(() => {
    const sections = ["home", "about", "services", "contact"];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;

          if (scrollPos >= top && scrollPos < top + height) {
            setActiveLink(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navList = (
    <ul className="flex flex-col lg:flex-row items-center gap-8 text-lg font-medium">
      {[
        { id: "home", label: t("nav.home"), path: "/" },
        { id: "about", label: t("nav.about"), path: "/about" },
        { id: "services", label: t("nav.services"), path: "/services" },
        { id: "team", label: t("nav.team"), path: "/team" },
        { id: "contact", label: t("nav.contact"), path: "/contact" },
      ].map((item) => (
        <li key={item.id}>
          <Link
            to={item.path}
            onClick={() => setOpenNav(false)}
            className={`transition-all duration-300 ${
              activeLink === item.id
                ? "text-[#5b461a] font-bold"
                : "text-[#b29352]"
            } hover:text-[#5b461a]`}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <Navbar className="sticky top-0 min-w-full z-[60] bg-[#f9f7ed] shadow-md lg:px-12">
      <div className="flex items-center justify-between w-full">
        {/* --- Right Side Logo --- */}
        <a href="#" onClick={handleLogoClick} className="w-32 cursor-pointer">
          <img src="/logobgr.png" alt="logo" className="h-12 object-contain" />
        </a>

        {/* --- Centered Nav --- */}
        <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
          {navList}
        </div>

        {/* --- QR Code & Language Switcher --- */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            to="/qr"
            className="text-[#b29352] hover:text-[#5b461a] transition-colors"
          >
            <QrCodeIcon className="h-6 w-6" />
          </Link>
        </div>

        {/* --- Mobile Toggle Button --- */}
        <IconButton
          variant="text"
          className="lg:hidden"
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </IconButton>
      </div>

      {/* --- Mobile Menu Collapse --- */}
      <Collapse open={openNav}>
        <div className="flex flex-col items-center gap-4 py-4 pb-6 relative z-[70] overflow-visible">
          {navList}
          <div className="flex items-center gap-3 mt-2">
            <Link
              to="/qr"
              className="text-[#b29352] hover:text-[#5b461a] transition-colors"
              onClick={() => setOpenNav(false)}
            >
              <QrCodeIcon className="h-6 w-6" />
            </Link>
            <LanguageSwitcher
              onLanguageChange={() => setOpenNav(false)}
              isMobile={true}
            />
          </div>
        </div>
      </Collapse>
    </Navbar>
  );
};

export default Header;
