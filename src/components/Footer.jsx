import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { FaWhatsapp, FaTiktok, FaGlobe } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const isRTL = i18n.language === "ar";
  const phoneNumber = "00966 53 908 4005";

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

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <footer className="bg-[#201e1e] text-[#b29352] py-6 px-6 lg:px-16 border-t border-[#e0d9c2]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
          {/* Logo and Description Section */}
          <div
            className={`flex flex-col w-full lg:w-auto ${
              isRTL ? "items-start text-right" : "items-start text-left"
            }`}
          >
            <a
              href="#"
              onClick={handleLogoClick}
              className="cursor-pointer w-full"
            >
              <img
                src="/logobgr.png"
                alt={t("footer.firmName")}
                className={`h-10 mb-2 object-contain hover:opacity-80 transition-opacity ${
                  isRTL ? "ml-auto" : "mr-auto"
                }`}
              />
            </a>
            <h2
              className={`text-sm font-bold mb-1 w-full ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("footer.firmName")}
            </h2>
            <p
              className={`text-xs leading-relaxed max-w-xs opacity-90 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("footer.description")}
            </p>

            {/* Quick Links */}
            <div className={`flex gap-3 mt-3 text-xs`}>
              <a
                href="#"
                onClick={(e) => handleSectionClick(e, "home")}
                className="hover:text-[#5b461a] transition-colors"
              >
                {t("nav.home")}
              </a>
              <span>•</span>
              <a
                href="#"
                onClick={(e) => handleSectionClick(e, "about")}
                className="hover:text-[#5b461a] transition-colors"
              >
                {t("nav.about")}
              </a>
              <span>•</span>
              <a
                href="#"
                onClick={(e) => handleSectionClick(e, "services")}
                className="hover:text-[#5b461a] transition-colors"
              >
                {t("nav.services")}
              </a>
              <span>•</span>
              <a
                href="#"
                onClick={(e) => handleSectionClick(e, "team")}
                className="hover:text-[#5b461a] transition-colors"
              >
                {t("nav.team")}
              </a>
              <span>•</span>
              <a
                href="#"
                onClick={(e) => handleSectionClick(e, "contact")}
                className="hover:text-[#5b461a] transition-colors"
              >
                {t("nav.contact")}
              </a>
            </div>
          </div>

          {/* Left Section - Social Icons */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold">{t("footer.followUs")}</h3>
            <div className="flex gap-3 text-lg">
              <a
                href="https://www.masouddlawfirm.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5b461a] transition-colors"
                aria-label="Website"
              >
                <FaGlobe />
              </a>
              <a
                href="#"
                className="hover:text-[#5b461a] transition-colors"
                aria-label="X (Twitter)"
              >
                <FaXTwitter />
              </a>
              <a
                href="mailto:support@masouddlawfirm.com"
                className="hover:text-[#5b461a] transition-colors"
                aria-label="Email"
              >
                <IoIosMail />
              </a>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-1.5 text-xs mt-2">
              <div className="flex items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5" />
                <a
                  href="https://maps.app.goo.gl/64LPRfgiMTKWRCvi8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {t("footer.location")}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <EnvelopeIcon className="h-3.5 w-3.5" />
                <a
                  href="mailto:support@masouddlawfirm.com"
                  className="hover:underline"
                >
                  support@masouddlawfirm.com
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <FaWhatsapp className="h-3.5 w-3.5" />
                <a
                  href="https://wa.me/966539084005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  dir="ltr"
                >
                  {phoneNumber}
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                <PhoneIcon className="h-3.5 w-3.5" />
                <a
                  href="tel:00966539084005"
                  className="hover:underline"
                  dir="ltr"
                >
                  {phoneNumber}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center text-[10px] mt-6 pt-4 border-t border-[#e0d9c2] opacity-80">
          <p>
            © {new Date().getFullYear()} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
