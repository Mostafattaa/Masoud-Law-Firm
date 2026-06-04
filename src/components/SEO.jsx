import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const SEO = ({
  description,
  descriptionEn,
  keywords,
  keywordsEn,
  canonicalUrl,
  ogType = "website",
  ogImage = "https://masouddlawfirm.com/hero1.webp",
}) => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const isArabic = i18n.language === "ar";
  const currentPath = location.pathname;

  // Base URLs
  const domain = "https://masouddlawfirm.com";
  // Ensure canonicalUrl doesn't have trailing slash issues, always use non-www
  const currentUrl = canonicalUrl
    ? `${domain}${canonicalUrl.startsWith("/") ? canonicalUrl : "/" + canonicalUrl}`
    : `${domain}${currentPath === "/" ? "" : currentPath}`;

  // Remove potential trailing slash from currentUrl for consistency with sitemap
  const sanitizedUrl = currentUrl.replace(/\/$/, "");

  // Site Identifiers
  const siteNameAr = "مكتب مسعود فارس الدوسري للمحاماة";
  const siteNameEn = "Masoud Law Firm";

  // Official Combined logic for specific metadata if needed, usually short is better for Title
  // User Requirement: "Ensure ALL internal pages use the same official site name consistently"
  // User Specified Official Name: "Masoud Law Firm | مكتب مسعود فارس الدوسري للمحاماة"
  const officialNameCombined =
    "Masoud Law Firm | مكتب مسعود فارس الدوسري للمحاماة";

  // For Page Titles, we use the localized name to save space, but ensure consistency
  const siteName = isArabic ? siteNameAr : siteNameEn;

  // Defaults
  const defaultDescAr =
    "مكتب مسعود فارس الدوسري للمحاماة | محامون خبراء في السعودية | استشارات قانونية وشرعية | قضايا تجارية وعقارية | تأسيس شركات";
  const defaultDescEn =
    "Masoud Law Firm | Expert Lawyers in Saudi Arabia | Legal & Sharia Consultations | Commercial & Real Estate Cases | Company Formation";

  const currentDescription = isArabic
    ? description || defaultDescAr
    : descriptionEn || defaultDescEn;

  const currentKeywords = isArabic
    ? keywords ||
      "محامي, مكتب محاماة, السعودية, الأحساء, استشارات قانونية, محامي شركات, تأسيس شركات, قضايا تجارية, محامي عقارات, قضايا عقارية, صياغة عقود, محامي أحوال شخصية, محامي تركات, تقسيم ميراث, قضايا عمالية, محامي جنائي, التحكيم, التوثيق, القضاء الإداري, التنفيذ, الأوراق التجارية, الوساطة, مكتب محاماة معتمد, استشارات قانونية مجانية, رقم محامي, أفضل محامي في السعودية"
    : keywordsEn ||
      "Lawyer, Law Firm, Saudi Arabia, Al Ahsa, Legal Consultation, Corporate Lawyer, Company Formation, Commercial Law, Real Estate Lawyer, Property Law, Contract Drafting, Inheritance Lawyer, Labor Law, Criminal Lawyer, Arbitration, Notary Services, Administrative Law, Execution, Commercial Papers, Financial Disputes, Mediation, Personal Status Law, Best Law Firm Saudi Arabia, Legal Advice SA, Hire a lawyer";

  // Title Construction
  // Logic: "Page Title | Site Name"
  let pageTitle = "";

  if (currentPath === "/") {
    // User specifically requested this bilingual title for the homepage
    pageTitle = "Masoud Law Firm | مكتب مسعود فارس الدوسري للمحاماة";
  } else {
    let sectionTitle = "";
    if (currentPath.includes("about"))
      sectionTitle = isArabic ? "من نحن" : "About Us";
    else if (currentPath.includes("services"))
      sectionTitle = isArabic ? "خدماتنا" : "Our Services";
    else if (currentPath.includes("team"))
      sectionTitle = isArabic ? "فريق العمل" : "Our Team";
    else if (currentPath.includes("contact"))
      sectionTitle = isArabic ? "اتصل بنا" : "Contact Us";
    else if (currentPath.includes("qr"))
      sectionTitle = isArabic ? "روابط تواصل" : "Social Links";

    pageTitle = sectionTitle
      ? `${sectionTitle} | ${siteName}` // Consistent formatting
      : `${siteName} | ${isArabic ? "السعودية" : "Saudi Arabia"}`;
  }

  // Schema: WebSite (Search Box & Branding)
  // Ensures Google understands branding
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Masoud Law Firm", // Google recommends < 24 chars for Site Name
    alternateName: [
      "مكتب مسعود فارس الدوسري للمحاماة",
      "Masoud Fares Al-Dosari Law Firm",
      "Masoudd Law Firm",
    ],
    url: domain,
  };

  // Schema: LegalService (Local Business)
  const legalSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: siteNameAr,
    alternateName: siteNameEn,
    image: [
      `${domain}/hero1.webp`,
      `${domain}/logobgr.png`,
      `${domain}/logo.jpeg`,
    ],
    logo: `${domain}/logobgr.png`,
    "@id": `${domain}/#organization`,
    url: domain,
    telephone: "+966539084005",
    email: "support@masouddlawfirm.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Prince Saud Bin Jalawi Rd, Al Muhammadiyah",
      addressLocality: "Al Ahsa",
      postalCode: "36421",
      addressCountry: "SA",
      addressRegion: "Eastern Province",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "25.3756",
      longitude: "49.5644",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00", // Adjusted to typical hours or user specific? Code had 09:00, user didn't specify, keeping code
        closes: "18:00", // Code had 17:00, I'll stick to 09-17 from previous unless... wait code say 09-17
      },
    ],
    sameAs: [
      "https://twitter.com/masouddlawfirm",
      "https://www.linkedin.com/company/masouddlawfirm",
      "https://api.whatsapp.com/send?phone=966539084005",
    ],
    priceRange: "$$",
  };

  // Revert hours to previous code default to be safe: 09:00 - 17:00
  legalSchema.openingHoursSpecification[0].opens = "09:00";
  legalSchema.openingHoursSpecification[0].closes = "17:00";

  // Schema: BreadcrumbList
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isArabic ? "الرئيسية" : "Home",
        item: domain,
      },
      ...(currentPath !== "/"
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: pageTitle.split(" | ")[0],
              item: currentUrl,
            },
          ]
        : []),
    ],
  };

  return (
    <Helmet
      htmlAttributes={{
        lang: isArabic ? "ar" : "en",
        dir: isArabic ? "rtl" : "ltr",
      }}
    >
      {/* 1. Standard Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="title" content={pageTitle} />
      <meta name="description" content={currentDescription} />
      <meta name="keywords" content={currentKeywords} />
      <link rel="canonical" href={sanitizedUrl} />
      {/* 2. Open Graph */}
      <meta property="og:site_name" content={officialNameCombined} />{" "}
      {/* Force full name here */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={sanitizedUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={currentDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={isArabic ? "ar_SA" : "en_US"} />
      <meta
        property="og:locale:alternate"
        content={isArabic ? "en_US" : "ar_SA"}
      />
      {/* 3. Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@masouddlawfirm" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={currentDescription} />
      <meta name="twitter:image" content={ogImage} />
      {/* 4. Alternate Languages - Currently using same URL, so we omit hreflang to avoid "Duplicate" errors in GSC */}
      {/* If subdirectories are added later, these should be restored with proper paths like /ar/path and /en/path */}
      {/* 5. Robots & Geo */}
      <meta name="robots" content="index, follow" />
      <meta name="geo.region" content="SA" />
      <meta name="geo.placename" content="Al Ahsa" />
      <meta name="geo.position" content="25.3756;49.5644" />
      <meta name="ICBM" content="25.3756, 49.5644" />
      {/* 6. Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
      <script type="application/ld+json">{JSON.stringify(legalSchema)}</script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
