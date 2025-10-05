module.exports = [
  '[turbopack-node]/transforms/postcss.ts { CONFIG => "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/postcss.config.mjs [postcss] (ecmascript)" } [postcss] (ecmascript, async loader)',
  (__turbopack_context__) => {
    __turbopack_context__.v((parentImport) => {
      return Promise.all(
        [
          "build/chunks/3741c_64a7dfe1._.js",
          "build/chunks/[root-of-the-server]__d1c99457._.js",
        ].map((chunk) => __turbopack_context__.l(chunk))
      ).then(() => {
        return parentImport(
          '[turbopack-node]/transforms/postcss.ts { CONFIG => "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/postcss.config.mjs [postcss] (ecmascript)" } [postcss] (ecmascript)'
        );
      });
    });
  },
];
