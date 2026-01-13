import { useTranslation } from "react-i18next";
import { Typography } from "@material-tailwind/react";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative h-[90vh] w-full overflow-hidden">
      {/* Background Image Optimized for LCP */}
      <img
        src="/hero1.webp"
        alt="Masoud Law Firm - Expert Legal Services in Saudi Arabia | مكتب مسعود فارس الدوسري للمحاماة"
        fetchpriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 grid h-full w-full items-center bg-black/65 z-10">
        <div className="w-full text-center px-4">
          {/* Office Name in Gold with 3D Shiny Effect */}
          <Typography
            variant="h2"
            className="mb-4 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.2] p-4 text-primary"
            
          >
            {t("home.heroOfficeName")}
          </Typography>
          
          {/* Existing Text - Made Smaller */}
          <Typography
            variant="h3"
            color="white"
            className="text-xl md:text-2xl lg:text-3xl font-semibold leading-[1.2]"
          >
            {t("home.heroText")
              .split(t("home.heroHighlight"))
              .map((part, index, array) => (
                <span key={index}>
                  {part}
                  {index < array.length - 1 && (
                    <span className="text-primary">
                      {t("home.heroHighlight")}
                    </span>
                  )}
                </span>
              ))}
          </Typography>
        </div>
      </div>
    </section>
  );
};

export default Hero;
