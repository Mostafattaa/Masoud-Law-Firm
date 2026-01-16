import { useTranslation } from "react-i18next";
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { FaWhatsapp, FaTiktok, FaGlobe } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  //#201e1e

  return (
    <section id="contact" className="py-20 bg-[#201e1e]">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-8 text-[#b29352]">
          {t("home.contactTitle")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[500px] rounded-3xl overflow-hidden shadow-xl">
          {/* Left Block: Contact Details (Gold Background) */}
          <div className="bg-[#f9f7ed] text-[#7b632f] p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-8 text-[#7b632f]">
                {isRTL ? "معلومات التواصل" : "Contact Information"}
              </h3>

              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <MapPinIcon className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1 opacity-90">
                      {isRTL ? "العنوان" : "Address"}
                    </h4>
                    <a
                      href="https://maps.app.goo.gl/64LPRfgiMTKWRCvi8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b461a] transition-colors leading-relaxed block max-w-xs hover:underline text-sm"
                    >
                      {t("footer.location")}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <EnvelopeIcon className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1 opacity-90">
                      {isRTL ? "البريد الإلكتروني" : "Email"}
                    </h4>
                    <a
                      href="mailto:support@masouddlawfirm.com"
                      className="hover:text-[#5b461a] transition-colors text-sm"
                    >
                      support@masouddlawfirm.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <FaWhatsapp className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1 opacity-90">
                      {isRTL ? "واتساب - الهاتف" : "WhatsApp - Phone"}
                    </h4>
                    <a
                      href="https://wa.me/966539084005"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="hover:text-[#5b461a] transition-colors text-sm block text-left"
                    >
                      +966 53 908 4005
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-10 pt-8 border-t border-white/20">
              <h4 className="font-semibold mb-4 opacity-90">
                {t("footer.followUs")}
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://www.masouddlawfirm.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-[#b29352] transition-all"
                >
                  <FaGlobe className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-[#b29352] transition-all"
                  aria-label="X (Twitter)"
                >
                  <FaXTwitter className="w-5 h-5" />
                </a>
                <a
                  href="mailto:support@masouddlawfirm.com"
                  className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-[#b29352] transition-all"
                >
                  <IoIosMail className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-[#b29352] transition-all"
                >
                  <FaTiktok className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Map Iframe */}
          <div className="bg-gray-200 h-full min-h-[400px] relative">
            <iframe
              title="Masoud Law Firm Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.87222180865!2d49.5644065!3d25.3755986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e3797927310a56b%3A0x7a995884f463dd36!2z2YXZg9iq2Kgg2KfZhNmF2K3Yp9mF2Yog2YjYp9mE2YXZiNir2YIg2YXYs9i52YjYryDZgdin2LHYsyDYp9mE2K_ZiNiz2LHZig!5e0!3m2!1sen!2seg!4v1764953099869!5m2!1sen!2seg"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
