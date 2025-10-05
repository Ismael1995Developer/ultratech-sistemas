(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  14264,
  (e) => {
    "use strict";
    e.s(["default", () => l]);
    var s = e.i(58083),
      a = e.i(5623),
      r = e.i(36388),
      t = e.i(66864),
      i = e.i(16632),
      n = e.i(71);
    function l() {
      let [e, l] = (0, a.useState)({
        necessary: !0,
        analytics: !1,
        marketing: !1,
        preferences: !1,
      });
      (0, a.useEffect)(() => {
        let e = c("cookie-consent");
        if (e)
          try {
            let s = JSON.parse(e);
            l(s);
          } catch (e) {
            console.error("Erro ao parsear consentimento de cookies:", e);
          }
      }, []);
      let c = (e) => {
          var s;
          if ("undefined" == typeof document) return null;
          let a = "; ".concat(document.cookie).split("; ".concat(e, "="));
          return (
            (2 === a.length && (null == (s = a.pop()) ? void 0 : s.split(";").shift())) || null
          );
        },
        o = function (e, s) {
          let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 365;
          if ("undefined" == typeof document) return;
          let r = new Date();
          (r.setTime(r.getTime() + 24 * a * 36e5),
            (document.cookie = ""
              .concat(e, "=")
              .concat(s, ";expires=")
              .concat(r.toUTCString(), ";path=/;SameSite=Lax")));
        },
        d = (s) => {
          "necessary" !== s && l({ ...e, [s]: !e[s] });
        };
      return (0, s.jsxs)("div", {
        className: "max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg",
        children: [
          (0, s.jsxs)("div", {
            className: "flex items-center gap-3 mb-6",
            children: [
              (0, s.jsx)(r.Cookie, { className: "w-8 h-8 text-orange-500" }),
              (0, s.jsx)("h1", {
                className: "text-3xl font-bold text-gray-900 dark:text-white",
                children: "Configurações de Cookies",
              }),
            ],
          }),
          (0, s.jsxs)("div", {
            className: "mb-8",
            children: [
              (0, s.jsx)("p", {
                className: "text-gray-600 dark:text-gray-300 mb-4",
                children:
                  "Utilize as configurações abaixo para gerenciar suas preferências de cookies. Você pode ativar ou desativar diferentes tipos de cookies conforme sua necessidade.",
              }),
              (0, s.jsxs)("div", {
                className: "flex flex-wrap gap-3 text-sm",
                children: [
                  (0, s.jsxs)("span", {
                    className:
                      "flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full",
                    children: [(0, s.jsx)(t.Shield, { className: "w-4 h-4" }), "LGPD Compliant"],
                  }),
                  (0, s.jsxs)("span", {
                    className:
                      "flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full",
                    children: [
                      (0, s.jsx)(i.CheckCircle, { className: "w-4 h-4" }),
                      "GDPR Compliant",
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, s.jsxs)("div", {
            className: "space-y-6",
            children: [
              (0, s.jsxs)("div", {
                className: "border border-gray-200 dark:border-gray-700 rounded-lg p-6",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [
                          (0, s.jsx)(n.Settings, { className: "w-6 h-6 text-orange-500" }),
                          (0, s.jsxs)("div", {
                            children: [
                              (0, s.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                children: "Cookies Necessários",
                              }),
                              (0, s.jsx)("p", {
                                className: "text-sm text-gray-600 dark:text-gray-300",
                                children: "Essenciais para o funcionamento básico do site",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, s.jsx)("span", {
                            className:
                              "text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",
                            children: "Obrigatório",
                          }),
                          (0, s.jsx)("div", {
                            className:
                              "w-12 h-6 bg-orange-500 rounded-full flex items-center justify-end px-1",
                            children: (0, s.jsx)(i.CheckCircle, {
                              className: "w-4 h-4 text-white",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "text-sm text-gray-600 dark:text-gray-300",
                    children: [
                      (0, s.jsx)("p", {
                        className: "mb-2",
                        children:
                          "Estes cookies são necessários para que o site funcione corretamente. Eles incluem:",
                      }),
                      (0, s.jsxs)("ul", {
                        className: "list-disc list-inside space-y-1 ml-4",
                        children: [
                          (0, s.jsx)("li", {
                            children: "Cookies de sessão para manter você logado",
                          }),
                          (0, s.jsx)("li", { children: "Preferências de idioma e região" }),
                          (0, s.jsx)("li", { children: "Configurações de segurança" }),
                          (0, s.jsx)("li", { children: "Cookies de consentimento" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "border border-gray-200 dark:border-gray-700 rounded-lg p-6",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                            children: (0, s.jsx)("span", {
                              className: "text-xs font-bold text-blue-600 dark:text-blue-400",
                              children: "A",
                            }),
                          }),
                          (0, s.jsxs)("div", {
                            children: [
                              (0, s.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                children: "Cookies de Analytics",
                              }),
                              (0, s.jsx)("p", {
                                className: "text-sm text-gray-600 dark:text-gray-300",
                                children: "Nos ajudam a entender como você usa o site",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsx)("button", {
                        onClick: () => d("analytics"),
                        className:
                          "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                            e.analytics
                              ? "bg-orange-500 justify-end"
                              : "bg-gray-300 dark:bg-gray-600 justify-start"
                          ),
                        children: (0, s.jsx)("div", {
                          className: "w-5 h-5 bg-white rounded-full shadow-sm",
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "text-sm text-gray-600 dark:text-gray-300",
                    children: [
                      (0, s.jsx)("p", {
                        className: "mb-2",
                        children:
                          "Estes cookies coletam informações sobre como você usa o site, incluindo:",
                      }),
                      (0, s.jsxs)("ul", {
                        className: "list-disc list-inside space-y-1 ml-4",
                        children: [
                          (0, s.jsx)("li", { children: "Páginas visitadas e tempo gasto" }),
                          (0, s.jsx)("li", { children: "Como você chegou ao site" }),
                          (0, s.jsx)("li", { children: "Informações de dispositivo e navegador" }),
                          (0, s.jsx)("li", {
                            children: "Dados anonimizados para melhorar a experiência",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "border border-gray-200 dark:border-gray-700 rounded-lg p-6",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center",
                            children: (0, s.jsx)("span", {
                              className: "text-xs font-bold text-green-600 dark:text-green-400",
                              children: "M",
                            }),
                          }),
                          (0, s.jsxs)("div", {
                            children: [
                              (0, s.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                children: "Cookies de Marketing",
                              }),
                              (0, s.jsx)("p", {
                                className: "text-sm text-gray-600 dark:text-gray-300",
                                children: "Usados para personalizar anúncios e conteúdo",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsx)("button", {
                        onClick: () => d("marketing"),
                        className:
                          "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                            e.marketing
                              ? "bg-orange-500 justify-end"
                              : "bg-gray-300 dark:bg-gray-600 justify-start"
                          ),
                        children: (0, s.jsx)("div", {
                          className: "w-5 h-5 bg-white rounded-full shadow-sm",
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "text-sm text-gray-600 dark:text-gray-300",
                    children: [
                      (0, s.jsx)("p", {
                        className: "mb-2",
                        children:
                          "Estes cookies são usados para mostrar anúncios relevantes e incluem:",
                      }),
                      (0, s.jsxs)("ul", {
                        className: "list-disc list-inside space-y-1 ml-4",
                        children: [
                          (0, s.jsx)("li", {
                            children: "Anúncios personalizados baseados em seus interesses",
                          }),
                          (0, s.jsx)("li", {
                            children: "Medição da eficácia de campanhas publicitárias",
                          }),
                          (0, s.jsx)("li", { children: "Integração com redes sociais" }),
                          (0, s.jsx)("li", { children: "Remarketing para visitantes anteriores" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, s.jsxs)("div", {
                className: "border border-gray-200 dark:border-gray-700 rounded-lg p-6",
                children: [
                  (0, s.jsxs)("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [
                      (0, s.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [
                          (0, s.jsx)("div", {
                            className:
                              "w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                            children: (0, s.jsx)("span", {
                              className: "text-xs font-bold text-purple-600 dark:text-purple-400",
                              children: "P",
                            }),
                          }),
                          (0, s.jsxs)("div", {
                            children: [
                              (0, s.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                children: "Cookies de Preferências",
                              }),
                              (0, s.jsx)("p", {
                                className: "text-sm text-gray-600 dark:text-gray-300",
                                children: "Lembram suas configurações e preferências",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, s.jsx)("button", {
                        onClick: () => d("preferences"),
                        className:
                          "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                            e.preferences
                              ? "bg-orange-500 justify-end"
                              : "bg-gray-300 dark:bg-gray-600 justify-start"
                          ),
                        children: (0, s.jsx)("div", {
                          className: "w-5 h-5 bg-white rounded-full shadow-sm",
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsxs)("div", {
                    className: "text-sm text-gray-600 dark:text-gray-300",
                    children: [
                      (0, s.jsx)("p", {
                        className: "mb-2",
                        children:
                          "Estes cookies lembram suas escolhas para personalizar sua experiência:",
                      }),
                      (0, s.jsxs)("ul", {
                        className: "list-disc list-inside space-y-1 ml-4",
                        children: [
                          (0, s.jsx)("li", { children: "Preferências de idioma e região" }),
                          (0, s.jsx)("li", { children: "Configurações de acessibilidade" }),
                          (0, s.jsx)("li", { children: "Tema claro ou escuro" }),
                          (0, s.jsx)("li", { children: "Configurações de notificações" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, s.jsxs)("div", {
            className: "mt-8 flex flex-col sm:flex-row gap-4 justify-center",
            children: [
              (0, s.jsx)("button", {
                onClick: () => {
                  let e = {
                    necessary: !0,
                    analytics: !1,
                    marketing: !1,
                    preferences: !1,
                    timestamp: new Date().toISOString(),
                  };
                  (o("cookie-consent", JSON.stringify(e)),
                    l(e),
                    alert("Todos os cookies opcionais foram rejeitados!"));
                },
                className:
                  "px-6 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                children: "Rejeitar Todos",
              }),
              (0, s.jsx)("button", {
                onClick: () => {
                  (o(
                    "cookie-consent",
                    JSON.stringify({ ...e, timestamp: new Date().toISOString() })
                  ),
                    alert("Preferências de cookies salvas com sucesso!"));
                },
                className:
                  "px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium",
                children: "Salvar Preferências",
              }),
              (0, s.jsx)("button", {
                onClick: () => {
                  let e = {
                    necessary: !0,
                    analytics: !0,
                    marketing: !0,
                    preferences: !0,
                    timestamp: new Date().toISOString(),
                  };
                  (o("cookie-consent", JSON.stringify(e)),
                    l(e),
                    alert("Todos os cookies foram aceitos!"));
                },
                className:
                  "px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium",
                children: "Aceitar Todos",
              }),
            ],
          }),
        ],
      });
    }
  },
]);
