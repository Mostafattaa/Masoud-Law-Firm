import React, { useState } from "react";
import { Carousel, IconButton } from "@material-tailwind/react";
import { useTranslation } from "react-i18next";
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  UserGroupIcon,
  EnvelopeIcon,
  PhoneIcon,
  StarIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

const Team = () => {
  const { t, i18n } = useTranslation();
  const [activeMemberIndex, setActiveMemberIndex] = useState(0);

  const members = t("team.members", { returnObjects: true }) || [];
  const isRTL = i18n.language === "ar";
  const currentMember = members[activeMemberIndex] || {};

  // Use images from member data, fallback to placeholder
  const memberImages = members.map(member => member.image );

  // Preload all images for better performance
  React.useEffect(() => {
    memberImages.forEach((imageSrc) => {
      const img = new Image();
      img.src = imageSrc;
    });
  }, [memberImages]);

  // Reset to first member when language changes
  React.useEffect(() => {
    setActiveMemberIndex(0);
  }, [i18n.language]);

  if (!members.length) return null;

  // Helper to split contact info
  const parseContactInfo = (contactString) => {
    if (!contactString) return [];
    // Split by " - " or just "-" if people used that. The example used " - ".
    // Let's safe-split by regex taking optional spaces around hyphen.
    const parts = contactString.split(/\s+-\s+/);

    return parts.map((part) => {
      let type = "email";
      const isEmail = part.includes("@");
      const isPhone = /[\d٠-٩]{7,}/.test(part) && !isEmail; // Simple heuristic: has 7+ digits and no @

      if (isPhone) type = "phone";

      return { value: part, type };
    });
  };

  const contactItems = parseContactInfo(currentMember.contact);

  return (
    <section id="team" className="py-12 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-4 text-[#b29352]">
          {t("team.title")}
        </h2>
        <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto text-base leading-relaxed">
          {t("team.subtitle")}
        </p>

        {/* Main Card Container */}
        <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-xl overflow-hidden min-h-[550px]">
          {/* Carousel Section - Width ~33% */}
          <div className="w-full md:w-1/3 relative bg-gray-100 flex-shrink-0">
            <div dir="ltr" className="h-full w-full">
              <Carousel
                className="h-full w-full"
                autoplay={false}
                loop={true}
                key={i18n.language}
                prevArrow={({ handlePrev }) => (
                <IconButton
                  variant="text"
                  color="white"
                  size="lg"
                  onClick={() => {
                    handlePrev();
                    setActiveMemberIndex((prev) =>
                      prev === 0 ? members.length - 1 : prev - 1
                    );
                  }}
                  className="!absolute top-2/4 left-4 -translate-y-2/4 bg-black/30 hover:bg-black/50 z-10 rounded-full"
                >
                  <ChevronLeftIcon strokeWidth={2} className="w-6 h-6" />
                </IconButton>
              )}
              nextArrow={({ handleNext }) => (
                <IconButton
                  variant="text"
                  color="white"
                  size="lg"
                  onClick={() => {
                    handleNext();
                    setActiveMemberIndex((prev) =>
                      prev === members.length - 1 ? 0 : prev + 1
                    );
                  }}
                  className="!absolute top-2/4 right-4 -translate-y-2/4 bg-black/30 hover:bg-black/50 z-10 rounded-full"
                >
                  <ChevronRightIcon strokeWidth={2} className="w-6 h-6" />
                </IconButton>
              )}
              navigation={({ setActiveIndex, activeIndex, length }) => (
                <div className="absolute bottom-4 left-2/4 z-10 flex -translate-x-2/4 gap-2">
                  {new Array(length).fill("").map((_, i) => (
                    <span
                      key={i}
                      className={`block h-1 cursor-pointer rounded-2xl transition-all content-[''] ${
                        activeIndex === i ? "w-8 bg-white" : "w-4 bg-white/50"
                      }`}
                      onClick={() => {
                        setActiveIndex(i);
                        setActiveMemberIndex(i);
                      }}
                    />
                  ))}
                </div>
              )}
            >
              {memberImages.map((img, i) => {
                const useAboutImage = img === "/KSAW.webp";
                const displayImage = useAboutImage ? "/about.webp" : img;
                
                return (
                <div key={i} className="h-full w-full relative">
                  <img
                    src={displayImage}
                    alt={members[i]?.name}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                  {/* Black overlay with name for women staff */}
                  {useAboutImage && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <h3 className="text-[#fcd37b] text-2xl md:text-3xl font-bold text-center px-4">
                        {members[i]?.name}
                      </h3>
                    </div>
                  )}
                  {/* Mobile Overlay Text - only for non-KSAW images */}
                  {!useAboutImage && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                      <div className="absolute bottom-12 left-4 right-4 text-white md:hidden">
                        <p className="font-bold text-lg">{members[i]?.name}</p>
                        <p className="text-sm opacity-90">{members[i]?.role}</p>
                      </div>
                    </>
                  )}
                </div>
                );
              })}
            </Carousel>
            </div>
          </div>

          {/* Details Section - Expanded Width to ~66% */}
          <div className="w-full md:w-2/3 p-8 md:p-10 flex flex-col justify-center bg-white relative">
            <div className="animate-fade-in space-y-6">
              {/* Header */}
              <div className="border-b border-gray-100 pb-4 mb-2">
                <h3 className="text-3xl font-bold text-blue-gray-900 mb-2">
                  {currentMember.name}
                </h3>
                <p className="text-xl text-[#b29352] font-medium flex items-center gap-2">
                  <BriefcaseIcon className="w-5 h-5" />
                  {currentMember.role}
                </p>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-1 gap-5">
                {/* Qualification */}
                {currentMember.education && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-[#f9f7ed] rounded-lg text-[#b29352] mt-1 flex-shrink-0">
                      <AcademicCapIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">
                        {isRTL ? "المؤهل العلمي" : "Education"}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {currentMember.education}
                      </p>
                    </div>
                  </div>
                )}

                {/* Memberships */}
                {currentMember.memberships && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-[#f9f7ed] rounded-lg text-[#b29352] mt-1 flex-shrink-0">
                      <UserGroupIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">
                        {isRTL ? "العضويات" : "Memberships"}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {currentMember.memberships}
                      </p>
                    </div>
                  </div>
                )}

                {/* Experience */}
                {currentMember.experience && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-[#f9f7ed] rounded-lg text-[#b29352] mt-1 flex-shrink-0">
                      <StarIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-1">
                        {isRTL ? "الخبرات" : "Experience"}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {currentMember.experience}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* New Skills UI - Grid with Checkmarks */}
              {currentMember.skills && currentMember.skills.length > 0 && (
                <div className="pt-2">
                  <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-3">
                    {isRTL ? "المهارات" : "Skills"}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                    {currentMember.skills.map((skill, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircleIcon className="w-5 h-5 text-[#b29352] flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Footer - Separated Items */}
              {contactItems.length > 0 && (
                <div className="pt-6 mt-2 border-t border-gray-100">
                  <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider mb-3">
                    {isRTL ? "معلومات التواصل" : "Contact Info"}
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    {contactItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-gray-600 bg-[#f9f7ed] px-4 py-2 rounded-lg transition-colors hover:bg-gray-100 w-full sm:w-auto"
                      >
                        {item.type === "phone" ? (
                          <PhoneIcon className="w-5 h-5 text-[#b29352] flex-shrink-0" />
                        ) : (
                          <EnvelopeIcon className="w-5 h-5 text-[#b29352] flex-shrink-0" />
                        )}

                        {item.type === "email" ? (
                          <a
                            href={`mailto:${item.value}`}
                            className="text-sm font-medium hover:text-[#b29352] transition-colors break-all"
                            dir="ltr"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <a
                            href={`tel:${item.value}`}
                            className="text-sm font-medium hover:text-[#b29352] transition-colors"
                            dir="ltr"
                          >
                            {item.value}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
