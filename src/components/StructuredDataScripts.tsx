"use client";

import Script from "next/script";
import {
  generateServiceSchema,
  generateCourseSchema,
  generateFAQSchema,
  generatePlanSchema,
  generateSoftwareApplicationSchema,
  servicesData,
  coursesData,
  faqData,
  plansData,
  ServiceData,
  CourseData,
  FAQData,
  PlanData,
} from "../lib/structured-data";

interface StructuredDataScriptsProps {
  includeServices?: boolean;
  includeCourses?: boolean;
  includeFAQ?: boolean;
  includePlans?: boolean;
  customServices?: ServiceData[];
  customCourses?: CourseData[];
  customFAQ?: FAQData[];
  customPlans?: PlanData[];
}

export default function StructuredDataScripts({
  includeServices = false,
  includeCourses = false,
  includeFAQ = false,
  includePlans = false,
  customServices = [],
  customCourses = [],
  customFAQ = [],
  customPlans = [],
}: StructuredDataScriptsProps) {
  const servicesToRender = customServices.length > 0 ? customServices : servicesData;
  const coursesToRender = customCourses.length > 0 ? customCourses : coursesData;
  const faqToRender = customFAQ.length > 0 ? customFAQ : faqData;
  const plansToRender = customPlans.length > 0 ? customPlans : plansData;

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

      {/* Schemas de Planos */}
      {includePlans &&
        plansToRender.map((plan, index) => (
          <Script
            key={`plan-${index}`}
            id={`json-ld-plan-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generatePlanSchema(plan)),
            }}
          />
        ))}

      {/* Schemas de Planos como SoftwareApplication */}
      {includePlans &&
        plansToRender.map((plan, index) => (
          <Script
            key={`software-${index}`}
            id={`json-ld-software-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateSoftwareApplicationSchema(plan)),
            }}
          />
        ))}
    </>
  );
}
