import { FaInstagram, FaGlobe, FaMapMarkerAlt, FaPhone, FaWhatsapp } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

const Qr = () => {
  const { t } = useTranslation();

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-6 animate-fadeIn relative"
      style={{
        backgroundImage: 'url(/hero1.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <SEO
        description="تابع مكتب مسعود للمحاماة على وسائل التواصل الاجتماعي للحصول على آخر الأخبار القانونية والاستشارات والتحديثات القانونية. تواصل معنا عبر فيسبوك، إنستغرام، تويتر، تيك توك أو البريد الإلكتروني للحصول على استشارة قانونية فورية"
        descriptionEn="Follow Masoud Law Firm on social media for the latest legal news, consultations, and updates. Contact us via Facebook, Instagram, Twitter, TikTok, or email for immediate legal consultation"
        keywords="تواصل معنا, مكتب مسعود للمحاماة تواصل, حسابات التواصل الاجتماعي محامي, محامي السعودية تواصل, استشارات قانونية أونلاين, استشارة قانونية فورية, فيسبوك محامي, إنستغرام محامي, تويتر محامي, تيك توك محامي, بريد إلكتروني محامي, رقم محامي السعودية"
        keywordsEn="contact us, Masoudd Law Firm contact, lawyer social media accounts, Saudi Arabia lawyer contact, online legal consultation, instant legal advice, lawyer Facebook, lawyer Instagram, lawyer Twitter, lawyer TikTok, lawyer email, Saudi Arabia lawyer phone number"
        canonicalUrl="/qr"
      />

      {/* Main Container - Two Cards Side by Side */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col md:flex-row gap-6 animate-fadeIn">
        
        {/* Left Card - Social Links */}
        <div className="flex-1 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 flex flex-col items-center shadow-2xl">
          {/* Logo */}
          <div className="w-28 h-28 mb-6 rounded-sm overflow-hidden shadow-lg animate-float">
            <img
              src="/logobgr.png"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Heading */}
          <div className="flex flex-col items-center text-center mb-6">
            <h1 className="text-2xl font-bold text-white mb-2 tracking-wide">
              {t("qr.title")}
            </h1>
            <p className="text-white/90 text-sm">
              {t("qr.subtitle")}
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-3xl mb-6">
            <a
              href="https://maps.app.goo.gl/64LPRfgiMTKWRCvi8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b29352] hover:text-white transition-colors duration-300 hover:scale-110 transform"
              aria-label="Location"
            >
              <FaMapMarkerAlt />
            </a>

            <a
              href="https://www.masouddlawfirm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b29352] hover:text-white transition-colors duration-300 hover:scale-110 transform"
              aria-label="Website"
            >
              <FaGlobe />
            </a>

           

            <a 
              href="mailto:support@masouddlawfirm.com" 
              className="text-[#b29352] hover:text-white transition-colors duration-300 hover:scale-110 transform"
              aria-label="Email"
            >
              <IoIosMail />
            </a>
            <a 
              href="#" 
              className="text-[#b29352] hover:text-white transition-colors duration-300 hover:scale-110 transform"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a 
              href="https://wa.me/966547714297" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b29352] hover:text-white transition-colors duration-300 hover:scale-110 transform"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

           
          </div>

          {/* Footer Text */}
          <div className="text-center">
            <p className="text-sm text-[#b29352]/90 font-medium">
              مكتب مسعود فارس الدوسري للمحاماة
            </p>
            <p className="text-xs text-[#b29352]/70 mt-1">
              Masoud Faris Al-Dossary Law Firm
            </p>
          </div>
        </div>

        {/* Right Card - QR Code */}
        <div className="w-full md:w-80 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 flex flex-col items-center justify-center shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-4 text-center">
            Share Our QR Code
          </h2>
          <p className="text-white/80 text-sm mb-6 text-center">
            Scan to visit our website
          </p>
          
          {/* QR Code */}
          <div className="w-56 h-56 bg-white rounded-2xl p-1 shadow-xl">
            <img
              src="/Qr.png"
              alt="QR Code"
              className="w-full h-full object-contain"
            />
          </div>

          <p className="text-white/70 text-xs mt-4 text-center">
            www.masouddlawfirm.com
          </p>
        </div>

      </div>
    </div>
  );
};

export default Qr;
