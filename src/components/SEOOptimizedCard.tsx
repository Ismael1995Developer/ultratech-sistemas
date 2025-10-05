"use client";

import React from "react";
import Image from "next/image";

interface SEOOptimizedCardProps {
  title: string;
  description: string;
  price?: string;
  priceCurrency?: string;
  features?: string[];
  image?: string;
  url?: string;
  itemType?: string;
  itemScope?: boolean;
  className?: string;
  children?: React.ReactNode;
  structuredData?: Record<string, unknown>;
}

export default function SEOOptimizedCard({
  title,
  description,
  price,
  priceCurrency = "BRL",
  features = [],
  image,
  url,
  itemType,
  itemScope = false,
  className = "",
  children,
  structuredData,
}: SEOOptimizedCardProps) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative ${className}`}
      itemScope={itemScope}
      itemType={itemType}
    >
      {/* Imagem se fornecida */}
      {image && (
        <div className="mb-6">
          <Image
            src={image}
            alt={title}
            width={400}
            height={192}
            className="w-full h-48 object-cover rounded-lg"
            itemProp={itemScope ? "image" : undefined}
            loading="lazy"
          />
        </div>
      )}

      {/* Título */}
      <h3
        className="text-2xl font-bold text-gray-800 dark:text-white mb-2"
        itemProp={itemScope ? "name" : undefined}
      >
        {title}
      </h3>

      {/* Descrição */}
      <p
        className="text-gray-600 dark:text-gray-300 mb-4"
        itemProp={itemScope ? "description" : undefined}
      >
        {description}
      </p>

      {/* Preço se fornecido */}
      {price && (
        <div className="mb-6">
          <div
            className="text-4xl font-bold text-blue-600 dark:text-blue-400"
            itemProp={itemScope ? "offers" : undefined}
          >
            {priceCurrency === "BRL" ? `R$ ${price}` : `${priceCurrency} ${price}`}
          </div>
        </div>
      )}

      {/* Features/Lista de recursos */}
      {features.length > 0 && (
        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full"></div>
              </div>
              <span
                className="text-gray-700 dark:text-gray-300"
                itemProp={itemScope ? "additionalProperty" : undefined}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Conteúdo adicional */}
      {children}

      {/* Link se fornecido */}
      {url && (
        <a
          href={url}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center mt-6"
          itemProp={itemScope ? "url" : undefined}
        >
          Saiba Mais
        </a>
      )}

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
  );
}
