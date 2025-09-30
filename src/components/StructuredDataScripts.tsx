"use client";

import Script from "next/script";
import {
  generateServiceSchema,
  generateCourseSchema,
  generateFAQSchema,
  servicesData,
  coursesData,
  faqData,
  ServiceData,
  CourseData,
  FAQData,
} from "../lib/structured-data";

interface StructuredDataScriptsProps {
  includeServices?: boolean;
  includeCourses?: boolean;
  includeFAQ?: boolean;
  customServices?: ServiceData[];
  customCourses?: CourseData[];
  customFAQ?: FAQData[];
}

export default function StructuredDataScripts({
  includeServices = false,
  includeCourses = false,
  includeFAQ = false,
  customServices = [],
  customCourses = [],
  customFAQ = [],
}: StructuredDataScriptsProps) {
  const servicesToRender = customServices.length > 0 ? customServices : servicesData;
  const coursesToRender = customCourses.length > 0 ? customCourses : coursesData;
  const faqToRender = customFAQ.length > 0 ? customFAQ : faqData;

  return (
    <>
      {/* Schemas de Serviços */}
      {includeServices &&
        servicesToRender.map((service, index) => (
          <Script
            key={`service-${index}`}
            id={`json-ld-service-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateServiceSchema(service)),
            }}
          />
        ))}

      {/* Schemas de Cursos */}
      {includeCourses &&
        coursesToRender.map((course, index) => (
          <Script
            key={`course-${index}`}
            id={`json-ld-course-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateCourseSchema(course)),
            }}
          />
        ))}

      {/* Schema de FAQ */}
      {includeFAQ && (
        <Script
          id="json-ld-faq"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateFAQSchema(faqToRender)),
          }}
        />
      )}
    </>
  );
}
