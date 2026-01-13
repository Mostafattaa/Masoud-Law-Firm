import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Team from "../components/Team";
import WhyUs from "../components/WhyUs";
import Contact from "../components/Contact";

const Home = () => {
  const location = useLocation();
  const path = location.pathname;

  // Scroll to section based on URL path
  useEffect(() => {
    const slug = path.split("/")[1];
    const sectionId = slug || "home";
    const element = document.getElementById(sectionId);

    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;

      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: "smooth",
      });
    } else if (path === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [path]);

  // Default SEO Data (Home)
  const defaultSEO = {
    description:
      "مكتب مسعود فارس الدوسري للمحاماة  التمثيل أمام المحاكم | الاستشارات الشرعية والقانونية | تأسيس الشركات وإعادة هيكلتها | القضايا العقارية والحقوقية والتجارية | منازعات الأوراق التجارية والمالية | إعداد وصياغة العقود | التحكيم | خدمات التوثيق",
    descriptionEn:
      "Masoud Law Firm Court Representation | Legal & Sharia Consultations | Company Formation & Restructuring | Real Estate, Civil & Commercial Cases | Financial & Commercial Paper Disputes | Contract Drafting | Arbitration | Notary Services",
    keywords:
      "محامي السعودية, التمثيل أمام المحاكم, استشارات شرعية, استشارات قانونية, تأسيس شركات السعودية, إعادة هيكلة الشركات, قضايا عقارية, قضايا حقوقية, قضايا تجارية, منازعات الأوراق التجارية, منازعات مالية, المساندة القانونية لرجال الأعمال, إعداد العقود, صياغة العقود, تقييم التركات, حصر التركات, دعاوى الورثة, التنفيذ, منازعات التنفيذ, خدمات التوثيق, إفراغ وكالات, الإقرارات المالية, التحكيم",
    keywordsEn:
      "Saudi Arabia lawyer, court representation, legal consultation, Sharia consultation, company formation Saudi Arabia, company restructuring, real estate cases, civil cases, commercial litigation, commercial paper disputes, financial disputes, business legal support, contract drafting, estate valuation, inheritance cases, execution cases, notary services, documentation, arbitration",
  };

  const seoData = {
    "/about": {
      description:
        "نبذة عن مكتب مسعود فارس الدوسري للمحاماة. نحن نقدم حلولاً قانونية مبتكرة وشاملة لعملائنا في المملكة العربية السعودية. تعرف على رؤيتنا ورسالتنا وقيمنا في مجال المحاماة.",
      descriptionEn:
        "About Masoud Law Firm. We provide innovative and comprehensive legal solutions for our clients in Saudi Arabia. Learn about our vision, mission, and values in the legal field.",
      keywords:
        "من نحن, مكتب محاماة, رؤية المكتب, رسالة المكتب, محامون السعودية, تاريخ المكتب, خبرة قانونية",
      keywordsEn:
        "about us, law firm, firm vision, firm mission, Saudi lawyers, firm history, legal expertise",
    },
    "/services": {
      description:
        "خدماتنا القانونية تشمل التمثيل أمام المحاكم، الاستشارات، تأسيس الشركات، القضايا العقارية والتجارية، وصياغة العقود. حلول قانونية متكاملة للأفراد والشركات.",
      descriptionEn:
        "Our legal services include court representation, consultations, company formation, real estate and commercial cases, and contract drafting. Integrated legal solutions for individuals and companies.",
      keywords:
        "خدمات قانونية, مرافعة, استشارات, تأسيس شركات, تصفية شركات, قضايا تجارية, عقود, تحكيم, توثيق, تركات, مواريث, قضايا عمالية, أحوال شخصية, منازعات مالية",
      keywordsEn:
        "legal services, litigation, consultations, company formation, liquidation, commercial cases, contracts, arbitration, notary, inheritance, labor cases, personal status, financial disputes",
    },
    "/team": {
      description:
        "تعرف على فريق عمل مكتب مسعود للمحاماة. نخبة من المحامين والمستشارين القانونيين ذوي الخبرة والكفاءة العالية في مختلف التخصصات القانونية.",
      descriptionEn:
        "Meet the Masoud Law Firm team. A selection of highly experienced and qualified lawyers and legal consultants in various legal specializations.",
      keywords:
        "فريق العمل, محامون, مستشارون قانونيون, فريق المحاماة, خبراء قانونيون",
      keywordsEn:
        "our team, lawyers, legal consultants, legal team, legal experts",
    },
    "/contact": {
      description:
        "تواصل مع مكتب مسعود فارس الدوسري للمحاماة. نحن هنا لخدمتكم وتقديم الاستشارات القانونية. اتصل بنا عبر الهاتف أو البريد الإلكتروني أو قم بزيارة موقعنا.",
      descriptionEn:
        "Contact Masoud Law Firm. We are here to serve you and provide legal consultations. Contact us via phone, email, or visit our location.",
      keywords:
        "اتصل بنا, تواصل معنا, عنوان المكتب, رقم الهاتف, بريد إلكتروني, موقع المكتب, حجز موعد",
      keywordsEn:
        "contact us, get in touch, firm address, phone number, email, firm location, book appointment",
    },
  };

  const currentSEO = seoData[path] || defaultSEO;

  // Render all sections for single-page experience
  const renderContent = () => {
    return (
      <>
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="team">
          <Team />
        </div>
        <WhyUs />
        <div id="contact">
          <Contact />
        </div>
      </>
    );
  };

  return (
    <div>
      <SEO
        description={currentSEO.description}
        descriptionEn={currentSEO.descriptionEn}
        keywords={currentSEO.keywords}
        keywordsEn={currentSEO.keywordsEn}
        canonicalUrl={path}
      />
      {renderContent()}
    </div>
  );
};

export default Home;
