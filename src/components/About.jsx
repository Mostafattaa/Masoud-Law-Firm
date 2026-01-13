import { useTranslation } from "react-i18next";
import { Carousel, Typography } from "@material-tailwind/react";

const About = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Block - First in JSX: Left in LTR, Right in RTL */}
          <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <div dir="ltr" className="h-full w-full">
              <Carousel
                className="h-full w-full"
                autoplay={true}
                loop={true}
                autoplayDelay={5000}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                prevArrow={() => null}
                nextArrow={() => null}
                navigation={() => null}
              >
                <img
                  src="/about.webp"
                  alt="About 1"
                  width="800"
                  height="600"
                  className="h-full w-full object-cover"
                />

                <img
                  src="/About4.webp"
                  alt="About 4"
                  width="800"
                  height="600"
                  className="h-full w-full object-cover"
                />
                <img
                  src="/About6.webp"
                  alt="About 6"
                  width="800"
                  height="600"
                  className="h-full w-full object-cover"
                />
                
                <img
                  src="/About2.webp"
                  alt="About 2"
                  width="800"
                  height="600"
                  className="h-full w-full object-cover"
                />
                <img
                  src="/About3.webp"
                  alt="About 3"
                  width="800"
                  height="600"
                  className="h-full w-full object-cover"
                />
                
               
                
              </Carousel>
            </div>
          </div>

          {/* Text Block - Second in JSX: Right in LTR, Left in RTL */}
          <div className={`space-y-6 ${isRtl ? "text-right" : "text-left"}`}>
            <div className="inline-block p-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm">
              {t("home.aboutTitle")}
            </div>
            <Typography
              variant="h2"
              className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
            >
              {t("footer.firmName")}
            </Typography>
            <Typography className="text-lg text-gray-600 leading-relaxed  border-l-4 border-primary pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-4">
              {t("home.aboutMission")}
            </Typography>
            <Typography className="text-gray-600 italic">
              {t("footer.description")}
            </Typography>
            {/* <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <Typography className="font-bold text-primary text-xl">
                  - +
                </Typography>
                <Typography className="text-sm text-gray-500">
                  {t("home.expYearsLabel")}
                </Typography>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <Typography className="font-bold text-primary text-xl">
                  - +
                </Typography>
                <Typography className="text-sm text-gray-500">
                  {t("home.successCasesLabel")}
                </Typography>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
