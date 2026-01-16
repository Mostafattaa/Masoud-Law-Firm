import { useTranslation } from "react-i18next";
import {
  BuildingLibraryIcon,
  ChatBubbleBottomCenterTextIcon,
  BuildingOffice2Icon,
  HomeModernIcon,
  BanknotesIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ClipboardDocumentCheckIcon,
  CheckBadgeIcon,
  ScaleIcon,
  ChatBubbleLeftRightIcon,
  BuildingOfficeIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

import { useState } from "react";

const Services = () => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);
  const servicesList = t("home.servicesList", { returnObjects: true }) || [];

  const icons = [
    BuildingLibraryIcon,
    ChatBubbleBottomCenterTextIcon,
    BuildingOffice2Icon,
    HomeModernIcon,
    BanknotesIcon,
    BriefcaseIcon,
    DocumentTextIcon,
    UserGroupIcon,
    ClipboardDocumentCheckIcon,
    CheckBadgeIcon,
    ScaleIcon,
    ChatBubbleLeftRightIcon,
    BuildingOfficeIcon,
    ShieldCheckIcon,
  ];

  const initialServicesCount = 4;
  const firstFour = servicesList.slice(0, initialServicesCount);
  const remainingServices = servicesList.slice(initialServicesCount);

  return (
    <section id="services" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Main Grid: Description + First Row of Cards */}
        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
          {/* Header/Description Column - Always stays in column 1 */}
          <div className="lg:w-1/3 flex flex-col items-start lg:sticky lg:top-32 h-fit">
            <div className="inline-block p-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              {t("home.servicesTitle")}
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
              {t("home.servicesDesc")}
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg mb-6 border-l-4 border-primary pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-4">
              {t("home.servicesLongDesc")}
            </p>

            {/* Formal Services Note */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-primary/40" />
              <span className="text-[0.75rem] font-bold text-primary uppercase tracking-[0.25em]">
                {t("home.moreThan10Note")}
              </span>
            </div>

            {/* View All Toggle */}
            <div className="flex transition-all">
              <button
                onClick={() => {
                  setIsExpanded(!isExpanded);
                  if (isExpanded) {
                    document
                      .getElementById("services")
                      .scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`group flex items-center gap-4 py-2 font-bold tracking-widest uppercase text-sm text-primary-dark hover:text-[#1e180a] transition-all duration-300`}
              >
                <div className="w-10 h-10 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <svg
                    className={`w-4 h-4 transition-transform duration-500 ${isExpanded ? "rotate-180" : "group-hover:translate-y-1"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                <span>
                  {isExpanded ? t("home.showLess") : t("home.viewAllServices")}
                </span>
              </button>
            </div>
          </div>

          {/* Top Cards (First 4) */}
          <div className="lg:w-2/3">
            <div className="flex flex-wrap gap-6">
              {firstFour.map((service, index) => {
                const Icon = icons[index] || BuildingLibraryIcon;
                return (
                  <div
                    key={index}
                    className="group relative bg-gray-100/45 p-6 shadow-md rounded-2xl border border-gray-100/80 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:border-primary/20 transition-all duration-500 flex flex-col items-start min-h-[12rem] w-full md:w-[calc(50%-0.75rem)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#201e1e] text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white shadow-lg shadow-gray-200/50 transition-all duration-500">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors mb-3">
                      {service}
                    </h3>
                    <div className="w-8 h-[2px] bg-primary/20 group-hover:w-full group-hover:bg-primary transition-all duration-700 rounded-full mt-auto" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Expanded Services Row (Full Width Below) */}
        {isExpanded && (
          <div className="mt-12 transition-all duration-700 animate-fadeIn">
            <div className="flex flex-wrap gap-6 ">
              {remainingServices.map((service, index) => {
                const globalIndex = index + initialServicesCount;
                const Icon = icons[globalIndex] || BuildingLibraryIcon;
                return (
                  <div
                    key={globalIndex}
                    className="group relative bg-gray-100/45 p-6 shadow-md rounded-2xl border border-gray-100/80 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:border-primary/20 transition-all duration-500 flex flex-col items-start min-h-[12rem] w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#201e1e] text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white shadow-lg shadow-gray-200/50 transition-all duration-500">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors mb-3">
                      {service}
                    </h3>
                    <div className="w-8 h-[2px] bg-primary/20 group-hover:w-full group-hover:bg-primary transition-all duration-700 rounded-full mt-auto" />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
