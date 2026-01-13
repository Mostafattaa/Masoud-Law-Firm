import { useTranslation } from "react-i18next";
import {
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
  LockClosedIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";


import { FaHandshake } from "react-icons/fa";

const WhyUs = () => {
  const { t } = useTranslation();
  const items = t("whyus.items", { returnObjects: true }) || [];

  const icons = [
    ShieldCheckIcon, // Trust
    ChatBubbleLeftRightIcon, // Consultation
    LockClosedIcon, // Privacy
    FaHandshake, // Partnership
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#b29352]/5 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-[#b29352]">
            {t("whyus.title")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t("whyus.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => {
            const Icon = icons[index] || ShieldCheckIcon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-[#f9f7ed] hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#b29352]/20 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center mb-6 text-[#b29352] shadow-sm group-hover:scale-110 transition-transform duration-300 border border-[#b29352]/10">
                  <Icon className="w-10 h-10" />
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#b29352] transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
