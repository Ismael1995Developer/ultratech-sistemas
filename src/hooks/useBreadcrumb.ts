"use client";

import { usePathname } from "next/navigation";
import { breadcrumbMap } from "../lib/structured-data";

export function useBreadcrumb() {
  const pathname = usePathname();
  const breadcrumbItems = breadcrumbMap[pathname] || [
    { name: "Home", url: "https://ultratechsistemas.com.br/" },
  ];

  return {
    breadcrumbItems,
    hasBreadcrumb: breadcrumbItems.length > 1,
    currentPage: breadcrumbItems[breadcrumbItems.length - 1]?.name || "Home",
  };
}
