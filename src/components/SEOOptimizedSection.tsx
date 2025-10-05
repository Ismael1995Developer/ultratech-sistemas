"use client";

import React from "react";

interface SEOOptimizedSectionProps {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  itemType?: string;
  itemScope?: boolean;
  structuredData?: Record<string, unknown>;
}

export default function SEOOptimizedSection({
  id,
  title,
  description,
  children,
  className = "",
  itemType,
  itemScope = false,
  structuredData,
}: SEOOptimizedSectionProps) {
  return (
    <section id={id} className={`py-20 ${className}`} itemScope={itemScope} itemType={itemType}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
            itemProp={itemScope ? "name" : undefined}
          >
            {title}
          </h2>
          {description && (
            <p
              className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              itemProp={itemScope ? "description" : undefined}
            >
              {description}
            </p>
          )}
        </div>

        {children}

        {/* Dados estruturados inline para melhor indexação */}
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData),
            }}
          />
        )}
      </div>
    </section>
  );
}
