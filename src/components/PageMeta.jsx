import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AGENCY_CONTACT } from "../utils/analytics";

const BASE_URL = "https://bidesh-bari-consultancy.vercel.app";

/**
 * Dynamic SEO metadata + Canonical link + Schema.org JSON-LD injector.
 * Supports EducationalOrganization, JobPosting, FAQPage, and BreadcrumbList.
 */
const PageMeta = ({ title, description, breadcrumbs = [], jsonLd = null }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | Bidesh Bari Consultancy`
      : "Bidesh Bari Consultancy — Premier Study & Work Abroad Advisory";
    document.title = fullTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      description ||
      "Bidesh Bari Consultancy provides end-to-end overseas higher education admissions, scholarships, and direct international employer placements & work visa facilitation.";

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${BASE_URL}${pathname}`;

    // Clean up prior injected JSON-LD tags
    document.querySelectorAll('script[data-bbc-schema="true"]').forEach((el) => el.remove());

    const schemas = [];

    if (pathname === "/") {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: "Bidesh Bari Consultancy",
        url: BASE_URL,
        description:
          "Overseas higher education placement and licensed direct international employment facilitation agency.",
        telephone: `+${AGENCY_CONTACT.rawPhone}`,
        email: AGENCY_CONTACT.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Level 7, Crystal Palace Tower, Road 113, Gulshan-2",
          addressLocality: "Dhaka",
          postalCode: "1212",
          addressCountry: "BD",
        },
      });
    }

    if (breadcrumbs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.label,
          item: `${BASE_URL}${b.path}`,
        })),
      });
    }

    if (jsonLd) {
      schemas.push(jsonLd);
    }

    schemas.forEach((schemaObj) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.bbcSchema = "true";
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, pathname, breadcrumbs, jsonLd]);

  return null;
};

export default PageMeta;
