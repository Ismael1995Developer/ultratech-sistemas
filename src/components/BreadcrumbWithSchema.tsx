"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { generateDynamicBreadcrumbSchema } from "../lib/structured-data";
import Breadcrumb from "./Breadcrumb";

interface BreadcrumbWithSchemaProps {
  className?: string;
}

export default function BreadcrumbWithSchema({ className = "" }: BreadcrumbWithSchemaProps) {
  const pathname = usePathname();
  const breadcrumbSchema = generateDynamicBreadcrumbSchema(pathname);

  return (
    <>
      {/* Breadcrumb Visual */}
      <Breadcrumb className={className} />

      {/* JSON-LD Schema */}
      <Script
        id="json-ld-breadcrumb"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  );
}
