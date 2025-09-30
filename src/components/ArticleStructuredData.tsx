"use client";

import Script from "next/script";
import { generateArticleSchema, ArticleData } from "../lib/structured-data";

interface ArticleStructuredDataProps {
  article: ArticleData;
}

export default function ArticleStructuredData({ article }: ArticleStructuredDataProps) {
  return (
    <Script
      id="json-ld-article"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateArticleSchema(article)),
      }}
    />
  );
}
