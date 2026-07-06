// Server component DE PROPÓSITO: JSON-LD precisa sair no HTML inicial
// (script inline), não via next/script pós-hidratação — crawlers e IAs que
// não executam JS (e o Rich Results do Google) leem direto do HTML.
import {
  generateServiceSchema,
  generateCourseSchema,
  generateFAQSchema,
  generatePlanSchema,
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
      {includeServices &&
        servicesToRender.map((service, index) => (
          <script
            key={`service-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateServiceSchema(service)),
            }}
          />
        ))}

      {includeCourses &&
        coursesToRender.map((course, index) => (
          <script
            key={`course-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateCourseSchema(course)),
            }}
          />
        ))}

      {includeFAQ && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateFAQSchema(faqToRender)),
          }}
        />
      )}

      {/* Planos como Product/Offer. O schema duplicado de SoftwareApplication
          foi removido: plano de assinatura de projetos NÃO é um aplicativo —
          dados estruturados enganosos arriscam ação manual do Google. */}
      {includePlans &&
        plansToRender.map((plan, index) => (
          <script
            key={`plan-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generatePlanSchema(plan)),
            }}
          />
        ))}
    </>
  );
}
