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
} from "@heroicons/react/24/outline";

const Services = () => {
  const { t } = useTranslation();
  const servicesList = t("home.servicesList", { returnObjects: true }) || [];

  const icons = [
    BuildingLibraryIcon, // Representation
    ChatBubbleBottomCenterTextIcon, // Consultations
    BuildingOffice2Icon, // Companies
    HomeModernIcon, // Real Estate
    BanknotesIcon, // Financial
    BriefcaseIcon, // Business Support
    DocumentTextIcon, // Contracts
    UserGroupIcon, // Inheritance
    ClipboardDocumentCheckIcon, // Execution
    CheckBadgeIcon, // Notary
    ScaleIcon, // Arbitration
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-4xl font-bold text-center mb-4 text-[#b29352]">
            {t("home.servicesTitle")}
          </span>
          <h2 className="text-center text-gray-600 my-4 max-w-2xl mx-auto text-lg">
            {t("home.servicesDesc")}
          </h2>
          <div className="w-20 h-1.5 bg-[#b29352] mx-auto rounded-full opacity-80" />
        </div>

        <div className="flex flex-wrap justify-center  gap-6">
          {servicesList.map((service, index) => {
            const Icon = icons[index] || BuildingLibraryIcon;
            return (
              <div
                key={index}
                className="group p-8 rounded-[2rem] bg-gray-50 border border-gray-200 hover:bg-white hover:border-[#b29352]/20 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center cursor-default w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] xl:w-[calc(25%-1.5rem)]"
              >
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-50 shadow-sm flex items-center justify-center text-[#b29352] group-hover:scale-110 group-hover:bg-[#b29352] group-hover:text-white transition-all duration-300 mb-6">
                  <Icon className="w-8 h-8 stroke-1" />
                </div>

                <h3 className="text-base font-bold text-gray-900 leading-relaxed group-hover:text-[#b29352] transition-colors">
                  {service}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
