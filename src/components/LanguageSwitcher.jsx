import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { GlobeAltIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

const LanguageSwitcher = ({ onLanguageChange, isMobile = false }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
    if (onLanguageChange) {
      onLanguageChange();
    }
  };

  const currentLang = i18n.language === "ar" ? "AR" : "EN";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-transparent border border-[#b29352] text-[#b29352] px-3 py-1.5 rounded text-sm cursor-pointer hover:bg-[#b29352] hover:text-white transition-colors"
      >
        <GlobeAltIcon className="h-4 w-4" />
        <span className="font-semibold">{currentLang}</span>
        <ChevronDownIcon className="h-3 w-3" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop to close dropdown */}
          <div
            className="fixed inset-0 z-[90]"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Menu */}
          <div
            className={`${isMobile ? "fixed" : "absolute"} top-full mt-2 ${
              isMobile ? "left-1/2 -translate-x-1/2" : "right-0"
            } bg-white border border-[#b29352] rounded shadow-lg z-[200] min-w-[120px]`}
          >
            <button
              onClick={() => changeLanguage("ar")}
              className={`w-full text-right px-4 py-2 text-sm hover:bg-[#f9f7ed] transition-colors ${
                i18n.language === "ar"
                  ? "bg-[#f9f7ed] font-bold text-[#5b461a]"
                  : "text-[#b29352]"
              }`}
            >
              العربية
            </button>
            <button
              onClick={() => changeLanguage("en")}
              className={`w-full text-right px-4 py-2 text-sm hover:bg-[#f9f7ed] transition-colors ${
                i18n.language === "en"
                  ? "bg-[#f9f7ed] font-bold text-[#5b461a]"
                  : "text-[#b29352]"
              }`}
            >
              English
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSwitcher;
