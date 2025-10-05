(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  73881,
  (e, a, t) => {
    a.exports = e.r(38179);
  },
  41158,
  (e, a, t) => {
    a.exports = e.r(73763);
  },
  78249,
  (e) => {
    "use strict";
    e.s(["default", () => ek], 78249);
    var a = e.i(68536),
      t = e.i(58083),
      s = e.i(5623),
      r = e.i(73881);
    function o() {
      return "undefined" != typeof window;
    }
    function i() {
      return "production";
    }
    function l() {
      return "development" === ((o() ? window.vam : i()) || "production");
    }
    function n(e) {
      return new RegExp("/".concat(e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "(?=[/?#]|$)"));
    }
    function c(e) {
      return (
        (0, s.useEffect)(() => {
          var a;
          e.beforeSend && (null == (a = window.va) || a.call(window, "beforeSend", e.beforeSend));
        }, [e.beforeSend]),
        (0, s.useEffect)(() => {
          var t;
          !(function () {
            var e;
            let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { debug: !0 };
            if (!o()) return;
            (!(function () {
              let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "auto";
              if ("auto" === e) {
                window.vam = i();
                return;
              }
              window.vam = e;
            })(a.mode),
              window.va ||
                (window.va = function () {
                  for (var e = arguments.length, a = Array(e), t = 0; t < e; t++)
                    a[t] = arguments[t];
                  (window.vaq = window.vaq || []).push(a);
                }),
              a.beforeSend &&
                (null == (e = window.va) || e.call(window, "beforeSend", a.beforeSend)));
            let t = a.scriptSrc
              ? a.scriptSrc
              : l()
                ? "https://va.vercel-scripts.com/v1/script.debug.js"
                : a.basePath
                  ? "".concat(a.basePath, "/insights/script.js")
                  : "/_vercel/insights/script.js";
            if (document.head.querySelector('script[src*="'.concat(t, '"]'))) return;
            let s = document.createElement("script");
            ((s.src = t),
              (s.defer = !0),
              (s.dataset.sdkn = "@vercel/analytics" + (a.framework ? "/".concat(a.framework) : "")),
              (s.dataset.sdkv = "1.5.0"),
              a.disableAutoTrack && (s.dataset.disableAutoTrack = "1"),
              a.endpoint
                ? (s.dataset.endpoint = a.endpoint)
                : a.basePath && (s.dataset.endpoint = "".concat(a.basePath, "/insights")),
              a.dsn && (s.dataset.dsn = a.dsn),
              (s.onerror = () => {
                let e = l()
                  ? "Please check if any ad blockers are enabled and try again."
                  : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
                console.log(
                  "[Vercel Web Analytics] Failed to load script from ".concat(t, ". ").concat(e)
                );
              }),
              l() && !1 === a.debug && (s.dataset.debug = "false"),
              document.head.appendChild(s));
          })({
            framework: e.framework || "react",
            basePath:
              null != (t = e.basePath)
                ? t
                : (function () {
                    if (void 0 !== a.default && void 0 !== a.default.env)
                      return a.default.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
                  })(),
            ...(void 0 !== e.route && { disableAutoTrack: !0 }),
            ...e,
          });
        }, []),
        (0, s.useEffect)(() => {
          e.route &&
            e.path &&
            (function (e) {
              var a;
              let { route: t, path: s } = e;
              null == (a = window.va) || a.call(window, "pageview", { route: t, path: s });
            })({ route: e.route, path: e.path });
        }, [e.route, e.path]),
        null
      );
    }
    function d(e) {
      let { route: t, path: o } = (() => {
        let e = (0, r.useParams)(),
          a = (0, r.useSearchParams)(),
          t = (0, r.usePathname)();
        return e
          ? {
              route: (function (e, a) {
                if (!e || !a) return e;
                let t = e;
                try {
                  let e = Object.entries(a);
                  for (let [a, s] of e)
                    if (!Array.isArray(s)) {
                      let e = n(s);
                      e.test(t) && (t = t.replace(e, "/[".concat(a, "]")));
                    }
                  for (let [a, s] of e)
                    if (Array.isArray(s)) {
                      let e = n(s.join("/"));
                      e.test(t) && (t = t.replace(e, "/[...".concat(a, "]")));
                    }
                  return t;
                } catch (a) {
                  return e;
                }
              })(t, Object.keys(e).length ? e : Object.fromEntries(a.entries())),
              path: t,
            }
          : { route: null, path: t };
      })();
      return s.default.createElement(c, {
        path: o,
        route: t,
        ...e,
        basePath: (function () {
          if (void 0 !== a.default && void 0 !== a.default.env)
            return a.default.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
        })(),
        framework: "next",
      });
    }
    function m(e) {
      return s.default.createElement(
        s.Suspense,
        { fallback: null },
        s.default.createElement(d, { ...e })
      );
    }
    function x() {
      return false;
    }
    function g(e) {
      return new RegExp("/".concat(e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "(?=[/?#]|$)"));
    }
    function p(e) {
      (0, s.useEffect)(() => {
        var a;
        e.beforeSend && (null == (a = window.si) || a.call(window, "beforeSend", e.beforeSend));
      }, [e.beforeSend]);
      let t = (0, s.useRef)(null);
      return (
        (0, s.useEffect)(() => {
          if (t.current) e.route && t.current(e.route);
          else {
            var s, r;
            let o = (function () {
              var e;
              let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              if ("undefined" == typeof window || null === a.route) return null;
              window.si ||
                (window.si = function () {
                  for (var e = arguments.length, a = Array(e), t = 0; t < e; t++)
                    a[t] = arguments[t];
                  (window.siq = window.siq || []).push(a);
                });
              let t = a.scriptSrc
                ? a.scriptSrc
                : x()
                  ? "https://va.vercel-scripts.com/v1/speed-insights/script.debug.js"
                  : a.dsn
                    ? "https://va.vercel-scripts.com/v1/speed-insights/script.js"
                    : a.basePath
                      ? "".concat(a.basePath, "/speed-insights/script.js")
                      : "/_vercel/speed-insights/script.js";
              if (document.head.querySelector('script[src*="'.concat(t, '"]'))) return null;
              a.beforeSend &&
                (null == (e = window.si) || e.call(window, "beforeSend", a.beforeSend));
              let s = document.createElement("script");
              return (
                (s.src = t),
                (s.defer = !0),
                (s.dataset.sdkn =
                  "@vercel/speed-insights" + (a.framework ? "/".concat(a.framework) : "")),
                (s.dataset.sdkv = "1.2.0"),
                a.sampleRate && (s.dataset.sampleRate = a.sampleRate.toString()),
                a.route && (s.dataset.route = a.route),
                a.endpoint
                  ? (s.dataset.endpoint = a.endpoint)
                  : a.basePath &&
                    (s.dataset.endpoint = "".concat(a.basePath, "/speed-insights/vitals")),
                a.dsn && (s.dataset.dsn = a.dsn),
                x() && !1 === a.debug && (s.dataset.debug = "false"),
                (s.onerror = () => {
                  console.log(
                    "[Vercel Speed Insights] Failed to load script from ".concat(
                      t,
                      ". Please check if any content blockers are enabled and try again."
                    )
                  );
                }),
                document.head.appendChild(s),
                {
                  setRoute: (e) => {
                    s.dataset.route = null != e ? e : void 0;
                  },
                }
              );
            })({
              framework: null != (s = e.framework) ? s : "react",
              basePath:
                null != (r = e.basePath)
                  ? r
                  : (function () {
                      if (void 0 !== a.default && void 0 !== a.default.env)
                        return a.default.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
                    })(),
              ...e,
            });
            o && (t.current = o.setRoute);
          }
        }, [e.route]),
        null
      );
    }
    function u(e) {
      let t = (() => {
        let e = (0, r.useParams)(),
          a = (0, r.useSearchParams)() || new URLSearchParams(),
          t = (0, r.usePathname)();
        return e
          ? (function (e, a) {
              if (!e || !a) return e;
              let t = e;
              try {
                let e = Object.entries(a);
                for (let [a, s] of e)
                  if (!Array.isArray(s)) {
                    let e = g(s);
                    e.test(t) && (t = t.replace(e, "/[".concat(a, "]")));
                  }
                for (let [a, s] of e)
                  if (Array.isArray(s)) {
                    let e = g(s.join("/"));
                    e.test(t) && (t = t.replace(e, "/[...".concat(a, "]")));
                  }
                return t;
              } catch (a) {
                return e;
              }
            })(t, Object.keys(e).length ? e : Object.fromEntries(a.entries()))
          : null;
      })();
      return s.default.createElement(p, {
        route: t,
        ...e,
        framework: "next",
        basePath: (function () {
          if (void 0 !== a.default && void 0 !== a.default.env)
            return a.default.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
        })(),
      });
    }
    function h(e) {
      return s.default.createElement(
        s.Suspense,
        { fallback: null },
        s.default.createElement(u, { ...e })
      );
    }
    var b = e.i(87461);
    let f = (e) => {
      let { to: a, children: s, offset: r = 0, duration: o = 800, className: i, onClick: l } = e;
      return (0, t.jsx)("a", {
        href: a,
        onClick: (e) => {
          e.preventDefault();
          let t = document.querySelector(a);
          if (!t) return;
          let s = window.scrollY,
            i = t.getBoundingClientRect().top + window.scrollY - r - s,
            n = null;
          (requestAnimationFrame(function e(a) {
            null === n && (n = a);
            let t = a - n,
              r = Math.min(t / o, 1),
              l = r < 0.5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2;
            (window.scrollTo(0, s + i * l), t < o && requestAnimationFrame(e));
          }),
            l && l());
        },
        className: i,
        children: s,
      });
    };
    function j(e) {
      let { onOpenPricePopup: a } = e,
        [r, o] = (0, s.useState)(!1),
        [i, l] = (0, s.useState)(!1);
      (0, s.useEffect)(() => {
        let e = () => {
          o(window.scrollY > 50);
        };
        return (
          window.addEventListener("scroll", e),
          () => window.removeEventListener("scroll", e)
        );
      }, []);
      let n = () => {
        l(!1);
      };
      return (0, t.jsxs)("header", {
        className: "fixed top-0 left-0 w-full z-50 transition-colors duration-300 ".concat(
          r ? "bg-white dark:bg-[hsl(var(--bg))] shadow-md" : "bg-transparent"
        ),
        children: [
          (0, t.jsx)("nav", {
            className: "hidden md:flex gap-8 font-medium ".concat(
              r ? "text-gray-800 dark:text-[hsl(var(--fg))]" : "text-white"
            ),
          }),
          (0, t.jsxs)("div", {
            className: "max-w-7xl mx-auto flex items-center justify-between px-6 py-4",
            children: [
              (0, t.jsx)(f, {
                to: "#hero",
                className: "flex items-center gap-2",
                children: (0, t.jsx)(b.default, {
                  src: "/images/Logo_ULTRATECH_HorizontalRGB.png",
                  alt: "Ultratech Sistemas",
                  width: 160,
                  height: 40,
                  priority: !0,
                  quality: 90,
                  sizes: "160px",
                }),
              }),
              (0, t.jsxs)("nav", {
                className: "hidden lg:flex gap-8 font-medium ".concat(
                  r ? "text-gray-800" : "text-white"
                ),
                children: [
                  (0, t.jsx)(f, {
                    to: "#beneficios",
                    className: "hover:text-orange-400 transition",
                    children: "Benefícios",
                  }),
                  (0, t.jsx)(f, {
                    to: "#servicos",
                    className: "hover:text-orange-400 transition",
                    children: "Serviços",
                  }),
                  (0, t.jsx)(f, {
                    to: "#servicos-eletricos",
                    className: "hover:text-orange-400 transition",
                    children: "Engenharia Elétrica",
                  }),
                  (0, t.jsx)(f, {
                    to: "#projetos",
                    className: "hover:text-orange-400 transition",
                    children: "Projetos",
                  }),
                  (0, t.jsx)(f, {
                    to: "#valores",
                    className: "hover:text-orange-400 transition",
                    children: "Valores",
                  }),
                  (0, t.jsx)(f, {
                    to: "#sobre",
                    className: "hover:text-orange-400 transition",
                    children: "Sobre",
                  }),
                  (0, t.jsx)(f, {
                    to: "#cursos",
                    className: "hover:text-orange-400 transition",
                    children: "Cursos",
                  }),
                  (0, t.jsx)(f, {
                    to: "#planos",
                    className: "hover:text-orange-400 transition",
                    children: "Planos",
                  }),
                  (0, t.jsx)(f, {
                    to: "#formulario",
                    className: "hover:text-orange-400 transition",
                    children: "Contato",
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "hidden lg:flex items-center",
                children: (0, t.jsx)("button", {
                  onClick: a,
                  className:
                    "px-4 py-2 rounded-lg shadow transition cursor-pointer bg-[hsl(var(--brand-600))] text-[hsl(var(--brand-fg))] hover:bg-[hsl(var(--brand-600))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--brand))] focus-visible:ring-offset-2",
                  children: "Solicitar Orçamento",
                }),
              }),
              (0, t.jsxs)("button", {
                onClick: () => {
                  l(!i);
                },
                className:
                  "lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1 ".concat(
                    r ? "text-gray-800" : "text-white"
                  ),
                "aria-label": "Toggle mobile menu",
                children: [
                  (0, t.jsx)("span", {
                    className: "w-6 h-0.5 bg-current transition-all duration-300 ".concat(
                      i ? "rotate-45 translate-y-1.5" : ""
                    ),
                  }),
                  (0, t.jsx)("span", {
                    className: "w-6 h-0.5 bg-current transition-all duration-300 ".concat(
                      i ? "opacity-0" : ""
                    ),
                  }),
                  (0, t.jsx)("span", {
                    className: "w-6 h-0.5 bg-current transition-all duration-300 ".concat(
                      i ? "-rotate-45 -translate-y-1.5" : ""
                    ),
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className:
              "lg:hidden fixed top-0 left-0 w-full h-screen bg-white dark:bg-[hsl(var(--bg))] z-40 transform transition-transform duration-300 ease-in-out ".concat(
                i ? "translate-y-0" : "-translate-y-full"
              ),
            children: (0, t.jsxs)("div", {
              className: "pt-20 px-6",
              children: [
                (0, t.jsx)("div", {
                  className: "mb-8",
                  children: (0, t.jsx)(f, {
                    to: "#hero",
                    onClick: n,
                    children: (0, t.jsx)(b.default, {
                      src: "/images/Logo_ULTRATECH_HorizontalRGB.png",
                      alt: "Ultratech Sistemas",
                      width: 160,
                      height: 40,
                      priority: !0,
                      quality: 90,
                      sizes: "160px",
                    }),
                  }),
                }),
                (0, t.jsxs)("nav", {
                  className: "flex flex-col space-y-6",
                  children: [
                    (0, t.jsx)(f, {
                      to: "#beneficios",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Benefícios",
                    }),
                    (0, t.jsx)(f, {
                      to: "#servicos",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Serviços",
                    }),
                    (0, t.jsx)(f, {
                      to: "#servicos-eletricos",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Engenharia Elétrica",
                    }),
                    (0, t.jsx)(f, {
                      to: "#projetos",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Projetos",
                    }),
                    (0, t.jsx)(f, {
                      to: "#valores",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Valores",
                    }),
                    (0, t.jsx)(f, {
                      to: "#sobre",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Sobre",
                    }),
                    (0, t.jsx)(f, {
                      to: "#cursos",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Cursos",
                    }),
                    (0, t.jsx)(f, {
                      to: "#planos",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Planos",
                    }),
                    (0, t.jsx)(f, {
                      to: "#formulario",
                      onClick: n,
                      className:
                        "text-gray-800 dark:text-[hsl(var(--fg))] text-lg font-medium hover:text-orange-400 transition",
                      children: "Contato",
                    }),
                  ],
                }),
              ],
            }),
          }),
          i &&
            (0, t.jsx)("div", {
              className: "lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30",
              onClick: n,
              onKeyDown: (e) => {
                "Escape" === e.key && n();
              },
              role: "button",
              tabIndex: 0,
              "aria-label": "Close mobile menu",
            }),
        ],
      });
    }
    var v = e.i(16632);
    function y(e) {
      let { onOpenPricePopup: a } = e,
        r = [
          { id: 1, url: "/images/hero1.webp", alt: "Painéis solares" },
          { id: 2, url: "/images/hero2.webp", alt: "Mulheres energia solar" },
          { id: 3, url: "/images/hero3.webp", alt: "Equipe de engenharia" },
        ],
        [o, i] = (0, s.useState)(0);
      return (
        (0, s.useEffect)(() => {
          let e = setInterval(() => i((e) => (e + 1) % r.length), 6e3);
          return () => clearInterval(e);
        }, [r.length]),
        (0, t.jsxs)("section", {
          className: "relative h-screen w-full overflow-hidden",
          id: "hero",
          children: [
            r.map((e, a) =>
              (0, t.jsxs)(
                "div",
                {
                  className: "absolute inset-0 transition-opacity duration-1000 ".concat(
                    a === o ? "opacity-100" : "opacity-0"
                  ),
                  children: [
                    (0, t.jsx)(b.default, {
                      src: e.url,
                      alt: e.alt,
                      fill: !0,
                      className: "object-cover",
                      priority: 0 === a,
                      quality: 85,
                      sizes: "100vw",
                    }),
                    (0, t.jsx)("div", { className: "absolute inset-0 bg-black/50" }),
                  ],
                },
                e.id
              )
            ),
            (0, t.jsxs)("div", {
              className:
                "relative z-10 flex flex-col items-center justify-center h-full text-center px-6",
              children: [
                (0, t.jsx)("h1", {
                  className: "text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight",
                  children:
                    "Engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor",
                }),
                (0, t.jsx)("p", {
                  className: "mt-6 text-lg md:text-xl text-gray-200 max-w-3xl leading-relaxed",
                  children:
                    "Consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e a segurança dos seus projetos.",
                }),
                (0, t.jsxs)("div", {
                  className: "mt-8 flex flex-col sm:flex-row gap-4 justify-center",
                  children: [
                    (0, t.jsx)("button", {
                      onClick: a,
                      className:
                        "bg-orange-600 text-white px-6 py-3 rounded-lg shadow hover:bg-orange-700 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer",
                      children: "Para Instaladores",
                    }),
                    (0, t.jsx)("button", {
                      onClick: a,
                      className:
                        "bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 transition cursor-pointer",
                      children: "Para Empresas",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-300",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, t.jsx)(v.CheckCircle, { className: "w-5 h-5 text-green-400" }),
                        (0, t.jsx)("span", { children: "CREA Ativo" }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, t.jsx)(v.CheckCircle, { className: "w-5 h-5 text-green-400" }),
                        (0, t.jsx)("span", { children: "ART Disponível" }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, t.jsx)(v.CheckCircle, { className: "w-5 h-5 text-green-400" }),
                        (0, t.jsx)("span", { children: "Homologação Garantida" }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, t.jsx)(v.CheckCircle, { className: "w-5 h-5 text-green-400" }),
                        (0, t.jsx)("span", { children: "Suporte Técnico" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
      );
    }
    function N() {
      return (0, t.jsx)("section", {
        id: "beneficios",
        className: "py-20 bg-white text-center",
        children: (0, t.jsxs)("div", {
          className: "max-w-6xl mx-auto px-6",
          children: [
            (0, t.jsx)("h2", {
              className: "text-3xl font-bold text-gray-800 mb-4",
              children: "Por que Escolher a Ultratech?",
            }),
            (0, t.jsx)("p", {
              className: "text-lg text-gray-600 mb-12 max-w-3xl mx-auto",
              children:
                "Somos especialistas em engenharia para o setor de energia solar e elétrica, oferecendo soluções técnicas que aceleram seus projetos e garantem conformidade.",
            }),
            (0, t.jsxs)("div", {
              className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8",
              children: [
                (0, t.jsxs)("div", {
                  className: "bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-4xl mb-4", children: "⚡" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-blue-600 text-lg mb-2",
                      children: "Homologação Ágil",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-600 text-sm",
                      children:
                        "Processo rápido junto às concessionárias, sem burocracias desnecessárias.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "bg-orange-50 p-6 rounded-lg shadow hover:shadow-md",
                  children: [
                    (0, t.jsx)("div", { className: "text-4xl mb-4", children: "📑" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-orange-800 text-lg mb-2",
                      children: "Conformidade Total",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-600 text-sm",
                      children:
                        "Projetos em conformidade com normas ANEEL e ABNT, garantindo aprovação.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "bg-green-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-4xl mb-4", children: "🤝" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-green-800 text-lg mb-2",
                      children: "Suporte Especializado",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-600 text-sm",
                      children: "Apoio técnico completo para instaladores e empresas parceiras.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "bg-purple-50 p-6 rounded-lg shadow hover:shadow-md transition-shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-4xl mb-4", children: "💰" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-purple-600 text-lg mb-2",
                      children: "Eficiência Energética",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-gray-600 text-sm",
                      children:
                        "Redução de custos e aumento da eficiência energética dos projetos.",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    function w() {
      return (0, t.jsxs)("section", {
        id: "servicos",
        className: "py-20 bg-gray-50",
        itemScope: !0,
        itemType: "https://schema.org/Service",
        children: [
          (0, t.jsxs)("div", {
            className: "max-w-6xl mx-auto px-6 text-center",
            children: [
              (0, t.jsx)("h2", {
                className: "text-3xl font-bold text-gray-800 mb-4",
                itemProp: "name",
                children: "Nossos Serviços",
              }),
              (0, t.jsx)("p", {
                className: "text-lg text-gray-600 mb-12 max-w-3xl mx-auto",
                itemProp: "description",
                children:
                  "Soluções técnicas especializadas para diferentes perfis de clientes no setor energético.",
              }),
              (0, t.jsxs)("div", {
                className: "mb-16",
                children: [
                  (0, t.jsxs)("div", {
                    className: "bg-blue-700 text-white p-6 rounded-t-lg",
                    children: [
                      (0, t.jsx)("h3", {
                        className: "text-2xl font-bold mb-2",
                        children: "🏢 Para Empresas",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-white",
                        children: "Soluções completas para empresas do setor energético",
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "bg-white p-8 rounded-b-lg shadow-lg",
                    children: (0, t.jsxs)("div", {
                      className: "grid md:grid-cols-3 gap-8 text-left",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-blue-600",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-blue-800 text-lg mb-3",
                              children: "Projetos de Usinas Fotovoltaicas",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Dimensionamento técnico" }),
                                (0, t.jsx)("li", { children: "• Análise de viabilidade" }),
                                (0, t.jsx)("li", { children: "• Projeto executivo completo" }),
                                (0, t.jsx)("li", { children: "• Homologação ANEEL" }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-orange-500",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-orange-700 text-lg mb-3",
                              children: "Eficiência Energética",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Auditoria energética" }),
                                (0, t.jsx)("li", { children: "• Redução de custos" }),
                                (0, t.jsx)("li", { children: "• Otimização de sistemas" }),
                                (0, t.jsx)("li", { children: "• Monitoramento de performance" }),
                                (0, t.jsx)("li", { children: "• Termografia" }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-green-500",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-green-700 text-lg mb-3",
                              children: "Engenharia Elétrica",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Projetos industriais" }),
                                (0, t.jsx)("li", { children: "• Instalações prediais" }),
                                (0, t.jsx)("li", { children: "• Laudos técnicos" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsxs)("div", {
                    className: "p-6 rounded-t-lg bg-orange-600 text-white",
                    children: [
                      (0, t.jsx)("h3", {
                        className: "text-2xl font-bold mb-2",
                        children: "🔧 Para Instaladores",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-orange-100",
                        children: "Suporte técnico especializado para profissionais",
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "bg-white p-8 rounded-b-lg shadow-lg",
                    children: (0, t.jsxs)("div", {
                      className: "grid md:grid-cols-3 gap-8 text-left",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-orange-500",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-[hsl(var(--brand-700))] text-lg mb-3",
                              children: "Projetos e ART",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Projetos sob demanda" }),
                                (0, t.jsx)("li", { children: "• Emissão de ART" }),
                                (0, t.jsx)("li", { children: "• Documentação técnica" }),
                                (0, t.jsx)("li", { children: "• Aprovação CREA" }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-blue-600",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-blue-600 text-lg mb-3",
                              children: "Homologação",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Processo junto à concessionária" }),
                                (0, t.jsx)("li", { children: "• Documentação completa" }),
                                (0, t.jsx)("li", { children: "• Acompanhamento de status" }),
                                (0, t.jsx)("li", { children: "• Resolução de pendências" }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "p-6 border-l-4 border-green-500",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "font-semibold text-green-700 text-lg mb-3",
                              children: "Suporte Técnico",
                            }),
                            (0, t.jsxs)("ul", {
                              className: "text-gray-600 text-sm space-y-2",
                              children: [
                                (0, t.jsx)("li", { children: "• Consultoria especializada" }),
                                (0, t.jsx)("li", { children: "• Resolução de problemas" }),
                                (0, t.jsx)("li", { children: "• Treinamento técnico" }),
                                (0, t.jsx)("li", { children: "• Acompanhamento pós-instalação" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Service",
                name: "Serviços de Engenharia Elétrica e Energia Solar",
                description:
                  "Soluções técnicas especializadas para diferentes perfis de clientes no setor energético",
                provider: {
                  "@type": "Organization",
                  name: "Ultratech Sistemas",
                  url: "https://ultratechsistemas.com.br",
                },
                areaServed: { "@type": "Place", name: "Rio Grande do Sul e Santa Catarina" },
                serviceType: [
                  "Projetos de Energia Solar Fotovoltaica",
                  "Laudo e Inspeção de SPDA",
                  "Engenharia Elétrica Industrial",
                  "Termografia Elétrica",
                  "Consultoria Técnica",
                ],
                offers: {
                  "@type": "Offer",
                  description: "Serviços especializados em energia solar e engenharia elétrica",
                  areaServed: "Rio Grande do Sul e Santa Catarina",
                },
              }),
            },
          }),
        ],
      });
    }
    var k = e.i(74243);
    function S() {
      return (0, t.jsxs)("section", {
        id: "servicos-eletricos",
        className: "py-20 bg-gradient-to-br from-blue-50 to-indigo-100",
        children: [
          (0, t.jsxs)("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [
              (0, t.jsxs)("div", {
                className: "text-center mb-16",
                children: [
                  (0, t.jsx)("h2", {
                    className: "text-4xl md:text-5xl font-bold text-gray-800 mb-6",
                    children: "Segurança e Confiabilidade em Instalações Elétricas",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed",
                    children:
                      "Nosso engenheiro especializado elabora projetos e laudos técnicos que garantem conformidade com as normas vigentes (ABNT, NBR, NR-10 e NBR-5419), assegurando eficiência, proteção patrimonial e segurança de pessoas.",
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "bg-white rounded-xl p-8 shadow-lg mb-12 max-w-4xl mx-auto",
                children: (0, t.jsxs)("div", {
                  className: "text-center",
                  children: [
                    (0, t.jsx)("div", { className: "text-4xl mb-4", children: "⚡" }),
                    (0, t.jsx)("h3", {
                      className: "text-2xl font-semibold text-blue-800 mb-4",
                      children: "Soluções Completas em Engenharia Elétrica",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-lg text-gray-600 leading-relaxed",
                      children:
                        "A Ultratech Sistemas oferece soluções completas em engenharia elétrica, desde o projeto até a inspeção, com foco na prevenção de riscos e conformidade normativa. Nossos serviços atendem empresas, indústrias e condomínios, garantindo segurança e eficiência energética.",
                    }),
                  ],
                }),
              }),
              (0, t.jsxs)("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12",
                children: [
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/spda-aterramento",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-yellow-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/spda.webp",
                        alt: "SPDA - Sistema de Proteção contra Descargas Atmosféricas",
                        width: 400,
                        height: 192,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-yellow-600 transition-colors",
                        itemProp: "name",
                        children: "SPDA – Sistema de Proteção contra Descargas Atmosféricas",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Inspeção, laudos e projetos completos conforme NBR 5419, assegurando máxima proteção contra raios e descargas atmosféricas.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-yellow-600 font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "w-2 h-2 bg-yellow-500 rounded-full mr-2",
                          }),
                          "NBR 5419 | Proteção Total",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 text-yellow-600 text-sm font-medium group-hover:text-yellow-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/projetos-eletricos-industriais",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/projetos.webp",
                        alt: "Projetos de Instalações Elétricas",
                        width: 400,
                        height: 192,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors",
                        itemProp: "name",
                        children: "Projetos de Instalações Elétricas",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Dimensionamento e adequação de redes elétricas em baixa e média tensão, garantindo eficiência energética e segurança operacional.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-blue-600 font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "w-2 h-2 bg-blue-500 rounded-full mr-2",
                          }),
                          "Baixa e Média Tensão",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 text-blue-600 text-sm font-medium group-hover:text-blue-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/aterramento",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/aterramento.webp",
                        alt: "Aterramento e DPS",
                        width: 400,
                        height: 192,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-green-600 transition-colors",
                        itemProp: "name",
                        children: "Aterramento e DPS",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Estudo e execução de sistemas de aterramento e dispositivos de proteção contra surtos elétricos para máxima segurança.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-green-600 font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "w-2 h-2 bg-green-500 rounded-full mr-2",
                          }),
                          "Proteção contra Surtos",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 text-green-600 text-sm font-medium group-hover:text-green-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/projetos-fotovoltaicos",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-purple-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/index-874x534.webp",
                        alt: "Projetos Fotovoltaicos",
                        width: 874,
                        height: 534,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors",
                        itemProp: "name",
                        children: "Projetos Fotovoltaicos",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Projetos completos de sistemas fotovoltaicos para geração de energia solar.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-purple-600 font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "w-2 h-2 bg-purple-500 rounded-full mr-2",
                          }),
                          "Energia Solar Fotovoltaica",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 text-purple-600 text-sm font-medium group-hover:text-purple-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/termografia-eletrica",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-red-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/termografia.webp",
                        alt: "Termografia Elétrica",
                        width: 400,
                        height: 192,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-red-600 transition-colors",
                        itemProp: "name",
                        children: "Termografia Elétrica",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Diagnóstico preventivo com câmeras infravermelhas para identificar pontos de aquecimento e evitar falhas elétricas.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-red-600 font-medium",
                        children: [
                          (0, t.jsx)("span", { className: "w-2 h-2 bg-red-500 rounded-full mr-2" }),
                          "Diagnóstico Preventivo",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className: "mt-4 text-red-600 text-sm font-medium group-hover:text-red-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                  (0, t.jsxs)(k.default, {
                    href: "/servicos/laudos-engenharia-eletrica",
                    className:
                      "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-indigo-500 hover:scale-105 group",
                    itemScope: !0,
                    itemType: "https://schema.org/Service",
                    children: [
                      (0, t.jsx)(b.default, {
                        src: "/images/laudos.webp",
                        alt: "Laudos de Engenharia Elétrica em Geral",
                        width: 400,
                        height: 192,
                        className: "w-full h-48 object-cover rounded-lg mb-4",
                        itemProp: "image",
                      }),
                      (0, t.jsx)("h4", {
                        className:
                          "text-xl font-semibold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors",
                        itemProp: "name",
                        children: "Laudos de Engenharia Elétrica em Geral",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-600 text-sm leading-relaxed",
                        itemProp: "description",
                        children:
                          "Documentação técnica para comprovação de segurança, exigida em licitações, seguradoras e órgãos fiscalizadores.",
                      }),
                      (0, t.jsxs)("div", {
                        className: "mt-4 flex items-center text-xs text-indigo-600 font-medium",
                        children: [
                          (0, t.jsx)("span", {
                            className: "w-2 h-2 bg-indigo-500 rounded-full mr-2",
                          }),
                          "Documentação Técnica",
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className:
                          "mt-4 text-indigo-600 text-sm font-medium group-hover:text-indigo-700",
                        children: "Saiba mais →",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "bg-white rounded-xl p-8 shadow-lg mb-12",
                children: [
                  (0, t.jsx)("h3", {
                    className: "text-2xl font-bold text-center text-gray-800 mb-8",
                    children: "Nossa Experiência em Números",
                  }),
                  (0, t.jsxs)("div", {
                    className: "grid md:grid-cols-4 gap-6 text-center",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "p-4",
                        children: [
                          (0, t.jsx)("div", {
                            className: "text-3xl font-bold text-blue-600 mb-2",
                            children: "500+",
                          }),
                          (0, t.jsx)("div", {
                            className: "text-sm text-gray-600",
                            children: "Laudos Elétricos Emitidos",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "p-4",
                        children: [
                          (0, t.jsx)("div", {
                            className: "text-3xl font-bold text-green-600 mb-2",
                            children: "100%",
                          }),
                          (0, t.jsx)("div", {
                            className: "text-sm text-gray-600",
                            children: "Conformidade Normativa",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "p-4",
                        children: [
                          (0, t.jsx)("div", {
                            className: "text-3xl font-bold text-orange-600 mb-2",
                            children: "48h",
                          }),
                          (0, t.jsx)("div", {
                            className: "text-sm text-gray-600",
                            children: "Prazo de Entrega",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "p-4",
                        children: [
                          (0, t.jsx)("div", {
                            className: "text-3xl font-bold text-purple-600 mb-2",
                            children: "5+",
                          }),
                          (0, t.jsx)("div", {
                            className: "text-sm text-gray-600",
                            children: "Anos de Experiência",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "text-center",
                children: (0, t.jsxs)("div", {
                  className:
                    "bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white",
                  children: [
                    (0, t.jsx)("h3", {
                      className: "text-2xl font-bold mb-4",
                      children: "Precisa de Laudos ou Projetos Elétricos?",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-blue-100 mb-6 max-w-2xl mx-auto",
                      children:
                        "Nossa equipe de engenheiros especializados está pronta para atender suas necessidades com agilidade, qualidade e conformidade total com as normas vigentes.",
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex flex-col sm:flex-row gap-4 justify-center",
                      children: [
                        (0, t.jsx)("a", {
                          href: "https://wa.me/5554999961487?text=Olá! Preciso solicitar um orçamento para laudos e serviços de engenharia elétrica.",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2",
                          children: "📱 Solicitar Orçamento",
                        }),
                        (0, t.jsx)("a", {
                          href: "https://wa.me/5554999961487?text=Olá! Preciso agendar uma inspeção elétrica.",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2",
                          children: "🔍 Agendar Inspeção",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Service",
                name: "Serviços de Engenharia Elétrica",
                description:
                  "Soluções completas em engenharia elétrica, desde o projeto até a inspeção, com foco na prevenção de riscos e conformidade normativa.",
                provider: {
                  "@type": "Organization",
                  name: "Ultratech Sistemas",
                  url: "https://ultratechsistemas.com.br",
                },
                areaServed: { "@type": "Place", name: "Rio Grande do Sul e Santa Catarina" },
                serviceType: [
                  "SPDA - Sistema de Proteção contra Descargas Atmosféricas",
                  "Projetos de Instalações Elétricas",
                  "Aterramento e DPS",
                  "Laudos Técnicos e Inspeções Elétricas",
                  "Termografia Elétrica",
                  "Laudos de Engenharia Elétrica",
                ],
                offers: {
                  "@type": "Offer",
                  description:
                    "Serviços especializados em engenharia elétrica para empresas, indústrias e condomínios",
                  areaServed: "Rio Grande do Sul e Santa Catarina",
                },
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Serviços de Engenharia Elétrica",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "SPDA e Aterramento",
                        description:
                          "Sistema de Proteção contra Descargas Atmosféricas conforme NBR 5419",
                        url: "https://ultratechsistemas.com.br/servicos/spda-aterramento",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Projetos Elétricos Industriais",
                        description: "Projetos de instalações elétricas em baixa e média tensão",
                        url: "https://ultratechsistemas.com.br/servicos/projetos-eletricos-industriais",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Laudos Técnicos Elétricos",
                        description:
                          "Inspeções e documentação técnica para comprovação de segurança",
                        url: "https://ultratechsistemas.com.br/servicos/laudos-tecnicos-eletricos",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Termografia Elétrica",
                        description: "Diagnóstico preventivo com câmeras infravermelhas",
                        url: "https://ultratechsistemas.com.br/servicos/termografia-eletrica",
                      },
                    },
                  ],
                },
              }),
            },
          }),
        ],
      });
    }
    function P() {
      return (0, t.jsxs)("section", {
        id: "projetos",
        className: "py-20 bg-white text-center",
        children: [
          (0, t.jsx)("h2", {
            className: "text-3xl font-bold text-gray-800 mb-4",
            children: "Casos de Sucesso",
          }),
          (0, t.jsx)("p", {
            className: "text-lg text-gray-600 mb-12 max-w-3xl mx-auto",
            children: "Projetos realizados com excelência técnica e agilidade na homologação.",
          }),
          (0, t.jsxs)("div", {
            className: "grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6",
            children: [
              (0, t.jsxs)("div", {
                className:
                  "bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/industrial.webp",
                    alt: "Usina Industrial",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-blue-600 text-lg mb-2",
                    children: "Usina Industrial",
                  }),
                  (0, t.jsxs)("p", {
                    className: "text-sm text-gray-600 mb-3",
                    children: [
                      (0, t.jsx)("strong", { children: "74kWp homologado em 30 dias" }),
                      (0, t.jsx)("br", {}),
                      "Caxias do Sul/RS",
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-xs text-gray-500",
                    children: [
                      "✓ Projeto executivo completo",
                      (0, t.jsx)("br", {}),
                      "✓ Homologação RGE Sul",
                      (0, t.jsx)("br", {}),
                      "✓ ART emitida em 48h",
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className:
                  "bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/comercial.webp",
                    alt: "Comercial",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-orange-600 text-lg mb-2",
                    children: "Comercial",
                  }),
                  (0, t.jsxs)("p", {
                    className: "text-sm text-gray-600 mb-3",
                    children: [
                      (0, t.jsx)("strong", { children: "23,59kWp homologado em 20 dias" }),
                      (0, t.jsx)("br", {}),
                      "Caxias do Sul/RS",
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-xs text-gray-500",
                    children: [
                      "✓ Eficiência energética otimizada",
                      (0, t.jsx)("br", {}),
                      "✓ Homologação RGE-SUL",
                      (0, t.jsx)("br", {}),
                      "✓ Suporte técnico contínuo",
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className:
                  "bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow hover:shadow-lg transition-shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/residencial.webp",
                    alt: "Residencial",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-green-600 text-lg mb-2",
                    children: "Residencial",
                  }),
                  (0, t.jsxs)("p", {
                    className: "text-sm text-gray-600 mb-3",
                    children: [
                      (0, t.jsx)("strong", { children: "25kWp homologado em 8 dias" }),
                      (0, t.jsx)("br", {}),
                      "Quarai/RS",
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-xs text-gray-500",
                    children: [
                      "✓ Projeto personalizado",
                      (0, t.jsx)("br", {}),
                      "✓ Homologação RGE Sul",
                      (0, t.jsx)("br", {}),
                      "✓ Instalação supervisionada",
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "mt-12 bg-gray-50 p-8 rounded-lg max-w-4xl mx-auto",
            children: [
              (0, t.jsx)("h3", {
                className: "text-xl font-semibold text-gray-800 mb-4",
                children: "Nossos Números",
              }),
              (0, t.jsxs)("div", {
                className: "grid md:grid-cols-4 gap-6 text-center",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-3xl font-bold text-blue-600",
                        children: "1500+",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-600",
                        children: "Projetos Homologados",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-3xl font-bold text-orange-600",
                        children: "98%",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-600",
                        children: "Taxa de Aprovação",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-3xl font-bold text-green-600",
                        children: "15",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-600",
                        children: "Dias Média Homologação",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("div", {
                        className: "text-3xl font-bold text-purple-500",
                        children: "24h",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-600",
                        children: "Emissão de ART",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    function C() {
      return (0, t.jsx)("section", {
        id: "valores",
        className: "py-20 bg-gradient-to-br from-green-50 to-blue-50",
        children: (0, t.jsxs)("div", {
          className: "max-w-7xl mx-auto px-6",
          children: [
            (0, t.jsxs)("div", {
              className: "text-center mb-16",
              children: [
                (0, t.jsx)("h2", {
                  className: "text-4xl md:text-5xl font-bold text-gray-800 mb-6",
                  children: "Nossos Valores, Missão e Visão",
                }),
                (0, t.jsx)("p", {
                  className: "text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed",
                  children:
                    "A Ultratech Sistemas está comprometida com a excelência, sustentabilidade e inovação em cada projeto de energia solar e engenharia elétrica.",
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "grid lg:grid-cols-3 gap-8",
              children: [
                (0, t.jsxs)("div", {
                  className:
                    "bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "text-center mb-6",
                      children: [
                        (0, t.jsx)("div", { className: "text-5xl mb-4", children: "🎯" }),
                        (0, t.jsx)("h3", {
                          className: "text-2xl font-bold text-gray-800 mb-4",
                          children: "Nossos Valores",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "space-y-4",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3 p-3 bg-green-50 rounded-lg",
                          children: [
                            (0, t.jsx)("div", { className: "w-3 h-3 bg-green-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "font-semibold text-gray-800",
                              children: "Sustentabilidade",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3 p-3 bg-blue-50 rounded-lg",
                          children: [
                            (0, t.jsx)("div", { className: "w-3 h-3 bg-blue-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "font-semibold text-gray-800",
                              children: "Economia",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3 p-3 bg-purple-50 rounded-lg",
                          children: [
                            (0, t.jsx)("div", { className: "w-3 h-3 bg-purple-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "font-semibold text-gray-800",
                              children: "Qualidade",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3 p-3 bg-orange-50 rounded-lg",
                          children: [
                            (0, t.jsx)("div", { className: "w-3 h-3 bg-orange-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "font-semibold text-gray-800",
                              children: "Eficiência",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3 p-3 bg-indigo-50 rounded-lg",
                          children: [
                            (0, t.jsx)("div", { className: "w-3 h-3 bg-indigo-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "font-semibold text-gray-800",
                              children: "Inovação",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "mt-6 p-4 bg-gray-50 rounded-lg",
                      children: (0, t.jsx)("p", {
                        className: "text-sm text-gray-600 text-center",
                        children:
                          "Estes valores guiam cada decisão e projeto da nossa empresa, garantindo excelência em todos os serviços oferecidos.",
                      }),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "text-center mb-6",
                      children: [
                        (0, t.jsx)("div", { className: "text-5xl mb-4", children: "🚀" }),
                        (0, t.jsx)("h3", {
                          className: "text-2xl font-bold text-gray-800 mb-4",
                          children: "Nossa Missão",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "bg-gradient-to-br from-green-100 to-blue-100 p-6 rounded-lg mb-6",
                      children: (0, t.jsx)("p", {
                        className: "text-gray-700 leading-relaxed text-center font-medium",
                        children:
                          "“Fornecer aos nossos clientes soluções de energia solar eficientes e econômicas, que contribuam para a preservação do meio ambiente.”",
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Soluções eficientes e econômicas",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Preservação do meio ambiente",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Foco no cliente e sustentabilidade",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className:
                    "bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "text-center mb-6",
                      children: [
                        (0, t.jsx)("div", { className: "text-5xl mb-4", children: "👁️" }),
                        (0, t.jsx)("h3", {
                          className: "text-2xl font-bold text-gray-800 mb-4",
                          children: "Nossa Visão",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "bg-gradient-to-br from-blue-100 to-indigo-100 p-6 rounded-lg mb-6",
                      children: (0, t.jsx)("p", {
                        className: "text-gray-700 leading-relaxed text-center font-medium",
                        children:
                          "“Ser a líder no mercado de energia solar no Brasil, fornecendo soluções inovadoras e sustentáveis para nossos clientes.”",
                      }),
                    }),
                    (0, t.jsxs)("div", {
                      className: "space-y-3",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Liderança no mercado brasileiro",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Soluções inovadoras e sustentáveis",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
                            (0, t.jsx)("span", {
                              className: "text-sm text-gray-600",
                              children: "Excelência em atendimento",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className:
                "mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white text-center",
              children: [
                (0, t.jsx)("h3", {
                  className: "text-2xl font-bold mb-4",
                  children: "Nosso Compromisso com Você",
                }),
                (0, t.jsx)("p", {
                  className: "text-green-100 mb-6 max-w-3xl mx-auto",
                  children:
                    "A cada projeto, aplicamos nossos valores fundamentais para garantir que você receba soluções de energia solar que não apenas atendem suas necessidades, mas também contribuem para um futuro mais sustentável e econômico.",
                }),
                (0, t.jsxs)("div", {
                  className: "grid md:grid-cols-3 gap-6 mt-8",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "bg-white/10 backdrop-blur-sm rounded-lg p-4",
                      children: [
                        (0, t.jsx)("div", { className: "text-2xl mb-2", children: "🌱" }),
                        (0, t.jsx)("h4", {
                          className: "font-semibold mb-2",
                          children: "Sustentabilidade",
                        }),
                        (0, t.jsx)("p", {
                          className: "text-sm text-green-100",
                          children: "Cada projeto contribui para um futuro mais verde",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "bg-white/10 backdrop-blur-sm rounded-lg p-4",
                      children: [
                        (0, t.jsx)("div", { className: "text-2xl mb-2", children: "💰" }),
                        (0, t.jsx)("h4", { className: "font-semibold mb-2", children: "Economia" }),
                        (0, t.jsx)("p", {
                          className: "text-sm text-green-100",
                          children: "Redução significativa nos custos energéticos",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "bg-white/10 backdrop-blur-sm rounded-lg p-4",
                      children: [
                        (0, t.jsx)("div", { className: "text-2xl mb-2", children: "⭐" }),
                        (0, t.jsx)("h4", {
                          className: "font-semibold mb-2",
                          children: "Qualidade",
                        }),
                        (0, t.jsx)("p", {
                          className: "text-sm text-green-100",
                          children: "Excelência técnica em cada detalhe do projeto",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    function E() {
      return (0, t.jsx)("section", {
        id: "sobre",
        className: "py-20 bg-gray-50 text-center",
        children: (0, t.jsxs)("div", {
          className: "max-w-5xl mx-auto px-6",
          children: [
            (0, t.jsx)("h2", {
              className: "text-3xl font-bold text-gray-800 mb-4",
              children: "Quem Somos",
            }),
            (0, t.jsxs)("p", {
              className: "text-lg text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed",
              children: [
                "A ",
                (0, t.jsx)("span", {
                  className: "font-semibold text-blue-600",
                  children: "Ultratech Sistemas",
                }),
                " é uma empresa de engenharia especializada em energia solar e elétrica, focada em",
                (0, t.jsx)("span", {
                  className: "font-semibold",
                  children: " integradores e empresas do setor energético",
                }),
                ". Com mais de 5 anos de experiência, oferecemos consultoria técnica, ART, homologação junto às concessionárias e soluções sob medida para aumentar a eficiência e segurança dos seus projetos.",
              ],
            }),
            (0, t.jsxs)("div", {
              className: "grid md:grid-cols-3 gap-8 mb-12",
              children: [
                (0, t.jsxs)("div", {
                  className: "bg-white p-6 rounded-lg shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-3xl mb-4", children: "🎓" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-blue-600 mb-2",
                      children: "Experiência Técnica",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-sm text-gray-600",
                      children:
                        "Engenheiro eletricista registrado no CREA e CFT com conhecimento em energia solar e elétrica.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "bg-white p-6 rounded-lg shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-3xl mb-4", children: "⚡" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-orange-600 mb-2",
                      children: "Agilidade",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-sm text-gray-600",
                      children:
                        "Processos otimizados para homologação rápida e emissão de ART em até 24h.",
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "bg-white p-6 rounded-lg shadow",
                  children: [
                    (0, t.jsx)("div", { className: "text-3xl mb-4", children: "🤝" }),
                    (0, t.jsx)("h3", {
                      className: "font-semibold text-green-600 mb-2",
                      children: "Parceria",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-sm text-gray-600",
                      children:
                        "Relacionamento de longo prazo com instaladores e empresas do setor.",
                    }),
                  ],
                }),
              ],
            }),
            (0, t.jsx)("div", {
              className: "flex justify-center w-full max-w-3xl mx-auto",
              children: (0, t.jsx)("div", {
                className: "w-full aspect-video rounded-lg shadow overflow-hidden",
                children: (0, t.jsxs)("video", {
                  className: "w-full h-full object-cover",
                  autoPlay: !0,
                  muted: !0,
                  loop: !0,
                  playsInline: !0,
                  preload: "none",
                  poster: "/images/logoUltratechAzul.jpeg",
                  "aria-label":
                    "Vídeo promocional sobre os serviços da Ultratech Sistemas em energia solar",
                  children: [
                    (0, t.jsx)("source", {
                      src: "/video/videoEnergiasolar.mp4",
                      type: "video/mp4",
                    }),
                    (0, t.jsx)("track", {
                      kind: "captions",
                      src: "/video/captions-energia-solar.vtt",
                      srcLang: "pt-BR",
                      label: "Legendas em Português",
                      default: !0,
                    }),
                    "Seu navegador não suporta vídeo HTML5.",
                  ],
                }),
              }),
            }),
          ],
        }),
      });
    }
    var A = e.i(16528);
    let R = (0, A.default)("external-link", [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }],
      ]),
      I = (0, A.default)("clock", [
        ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ]),
      T = (0, A.default)("zap", [
        [
          "path",
          {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db",
          },
        ],
      ]);
    function L(e) {
      let { className: a = "" } = e,
        [r, o] = (0, s.useState)(0),
        [i, l] = (0, s.useState)(!1),
        [n, c] = (0, s.useState)("promo"),
        [d, m] = (0, s.useState)(!0);
      ((0, s.useEffect)(() => {
        let e = localStorage.getItem("course1-timer"),
          a = localStorage.getItem("course1-state");
        if (e && a) {
          let t =
            parseInt(e) -
            Math.floor((Date.now() - parseInt(localStorage.getItem("course1-start") || "0")) / 1e3);
          t > 0 ? (o(t), c(a)) : (c("expired"), l(!0));
        } else (o(300), c("promo"), localStorage.setItem("course1-start", Date.now().toString()));
        m(!1);
      }, []),
        (0, s.useEffect)(() => {
          if (r <= 0 || i) return;
          let e = setInterval(() => {
            o((a) => {
              let t = a - 1;
              if (t <= 0) {
                if ("promo" === n)
                  return (
                    c("normal"),
                    o(600),
                    localStorage.setItem("course1-state", "normal"),
                    localStorage.setItem("course1-start", Date.now().toString()),
                    600
                  );
                else if ("normal" === n)
                  return (
                    c("expired"),
                    l(!0),
                    localStorage.setItem("course1-state", "expired"),
                    clearInterval(e),
                    0
                  );
              }
              return (localStorage.setItem("course1-timer", t.toString()), t);
            });
          }, 1e3);
          return () => clearInterval(e);
        }, [r, n, i]));
      let x = (() => {
        switch (n) {
          case "promo":
            return {
              title: "Descomplicando Energia Solar",
              price: "R$ 297,00",
              installment: "12x de R$ 30,72",
              link: "https://go.hotmart.com/B102025019G",
              description:
                "Guia prático e fácil para entender e aproveitar os benefícios da energia solar",
              features: [
                "Como funciona a energia solar",
                "Quanto custa e como economizar",
                "Economia de até 90% na conta",
                "Sistemas ideais para casa/negócio",
                "Tudo explicado de forma simples",
              ],
              bgColor: "from-red-50 to-orange-100 dark:from-red-900/20 dark:to-orange-800/20",
              titleColor: "text-red-800 dark:text-red-400",
              priceColor: "text-red-600 dark:text-red-400",
              badge: "🔥 PROMOÇÃO LIMITADA",
              badgeColor: "bg-red-500 text-white",
            };
          case "normal":
            return {
              title: "Energia Solar",
              price: "R$ 497,00",
              installment: "12x de R$ 51,42",
              link: "https://go.hotmart.com/F102025380M",
              description: "Curso completo sobre projetos e instalações de energia solar",
              features: [
                "Dimensionamento técnico",
                "Análise de viabilidade",
                "Softwares especializados",
                "Normas ABNT e ANEEL",
                "Homologação de projetos",
              ],
              bgColor: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
              titleColor: "text-blue-800 dark:text-blue-400",
              priceColor: "text-blue-600 dark:text-blue-400",
              badge: "⚡ OFERTA ESPECIAL",
              badgeColor: "bg-blue-500 text-white",
            };
          default:
            return {
              title: "Curso Indisponível",
              price: "R$ --,--",
              installment: "Temporariamente fora",
              link: "#",
              description: "Este curso está temporariamente indisponível",
              features: [
                "Volte mais tarde",
                "Outros cursos disponíveis",
                "Contate-nos para mais informações",
              ],
              bgColor: "from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20",
              titleColor: "text-gray-800 dark:text-gray-400",
              priceColor: "text-gray-600 dark:text-gray-400",
              badge: "⏰ OFERTA ESGOTADA",
              badgeColor: "bg-gray-500 text-white",
            };
        }
      })();
      return d
        ? (0, t.jsx)("div", {
            className:
              "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 p-8 rounded-xl shadow-lg ".concat(
                a
              ),
            children: (0, t.jsxs)("div", {
              className: "animate-pulse",
              children: [
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsx)("div", { className: "h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3" }),
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsxs)("div", {
                  className: "space-y-2 mb-6",
                  children: [
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                  ],
                }),
                (0, t.jsx)("div", { className: "h-10 bg-gray-300 dark:bg-gray-600 rounded" }),
              ],
            }),
          })
        : (0, t.jsxs)("div", {
            className: "bg-gradient-to-br "
              .concat(
                x.bgColor,
                " p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 "
              )
              .concat(a, " ")
              .concat(i ? "opacity-60" : ""),
            children: [
              (0, t.jsx)("div", {
                className: "inline-block ".concat(
                  x.badgeColor,
                  " text-xs font-bold px-3 py-1 rounded-full mb-4 animate-pulse"
                ),
                children: x.badge,
              }),
              (0, t.jsx)("div", { className: "text-4xl mb-4", children: "📚" }),
              (0, t.jsx)("h3", {
                className: "text-xl font-bold ".concat(x.titleColor, " mb-3"),
                children: x.title,
              }),
              (0, t.jsx)("p", {
                className: "text-gray-600 dark:text-gray-300 text-sm mb-4",
                children: x.description,
              }),
              (0, t.jsx)("ul", {
                className: "text-left text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6",
                children: x.features.map((e, a) => (0, t.jsxs)("li", { children: ["• ", e] }, a)),
              }),
              !i &&
                (0, t.jsxs)("div", {
                  className:
                    "mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-orange-300 dark:border-orange-600",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center justify-center gap-2 mb-2",
                      children: [
                        (0, t.jsx)(I, { className: "w-5 h-5 text-orange-500" }),
                        (0, t.jsx)("span", {
                          className: "text-sm font-medium text-gray-700 dark:text-gray-300",
                          children: "Oferta termina em:",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "text-2xl font-bold text-orange-600 dark:text-orange-400 text-center",
                      children: ((e) => {
                        let a = Math.floor(e / 60);
                        return ""
                          .concat(a.toString().padStart(2, "0"), ":")
                          .concat((e % 60).toString().padStart(2, "0"));
                      })(r),
                    }),
                  ],
                }),
              (0, t.jsxs)("div", {
                className: "flex justify-between items-center mb-6",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("span", {
                        className: "text-2xl font-bold ".concat(x.priceColor),
                        children: x.price,
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-500 dark:text-gray-400",
                        children: x.installment,
                      }),
                    ],
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "40h",
                  }),
                ],
              }),
              i
                ? (0, t.jsx)("button", {
                    disabled: !0,
                    className:
                      "w-full bg-gray-400 text-gray-600 font-bold py-3 px-6 rounded-lg cursor-not-allowed",
                    children: "Oferta Esgotada",
                  })
                : (0, t.jsxs)("button", {
                    onClick: () => window.open(x.link, "_blank", "noopener,noreferrer"),
                    className: "w-full ".concat(
                      "promo" === n
                        ? "bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                        : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
                      " text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
                    ),
                    children: [
                      (0, t.jsx)(T, { className: "w-5 h-5" }),
                      "promo" === n ? "Garantir Promoção" : "Acessar Curso",
                      (0, t.jsx)(R, { className: "w-4 h-4" }),
                    ],
                  }),
              (0, t.jsx)("p", {
                className: "text-xs text-gray-500 dark:text-gray-400 text-center mt-3",
                children: "Produto independente - não afiliado à Ultratech Sistemas",
              }),
            ],
          });
    }
    function O(e) {
      let { className: a = "" } = e,
        [r, o] = (0, s.useState)(0),
        [i, l] = (0, s.useState)(!1),
        [n, c] = (0, s.useState)("promo"),
        [d, m] = (0, s.useState)(!0);
      ((0, s.useEffect)(() => {
        let e = localStorage.getItem("course2-timer"),
          a = localStorage.getItem("course2-state");
        if (e && a) {
          let t =
            parseInt(e) -
            Math.floor((Date.now() - parseInt(localStorage.getItem("course2-start") || "0")) / 1e3);
          t > 0 ? (o(t), c(a)) : (c("expired"), l(!0));
        } else (o(300), c("promo"), localStorage.setItem("course2-start", Date.now().toString()));
        m(!1);
      }, []),
        (0, s.useEffect)(() => {
          if (r <= 0 || i) return;
          let e = setInterval(() => {
            o((a) => {
              let t = a - 1;
              if (t <= 0) {
                if ("promo" === n)
                  return (
                    c("normal"),
                    o(600),
                    localStorage.setItem("course2-state", "normal"),
                    localStorage.setItem("course2-start", Date.now().toString()),
                    600
                  );
                else if ("normal" === n)
                  return (
                    c("expired"),
                    l(!0),
                    localStorage.setItem("course2-state", "expired"),
                    clearInterval(e),
                    0
                  );
              }
              return (localStorage.setItem("course2-timer", t.toString()), t);
            });
          }, 1e3);
          return () => clearInterval(e);
        }, [r, n, i]));
      let x = (() => {
        switch (n) {
          case "promo":
            return {
              title: "Como Lucrar com Laudo de Engenharia Elétrica",
              price: "R$ 49,90",
              installment: "7x de R$ 8,16",
              link: "https://hotmart.com/pt-br/marketplace/produtos/como-lucrar-com-laudo-de-engenharia-eletrica/S92866104S?ref=A102025721G",
              description:
                "Descubra o potencial de lucro nos laudos técnicos em engenharia elétrica com este e-book envolvente",
              features: [
                "Laudos de inspeção elétrica",
                "Laudos de conformidade de aterramento",
                "Laudos de SPDA (proteção contra raios)",
                "Laudos de conformidade fotovoltaica",
                "Automação residencial e predial",
                "Sistemas de iluminação e controle",
              ],
              bgColor: "from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20",
              titleColor: "text-green-800 dark:text-green-400",
              priceColor: "text-green-600 dark:text-green-400",
              badge: "🔥 PROMOÇÃO LIMITADA",
              badgeColor: "bg-green-500 text-white",
            };
          case "normal":
            return {
              title: "Curso Completo A/C Automotivo",
              price: "R$ 99,90",
              installment: "12x de R$ 10,33",
              link: "https://go.hotmart.com/D102025757I",
              description:
                "Dois cursos rápidos, um aprendizado poderoso em ar-condicionado automotivo",
              features: [
                "Manutenção em A/C automotivo",
                "Manutenção elétrica do sistema",
                "Diagnóstico e reparo",
                "Instalação de sistemas",
                "Uso correto de ferramentas",
                "Certificado digital incluso",
              ],
              bgColor: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
              titleColor: "text-blue-800 dark:text-blue-400",
              priceColor: "text-blue-600 dark:text-blue-400",
              badge: "⚡ OFERTA ESPECIAL",
              badgeColor: "bg-blue-500 text-white",
            };
          default:
            return {
              title: "Curso Indisponível",
              price: "R$ --,--",
              installment: "Temporariamente fora",
              link: "#",
              description: "Este curso está temporariamente indisponível",
              features: [
                "Volte mais tarde",
                "Outros cursos disponíveis",
                "Contate-nos para mais informações",
              ],
              bgColor: "from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20",
              titleColor: "text-gray-800 dark:text-gray-400",
              priceColor: "text-gray-600 dark:text-gray-400",
              badge: "⏰ OFERTA ESGOTADA",
              badgeColor: "bg-gray-500 text-white",
            };
        }
      })();
      return d
        ? (0, t.jsx)("div", {
            className:
              "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 p-8 rounded-xl shadow-lg ".concat(
                a
              ),
            children: (0, t.jsxs)("div", {
              className: "animate-pulse",
              children: [
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsx)("div", { className: "h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3" }),
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsxs)("div", {
                  className: "space-y-2 mb-6",
                  children: [
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                  ],
                }),
                (0, t.jsx)("div", { className: "h-10 bg-gray-300 dark:bg-gray-600 rounded" }),
              ],
            }),
          })
        : (0, t.jsxs)("div", {
            className: "bg-gradient-to-br "
              .concat(
                x.bgColor,
                " p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 "
              )
              .concat(a, " ")
              .concat(i ? "opacity-60" : ""),
            children: [
              (0, t.jsx)("div", {
                className: "inline-block ".concat(
                  x.badgeColor,
                  " text-xs font-bold px-3 py-1 rounded-full mb-4 animate-pulse"
                ),
                children: x.badge,
              }),
              (0, t.jsx)("div", { className: "text-4xl mb-4", children: "⚡" }),
              (0, t.jsx)("h3", {
                className: "text-xl font-bold ".concat(x.titleColor, " mb-3"),
                children: x.title,
              }),
              (0, t.jsx)("p", {
                className: "text-gray-600 dark:text-gray-300 text-sm mb-4",
                children: x.description,
              }),
              (0, t.jsx)("ul", {
                className: "text-left text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6",
                children: x.features.map((e, a) => (0, t.jsxs)("li", { children: ["• ", e] }, a)),
              }),
              !i &&
                (0, t.jsxs)("div", {
                  className:
                    "mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-orange-300 dark:border-orange-600",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex items-center justify-center gap-2 mb-2",
                      children: [
                        (0, t.jsx)(I, { className: "w-5 h-5 text-orange-500" }),
                        (0, t.jsx)("span", {
                          className: "text-sm font-medium text-gray-700 dark:text-gray-300",
                          children: "Oferta termina em:",
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className:
                        "text-2xl font-bold text-orange-600 dark:text-orange-400 text-center",
                      children: ((e) => {
                        let a = Math.floor(e / 60);
                        return ""
                          .concat(a.toString().padStart(2, "0"), ":")
                          .concat((e % 60).toString().padStart(2, "0"));
                      })(r),
                    }),
                  ],
                }),
              (0, t.jsxs)("div", {
                className: "flex justify-between items-center mb-6",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("span", {
                        className: "text-2xl font-bold ".concat(x.priceColor),
                        children: x.price,
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-500 dark:text-gray-400",
                        children: x.installment,
                      }),
                    ],
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "promo" === n ? "E-book" : "60h",
                  }),
                ],
              }),
              i
                ? (0, t.jsx)("button", {
                    disabled: !0,
                    className:
                      "w-full bg-gray-400 text-gray-600 font-bold py-3 px-6 rounded-lg cursor-not-allowed",
                    children: "Oferta Esgotada",
                  })
                : (0, t.jsxs)("button", {
                    onClick: () => window.open(x.link, "_blank", "noopener,noreferrer"),
                    className: "w-full ".concat(
                      "promo" === n
                        ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                        : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
                      " text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
                    ),
                    children: [
                      (0, t.jsx)(T, { className: "w-5 h-5" }),
                      "promo" === n ? "Garantir Promoção" : "Acessar Curso",
                      (0, t.jsx)(R, { className: "w-4 h-4" }),
                    ],
                  }),
              (0, t.jsx)("p", {
                className: "text-xs text-gray-500 dark:text-gray-400 text-center mt-3",
                children: "Produto independente - não afiliado à Ultratech Sistemas",
              }),
            ],
          });
    }
    let D = (0, A.default)("users", [
        ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
        ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
        ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
      ]),
      M = (0, A.default)("award", [
        [
          "path",
          {
            d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
            key: "1yiouv",
          },
        ],
        ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
      ]),
      z = (0, A.default)("book-open", [
        ["path", { d: "M12 7v14", key: "1akyts" }],
        [
          "path",
          {
            d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
            key: "ruj8y",
          },
        ],
      ]);
    function F(e) {
      let { className: a = "" } = e,
        [r, o] = (0, s.useState)(!0);
      return ((0, s.useEffect)(() => {
        o(!1);
      }, []),
      r)
        ? (0, t.jsx)("div", {
            className:
              "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 p-8 rounded-xl shadow-lg ".concat(
                a
              ),
            children: (0, t.jsxs)("div", {
              className: "animate-pulse",
              children: [
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsx)("div", { className: "h-6 bg-gray-300 dark:bg-gray-600 rounded mb-3" }),
                (0, t.jsx)("div", { className: "h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4" }),
                (0, t.jsxs)("div", {
                  className: "space-y-2 mb-6",
                  children: [
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                    (0, t.jsx)("div", { className: "h-3 bg-gray-300 dark:bg-gray-600 rounded" }),
                  ],
                }),
                (0, t.jsx)("div", { className: "h-10 bg-gray-300 dark:bg-gray-600 rounded" }),
              ],
            }),
          })
        : (0, t.jsxs)("div", {
            className:
              "bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-800/20 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ".concat(
                a
              ),
            children: [
              (0, t.jsx)("div", {
                className:
                  "inline-block bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 animate-pulse",
                children: "🎯 CURSO OFICIAL COMPLETO",
              }),
              (0, t.jsx)("div", { className: "text-4xl mb-4", children: "🎯" }),
              (0, t.jsx)("h3", {
                className: "text-xl font-bold text-purple-800 dark:text-purple-400 mb-3",
                children: "Treinamento de Vendas de Energia Solar na Prática",
              }),
              (0, t.jsx)("p", {
                className: "text-gray-600 dark:text-gray-300 text-sm mb-4",
                children:
                  "O mais completo Curso para Vendedores de Energia Solar do Brasil. Transforme seu potencial de vendas e domine o mercado.",
              }),
              (0, t.jsxs)("ul", {
                className: "text-left text-sm text-gray-600 dark:text-gray-300 space-y-2 mb-6",
                children: [
                  (0, t.jsx)("li", { children: "• 29 aulas divididas em 3 módulos" }),
                  (0, t.jsx)("li", { children: "• Conceitos básicos de elétrica e energia solar" }),
                  (0, t.jsx)("li", { children: "• Técnicas de vendas eficazes" }),
                  (0, t.jsx)("li", { children: "• Planejamento comercial completo" }),
                  (0, t.jsx)("li", { children: "• Metodologia comprovada por especialistas" }),
                  (0, t.jsx)("li", { children: "• Certificação reconhecida" }),
                ],
              }),
              (0, t.jsx)("div", {
                className:
                  "mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg border-2 border-purple-300 dark:border-purple-600",
                children: (0, t.jsxs)("div", {
                  className: "grid grid-cols-3 gap-4 text-center",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)(z, { className: "w-5 h-5 text-purple-500 mx-auto mb-1" }),
                        (0, t.jsx)("div", {
                          className: "text-lg font-bold text-purple-600 dark:text-purple-400",
                          children: "29",
                        }),
                        (0, t.jsx)("div", {
                          className: "text-xs text-gray-600 dark:text-gray-300",
                          children: "Aulas",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)(D, { className: "w-5 h-5 text-purple-500 mx-auto mb-1" }),
                        (0, t.jsx)("div", {
                          className: "text-lg font-bold text-purple-600 dark:text-purple-400",
                          children: "3",
                        }),
                        (0, t.jsx)("div", {
                          className: "text-xs text-gray-600 dark:text-gray-300",
                          children: "Módulos",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)(M, { className: "w-5 h-5 text-purple-500 mx-auto mb-1" }),
                        (0, t.jsx)("div", {
                          className: "text-lg font-bold text-purple-600 dark:text-purple-400",
                          children: "7+",
                        }),
                        (0, t.jsx)("div", {
                          className: "text-xs text-gray-600 dark:text-gray-300",
                          children: "Anos Exp.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, t.jsxs)("div", {
                className: "flex justify-between items-center mb-6",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("span", {
                        className: "text-2xl font-bold text-purple-600 dark:text-purple-400",
                        children: "R$ 497,00",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-sm text-gray-500 dark:text-gray-400",
                        children: "12x de R$ 49,70",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-xs text-green-600 dark:text-green-400 font-medium",
                        children: "ou R$ 497,00 à vista",
                      }),
                    ],
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "40h",
                  }),
                ],
              }),
              (0, t.jsxs)("button", {
                onClick: () =>
                  window.open(
                    "https://chk.eduzz.com/2443793?a=22372178",
                    "_blank",
                    "noopener,noreferrer"
                  ),
                className:
                  "w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  (0, t.jsx)(T, { className: "w-5 h-5" }),
                  "Garantir Vaga Agora",
                  (0, t.jsx)(R, { className: "w-4 h-4" }),
                ],
              }),
              (0, t.jsx)("p", {
                className: "text-xs text-gray-500 dark:text-gray-400 text-center mt-3",
                children: "Produto independente - não afiliado à Ultratech Sistemas",
              }),
            ],
          });
    }
    function q() {
      return (0, t.jsx)("section", {
        id: "cursos",
        className: "py-20 bg-white dark:bg-gray-800 text-center",
        children: (0, t.jsxs)("div", {
          className: "max-w-6xl mx-auto px-6",
          children: [
            (0, t.jsx)("h2", {
              className: "text-3xl font-bold text-gray-800 dark:text-white mb-4",
              children: "Cursos Ultratech Sistemas",
            }),
            (0, t.jsx)("p", {
              className: "text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto",
              children:
                "Capacitação técnica especializada para profissionais do setor de energia solar e engenharia elétrica.",
            }),
            (0, t.jsxs)("div", {
              className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
              children: [(0, t.jsx)(L, {}), (0, t.jsx)(O, {}), (0, t.jsx)(F, {})],
            }),
            (0, t.jsxs)("div", {
              className:
                "mt-12 bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white",
              children: [
                (0, t.jsx)("h3", {
                  className: "text-2xl font-bold mb-4",
                  children: "Transforme sua Carreira Profissional",
                }),
                (0, t.jsx)("p", {
                  className: "text-blue-100 mb-6 max-w-2xl mx-auto",
                  children:
                    "Invista em conhecimento técnico especializado e se destaque no mercado de energia solar. Nossos cursos são ministrados por engenheiros experientes e incluem certificados válidos.",
                }),
                (0, t.jsxs)("div", {
                  className: "flex flex-col sm:flex-row gap-4 justify-center",
                  children: [
                    (0, t.jsx)(f, {
                      to: "#formulario",
                      className:
                        "bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer",
                      children: "Solicitar Informações",
                    }),
                    (0, t.jsx)("a", {
                      href: "https://wa.me/5554999961487?text=Olá! Gostaria de saber mais sobre os cursos da Ultratech Sistemas.",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer",
                      children: "📱 WhatsApp",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    let B = (0, A.default)("calendar", [
      ["path", { d: "M8 2v4", key: "1cmpym" }],
      ["path", { d: "M16 2v4", key: "4m81vk" }],
      ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
      ["path", { d: "M3 10h18", key: "8toen8" }],
    ]);
    function U(e) {
      let { onToggle: a } = e,
        [r, o] = (0, s.useState)(!1);
      return (0, t.jsxs)("div", {
        className: "flex flex-col items-center gap-6 mb-12",
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-center gap-4",
            children: [
              (0, t.jsx)("span", {
                className: "text-sm font-medium ".concat(
                  r ? "text-gray-500 dark:text-gray-400" : "text-orange-600 dark:text-orange-400"
                ),
                children: "Mensal",
              }),
              (0, t.jsx)("button", {
                onClick: () => {
                  let e = !r;
                  (o(e), a(e));
                },
                className:
                  "relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ".concat(
                    r ? "bg-orange-600" : "bg-gray-300 dark:bg-gray-600"
                  ),
                "aria-label": "Alternar entre mensal e anual",
                children: (0, t.jsx)("span", {
                  className:
                    "inline-block h-6 w-6 transform rounded-full bg-white transition-transform ".concat(
                      r ? "translate-x-7" : "translate-x-1"
                    ),
                }),
              }),
              (0, t.jsx)("span", {
                className: "text-sm font-medium ".concat(
                  r ? "text-orange-600 dark:text-orange-400" : "text-gray-500 dark:text-gray-400"
                ),
                children: "Anual",
              }),
            ],
          }),
          r &&
            (0, t.jsx)("div", {
              className:
                "bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse",
              children: (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  (0, t.jsx)(B, { className: "w-5 h-5" }),
                  (0, t.jsx)("span", {
                    className: "font-bold",
                    children: "10% de desconto no pagamento anual!",
                  }),
                ],
              }),
            }),
        ],
      });
    }
    let _ = (0, A.default)("credit-card", [
        ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
        ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
      ]),
      V = (0, A.default)("smartphone", [
        ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
        ["path", { d: "M12 18h.01", key: "mhygvu" }],
      ]),
      W = (0, A.default)("wallet", [
        [
          "path",
          {
            d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
            key: "18etb6",
          },
        ],
        ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }],
      ]);
    function G() {
      return (0, t.jsxs)("div", {
        className:
          "bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700",
        children: [
          (0, t.jsx)("h3", {
            className: "text-lg font-bold text-gray-800 dark:text-white mb-4 text-center",
            children: "Modalidades de Pagamento",
          }),
          (0, t.jsxs)("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto",
            children: [
              (0, t.jsxs)("div", {
                className: "flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                children: [
                  (0, t.jsx)(_, { className: "w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" }),
                  (0, t.jsx)("span", {
                    className: "text-base font-medium text-gray-700 dark:text-gray-300",
                    children: "Cartão",
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "Crédito/Débito",
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                children: [
                  (0, t.jsx)(V, { className: "w-8 h-8 text-green-600 dark:text-green-400 mb-3" }),
                  (0, t.jsx)("span", {
                    className: "text-base font-medium text-gray-700 dark:text-gray-300",
                    children: "PIX",
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "Instantâneo",
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                children: [
                  (0, t.jsx)(W, { className: "w-8 h-8 text-purple-600 dark:text-purple-400 mb-3" }),
                  (0, t.jsx)("span", {
                    className: "text-base font-medium text-gray-700 dark:text-gray-300",
                    children: "Boleto",
                  }),
                  (0, t.jsx)("span", {
                    className: "text-sm text-gray-500 dark:text-gray-400",
                    children: "Bancário",
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsx)("p", {
            className: "text-xs text-gray-500 dark:text-gray-400 text-center mt-4",
            children: "Todas as modalidades disponíveis com segurança garantida",
          }),
        ],
      });
    }
    function H(e) {
      let { onOpenPricePopup: a } = e,
        [r, o] = (0, s.useState)(!1),
        i = (e) => {
          if (r) {
            let a = ((e) => {
              if (r) {
                let a = 12 * e;
                return Math.round(a - 0.1 * a);
              }
              return e;
            })(e);
            return {
              price: "R$ ".concat(a.toLocaleString("pt-BR")),
              period: "/ano",
              original: "R$ ".concat((12 * e).toLocaleString("pt-BR")),
              savings: "Economia de R$ ".concat(Math.round(12 * e * 0.1).toLocaleString("pt-BR")),
            };
          }
          return {
            price: "R$ ".concat(e.toLocaleString("pt-BR")),
            period: "/mês",
            original: null,
            savings: null,
          };
        };
      return (0, t.jsxs)("section", {
        id: "planos",
        className: "py-20 bg-gray-50 dark:bg-gray-900",
        itemScope: !0,
        itemType: "https://schema.org/Product",
        children: [
          (0, t.jsxs)("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [
              (0, t.jsxs)("div", {
                className: "text-center mb-16",
                children: [
                  (0, t.jsx)("h2", {
                    className: "text-4xl font-bold text-gray-800 dark:text-white mb-4",
                    itemProp: "name",
                    children: "Planos de Projetos Ultratech",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",
                    itemProp: "description",
                    children:
                      "Escolha o plano ideal para sua empresa e maximize sua produtividade com nossos serviços de engenharia especializados.",
                  }),
                ],
              }),
              (0, t.jsx)(U, {
                onToggle: (e) => {
                  o(e);
                },
              }),
              (0, t.jsxs)("div", {
                className: "grid md:grid-cols-3 gap-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative",
                    itemScope: !0,
                    itemType: "https://schema.org/Product",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "text-center mb-6",
                        children: [
                          (0, t.jsx)("h3", {
                            className: "text-2xl font-bold text-gray-800 dark:text-white mb-2",
                            itemProp: "name",
                            children: "Ultra",
                          }),
                          (0, t.jsx)("p", {
                            className: "text-gray-600 dark:text-gray-300 text-sm",
                            itemProp: "description",
                            children: "Para iniciantes / baixo volume",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "text-center mb-8",
                        children: [
                          (0, t.jsx)("div", {
                            className: "text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2",
                            children: i(690).price,
                          }),
                          (0, t.jsx)("div", {
                            className: "text-gray-600 dark:text-gray-300",
                            children: i(690).period,
                          }),
                          i(690).original &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-gray-500 dark:text-gray-400 line-through mt-1",
                              children: i(690).original,
                            }),
                          i(690).savings &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-green-600 dark:text-green-400 font-semibold mt-1",
                              children: i(690).savings,
                            }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "space-y-4 mb-8",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "2 projetos/mês incluídos (≤ 7,5 kW)",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Excedente: R$ 449 cada",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "SLA: até 5 dias úteis",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "1 revisão por projeto",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className: "w-2 h-2 bg-blue-600 dark:text-blue-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Suporte: horário comercial",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("a", {
                        href: "https://pay.hotmart.com/C102026628E?off=03w33b8a",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center",
                        children: "Escolher Ultra",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 relative border-2 border-orange-500 transform scale-105",
                    children: [
                      (0, t.jsx)("div", {
                        className: "absolute -top-4 left-1/2 transform -translate-x-1/2",
                        children: (0, t.jsx)("div", {
                          className:
                            "bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-2 rounded-full text-sm font-bold",
                          children: "🏆 MAIS VENDIDO",
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        className: "text-center mb-6",
                        children: [
                          (0, t.jsx)("h3", {
                            className: "text-2xl font-bold text-gray-800 dark:text-white mb-2",
                            children: "Power",
                          }),
                          (0, t.jsx)("p", {
                            className: "text-gray-600 dark:text-gray-300 text-sm",
                            children: "Para parceiros com fluxo constante",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "text-center mb-8",
                        children: [
                          (0, t.jsx)("div", {
                            className:
                              "text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2",
                            children: i(1990).price,
                          }),
                          (0, t.jsx)("div", {
                            className: "text-gray-600 dark:text-gray-300",
                            children: i(1990).period,
                          }),
                          i(1990).original &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-gray-500 dark:text-gray-400 line-through mt-1",
                              children: i(1990).original,
                            }),
                          i(1990).savings &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-green-600 dark:text-green-400 font-semibold mt-1",
                              children: i(1990).savings,
                            }),
                          !r &&
                            (0, t.jsx)("div", {
                              className: "text-sm text-green-600 dark:text-green-400 mt-1",
                              children: "Economia de ~20%",
                            }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "space-y-4 mb-8",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "5 projetos/mês incluídos (≤ 7,5 kW)",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Excedente: R$ 399 cada",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "SLA: até 72h úteis",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "2 revisões por projeto",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-orange-600 dark:text-orange-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Suporte prioritário + painel",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("a", {
                        href: "https://pay.hotmart.com/C102026628E?off=sbg2izyy",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center",
                        children: "Escolher Power",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 relative",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "text-center mb-6",
                        children: [
                          (0, t.jsx)("h3", {
                            className: "text-2xl font-bold text-gray-800 dark:text-white mb-2",
                            children: "UltraPower",
                          }),
                          (0, t.jsx)("p", {
                            className: "text-gray-600 dark:text-gray-300 text-sm",
                            children: "Para alto volume / urgência",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "text-center mb-8",
                        children: [
                          (0, t.jsx)("div", {
                            className:
                              "text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2",
                            children: i(4990).price,
                          }),
                          (0, t.jsx)("div", {
                            className: "text-gray-600 dark:text-gray-300",
                            children: i(4990).period,
                          }),
                          i(4990).original &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-gray-500 dark:text-gray-400 line-through mt-1",
                              children: i(4990).original,
                            }),
                          i(4990).savings &&
                            (0, t.jsx)("div", {
                              className:
                                "text-sm text-green-600 dark:text-green-400 font-semibold mt-1",
                              children: i(4990).savings,
                            }),
                          !r &&
                            (0, t.jsx)("div", {
                              className: "text-sm text-green-600 dark:text-green-400 mt-1",
                              children: "Economia de ~17%",
                            }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "space-y-4 mb-8",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "12 projetos/mês incluídos (≤ 7,5 kW)",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Excedente: R$ 349 cada",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "SLA: 24-48h úteis",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Revisões ilimitadas",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "w-5 h-5 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center",
                                children: (0, t.jsx)("div", {
                                  className:
                                    "w-2 h-2 bg-purple-600 dark:text-purple-400 rounded-full",
                                }),
                              }),
                              (0, t.jsx)("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: "Engenheiro dedicado",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("a", {
                        href: "https://pay.hotmart.com/C102026628E?off=zw8w6d2o",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block text-center",
                        children: "Escolher UltraPower",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", { className: "mt-12", children: (0, t.jsx)(G, {}) }),
              (0, t.jsxs)("div", {
                className: "mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg",
                children: [
                  (0, t.jsx)("h3", {
                    className: "text-xl font-bold text-gray-800 dark:text-white mb-6 text-center",
                    children: "Regras Gerais dos Planos",
                  }),
                  (0, t.jsxs)("div", {
                    className: "grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-300",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "space-y-3",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "Rollover:" }),
                                  " até 50% da franquia acumulável por 30 dias",
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "Sem fidelidade:" }),
                                  " cancelamento com aviso de 30 dias",
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "Excedente de potência:" }),
                                  " R$ 80/kWp acima de 7,5 kW",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "space-y-3",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "ART e homologação:" }),
                                  " conforme escopo padrão Ultratech",
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "Anual:" }),
                                  " 2 meses grátis (paga 10)",
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [
                              (0, t.jsx)("div", {
                                className: "w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0",
                              }),
                              (0, t.jsxs)("span", {
                                children: [
                                  (0, t.jsx)("strong", { children: "Suporte:" }),
                                  " WhatsApp, e-mail e painel exclusivo",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "mt-12 text-center",
                children: (0, t.jsxs)("div", {
                  className:
                    "bg-gradient-to-r from-blue-600 to-orange-600 p-8 rounded-xl text-white",
                  children: [
                    (0, t.jsx)("h3", {
                      className: "text-2xl font-bold mb-4",
                      children: "Comece Agora com Ultratech",
                    }),
                    (0, t.jsx)("p", {
                      className: "text-blue-100 mb-6 max-w-2xl mx-auto",
                      children:
                        "Escolha seu plano e transforme sua produtividade em projetos de energia solar. Nossa equipe de engenheiros especializados está pronta para acelerar seus resultados.",
                    }),
                    (0, t.jsxs)("div", {
                      className: "flex flex-col sm:flex-row gap-4 justify-center",
                      children: [
                        (0, t.jsx)("button", {
                          onClick: a,
                          className:
                            "bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer",
                          children: "Solicitar Proposta",
                        }),
                        (0, t.jsx)("a", {
                          href: "https://wa.me/5554999961487?text=Olá! Gostaria de conhecer os planos de projetos da Ultratech Sistemas.",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2",
                          children: "📱 WhatsApp",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Product",
                name: "Planos de Projetos Ultratech",
                description:
                  "Planos de assinatura para projetos de energia solar e engenharia elétrica",
                brand: { "@type": "Brand", name: "Ultratech Sistemas" },
                offers: [
                  {
                    "@type": "Offer",
                    name: "Plano Ultra",
                    description: "Para iniciantes / baixo volume",
                    price: "690.00",
                    priceCurrency: "BRL",
                    priceSpecification: {
                      "@type": "RecurringPaymentsPriceSpecification",
                      price: "690.00",
                      priceCurrency: "BRL",
                      billingIncrement: "P1M",
                    },
                    availability: "https://schema.org/InStock",
                    url: "https://ultratechsistemas.com.br/#planos",
                  },
                  {
                    "@type": "Offer",
                    name: "Plano Power",
                    description: "Para parceiros com fluxo constante",
                    price: "1990.00",
                    priceCurrency: "BRL",
                    priceSpecification: {
                      "@type": "RecurringPaymentsPriceSpecification",
                      price: "1990.00",
                      priceCurrency: "BRL",
                      billingIncrement: "P1M",
                    },
                    availability: "https://schema.org/InStock",
                    url: "https://ultratechsistemas.com.br/#planos",
                  },
                  {
                    "@type": "Offer",
                    name: "Plano UltraPower",
                    description: "Para alto volume / urgência",
                    price: "4990.00",
                    priceCurrency: "BRL",
                    priceSpecification: {
                      "@type": "RecurringPaymentsPriceSpecification",
                      price: "4990.00",
                      priceCurrency: "BRL",
                      billingIncrement: "P1M",
                    },
                    availability: "https://schema.org/InStock",
                    url: "https://ultratechsistemas.com.br/#planos",
                  },
                ],
                category: "Serviços de Engenharia",
                provider: {
                  "@type": "Organization",
                  name: "Ultratech Sistemas",
                  url: "https://ultratechsistemas.com.br",
                },
              }),
            },
          }),
        ],
      });
    }
    function $() {
      return (0, t.jsxs)("section", {
        className: "py-20 bg-white text-center",
        children: [
          (0, t.jsx)("h2", {
            className: "text-3xl font-bold text-gray-800 mb-4",
            children: "O que Nossos Clientes Dizem",
          }),
          (0, t.jsx)("p", {
            className: "text-lg text-gray-600 mb-12 max-w-3xl mx-auto",
            children:
              "Depoimentos de integradores e empresas que confiam na nossa expertise técnica.",
          }),
          (0, t.jsxs)("div", {
            className: "grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6",
            children: [
              (0, t.jsxs)("div", {
                className: "bg-gray-50 p-6 rounded-lg shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/logo-acon.jpeg",
                    alt: "acon energia solar",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("div", {
                    className: "text-yellow-400 text-2xl mb-4",
                    children: "⭐⭐⭐⭐⭐",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-gray-600 italic mb-4",
                    children:
                      "Ultratech nos ajudou a homologar 15 projetos em apenas 2 meses. A agilidade e qualidade técnica são impressionantes.",
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-sm",
                    children: [
                      (0, t.jsx)("div", {
                        className: "font-semibold text-blue-600",
                        children: "Jonatam",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-gray-500",
                        children: "Acon energia solar",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "bg-gray-50 p-6 rounded-lg shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/logovwm.png",
                    alt: "VWM energia solar",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("div", {
                    className: "text-yellow-400 text-2xl mb-4",
                    children: "⭐⭐⭐⭐⭐",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-gray-600 italic mb-4",
                    children:
                      "Excelente suporte técnico! Nosso projeto de 25kWp foi aprovado em tempo recorde. Recomendo para qualquer integrador",
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-sm",
                    children: [
                      (0, t.jsx)("div", {
                        className: "font-semibold text-blue-600",
                        children: "Bruno",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-gray-500",
                        children: "VWM Energia Solar",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "bg-gray-50 p-6 rounded-lg shadow",
                children: [
                  (0, t.jsx)(b.default, {
                    src: "/images/logofronteira.png",
                    alt: "Freia Sul energia solar",
                    width: 400,
                    height: 192,
                    className: "w-full h-48 object-cover rounded-lg mb-4",
                  }),
                  (0, t.jsx)("div", {
                    className: "text-yellow-400 text-2xl mb-4",
                    children: "⭐⭐⭐⭐⭐",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-gray-600 italic mb-4",
                    children:
                      "&quotProfissionais qualificados e processos bem estruturados. Nossa empresa economizou muito tempo e dinheiro.&quot",
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-sm",
                    children: [
                      (0, t.jsx)("div", {
                        className: "font-semibold text-blue-600",
                        children: "Lucio",
                      }),
                      (0, t.jsx)("div", {
                        className: "text-gray-500",
                        children: "Fronteira Sul Energia",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    let J = (0, A.default)("mail", [
        ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
        ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }],
      ]),
      Q = (0, A.default)("phone", [
        [
          "path",
          {
            d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
            key: "9njp5v",
          },
        ],
      ]),
      X = (0, A.default)("map-pin", [
        [
          "path",
          {
            d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
            key: "1r0f0z",
          },
        ],
        ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
      ]),
      Y = (0, A.default)("circle-x", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
        ["path", { d: "m9 9 6 6", key: "z0biqf" }],
      ]);
    function K(e) {
      let { onOpenPricePopup: a } = e,
        [r, o] = (0, s.useState)(!1),
        [i, l] = (0, s.useState)(null),
        n = async (e) => {
          (e.preventDefault(), o(!0), l(null));
          try {
            let a = new FormData(e.currentTarget),
              t = {
                empresa: a.get("empresa"),
                telefone: a.get("telefone"),
                responsavel: a.get("responsavel"),
                cargo: a.get("cargo"),
                email: a.get("email"),
                cpfCnpj: a.get("CPF"),
                cidade: a.get("cidade"),
                estado: a.get("estado"),
                tipoCliente: a.get("tipoCliente"),
                tipoServico: a.get("tipoServico"),
                potencia: a.get("potencia"),
                concessionaria: a.get("concessionaria"),
                descricaoProjeto: a.get("descricaoProjeto"),
                lgpd: "on" === a.get("lgpd"),
              },
              s = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(t),
              }),
              r = await s.json();
            s.ok
              ? (l({ type: "success", text: r.message }), e.currentTarget.reset())
              : l({ type: "error", text: r.error || "Erro ao enviar solicitação" });
          } catch (e) {
            (console.error("Erro ao enviar formulário:", e),
              l({ type: "error", text: "Erro de conexão. Tente novamente." }));
          } finally {
            o(!1);
          }
        };
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsxs)("section", {
            id: "cta",
            className: "py-20 bg-blue-600 text-white text-center relative",
            children: [
              (0, t.jsx)("h2", {
                className: "text-3xl font-bold",
                children: "Pronto para otimizar seus projetos com engenharia especializada?",
              }),
              (0, t.jsx)("p", {
                className: "mt-4 max-w-3xl mx-auto text-lg",
                children:
                  "Conte com nossa consultoria técnica, ART, homologação e soluções sob medida para aumentar a eficiência e segurança dos seus projetos de energia solar e elétrica.",
              }),
              (0, t.jsxs)("div", {
                className: "mt-8 flex flex-col sm:flex-row gap-4 justify-center",
                children: [
                  (0, t.jsx)("button", {
                    onClick: a,
                    className:
                      "bg-orange-600 text-white px-6 py-3 rounded-lg shadow hover:bg-orange-700 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 transition cursor-pointer",
                    children: "Para Integradores",
                  }),
                  (0, t.jsx)("button", {
                    onClick: a,
                    className:
                      "bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 transition cursor-pointer",
                    children: "Para Empresas",
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("section", {
            id: "formulario",
            className: "py-20 bg-gray-50 text-center",
            children: [
              (0, t.jsx)("h2", {
                className: "text-3xl font-bold text-gray-800",
                children: "Solicite sua Consultoria",
              }),
              (0, t.jsx)("p", {
                className: "mt-4 text-gray-600 max-w-2xl mx-auto",
                children:
                  "Preencha o formulário e nossa equipe técnica entrará em contato para entender suas necessidades.",
              }),
              (0, t.jsxs)("div", {
                className: "mt-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-8",
                children: [
                  (0, t.jsxs)("div", {
                    className: "bg-white p-8 rounded-lg shadow-lg",
                    children: [
                      (0, t.jsx)("h3", {
                        className: "text-xl font-semibold text-gray-800 mb-6",
                        children: "Formulário de Contato - Ultratech Sistemas",
                      }),
                      (0, t.jsxs)("form", {
                        onSubmit: n,
                        className: "grid gap-6 text-left",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "empresa",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Nome da Empresa / Integrador *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "empresa",
                                    type: "text",
                                    name: "empresa",
                                    placeholder: "Digite o nome da empresa ou integrador",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "telefone",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Telefone *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "telefone",
                                    type: "tel",
                                    name: "telefone",
                                    placeholder: "(XX) XXXXX-XXXX",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "responsavel",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Nome do Responsável Técnico *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "responsavel",
                                    type: "text",
                                    name: "responsavel",
                                    placeholder: "Digite o nome do responsável técnico",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "cargo",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Cargo / Função do Responsável *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "cargo",
                                    type: "text",
                                    name: "cargo",
                                    placeholder: "Ex: Instalador, Proprietário, diretor, etc.",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "email",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "E-mail de Contato *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "email",
                                    type: "email",
                                    name: "email",
                                    placeholder: "seu@email.com",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                    onInvalid: (e) =>
                                      e.currentTarget.setCustomValidity(
                                        "Por favor, insira um e-mail válido."
                                      ),
                                    onInput: (e) => e.currentTarget.setCustomValidity(""),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "cpf-cnpj",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "CPF ou CNPJ *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "cpf-cnpj",
                                    type: "text",
                                    name: "CPF",
                                    placeholder: "000.000.000-00 ou 00.000.000/0000-00",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "cidade",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Cidade *",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "cidade",
                                    type: "text",
                                    name: "cidade",
                                    placeholder: "Ex: Caxias do Sul",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "estado",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Estado *",
                                  }),
                                  (0, t.jsxs)("select", {
                                    id: "estado",
                                    name: "estado",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                    defaultValue: "",
                                    "aria-describedby": "estado-help",
                                    children: [
                                      (0, t.jsx)("option", {
                                        value: "",
                                        disabled: !0,
                                        children: "Selecione o estado",
                                      }),
                                      (0, t.jsx)("option", { value: "AC", children: "Acre (AC)" }),
                                      (0, t.jsx)("option", {
                                        value: "AL",
                                        children: "Alagoas (AL)",
                                      }),
                                      (0, t.jsx)("option", { value: "AP", children: "Amapá (AP)" }),
                                      (0, t.jsx)("option", {
                                        value: "AM",
                                        children: "Amazonas (AM)",
                                      }),
                                      (0, t.jsx)("option", { value: "BA", children: "Bahia (BA)" }),
                                      (0, t.jsx)("option", { value: "CE", children: "Ceará (CE)" }),
                                      (0, t.jsx)("option", {
                                        value: "DF",
                                        children: "Distrito Federal (DF)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "ES",
                                        children: "Espírito Santo (ES)",
                                      }),
                                      (0, t.jsx)("option", { value: "GO", children: "Goiás (GO)" }),
                                      (0, t.jsx)("option", {
                                        value: "MA",
                                        children: "Maranhão (MA)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "MT",
                                        children: "Mato Grosso (MT)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "MS",
                                        children: "Mato Grosso do Sul (MS)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "MG",
                                        children: "Minas Gerais (MG)",
                                      }),
                                      (0, t.jsx)("option", { value: "PA", children: "Pará (PA)" }),
                                      (0, t.jsx)("option", {
                                        value: "PB",
                                        children: "Paraíba (PB)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "PR",
                                        children: "Paraná (PR)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "PE",
                                        children: "Pernambuco (PE)",
                                      }),
                                      (0, t.jsx)("option", { value: "PI", children: "Piauí (PI)" }),
                                      (0, t.jsx)("option", {
                                        value: "RJ",
                                        children: "Rio de Janeiro (RJ)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "RN",
                                        children: "Rio Grande do Norte (RN)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "RS",
                                        children: "Rio Grande do Sul (RS)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "RO",
                                        children: "Rondônia (RO)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "RR",
                                        children: "Roraima (RR)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "SC",
                                        children: "Santa Catarina (SC)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "SP",
                                        children: "São Paulo (SP)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "SE",
                                        children: "Sergipe (SE)",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "TO",
                                        children: "Tocantins (TO)",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("p", {
                                    id: "estado-help",
                                    className: "mt-1 text-xs text-gray-500",
                                    children: "Selecione o estado onde está localizado o projeto",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "tipoCliente",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Tipo de Cliente *",
                                  }),
                                  (0, t.jsxs)("select", {
                                    id: "tipoCliente",
                                    name: "tipoCliente",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                    defaultValue: "",
                                    "aria-describedby": "tipoCliente-help",
                                    children: [
                                      (0, t.jsx)("option", {
                                        value: "",
                                        disabled: !0,
                                        children: "Selecione o tipo de cliente",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "empresa",
                                        children: "Empresa",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "integrador",
                                        children: "Integrador",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "integrador",
                                        children: "Instalador",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("p", {
                                    id: "tipoCliente-help",
                                    className: "mt-1 text-xs text-gray-500",
                                    children:
                                      "Selecione se você representa uma empresa ou é um integrador/instalador",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "tipoServico",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Tipo de Serviço Necessário *",
                                  }),
                                  (0, t.jsxs)("select", {
                                    id: "tipoServico",
                                    name: "tipoServico",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    required: !0,
                                    defaultValue: "",
                                    "aria-describedby": "tipoServico-help",
                                    children: [
                                      (0, t.jsx)("option", {
                                        value: "",
                                        disabled: !0,
                                        children: "Selecione o serviço necessário",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "projeto-art",
                                        children: "Projeto fotovoltaico com ART",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "homologacao",
                                        children: "Homologação junto à concessionária",
                                      }),
                                      (0, t.jsx)("option", {
                                        value: "consultoria",
                                        children: "Consultoria técnica em engenharia elétrica",
                                      }),
                                      (0, t.jsx)("option", { value: "outro", children: "Outro" }),
                                    ],
                                  }),
                                  (0, t.jsx)("p", {
                                    id: "tipoServico-help",
                                    className: "mt-1 text-xs text-gray-500",
                                    children: "Escolha o tipo de serviço que você precisa",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-4",
                            children: [
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "potencia",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Potência Estimada do Sistema (kWp)",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "potencia",
                                    type: "number",
                                    name: "potencia",
                                    inputMode: "decimal",
                                    step: "0.1",
                                    min: "0",
                                    placeholder: "Ex: 10.5",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    "aria-describedby": "potencia-help",
                                  }),
                                  (0, t.jsx)("p", {
                                    id: "potencia-help",
                                    className: "mt-1 text-xs text-gray-500",
                                    children:
                                      "Informe a potência estimada em quilowatts pico (opcional)",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                children: [
                                  (0, t.jsx)("label", {
                                    htmlFor: "concessionaria",
                                    className: "block text-sm font-medium text-gray-700 mb-2",
                                    children: "Concessionária de Energia",
                                  }),
                                  (0, t.jsx)("input", {
                                    id: "concessionaria",
                                    type: "text",
                                    name: "concessionaria",
                                    placeholder: "Ex: RGE, CEEE, CPFL",
                                    className:
                                      "p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full",
                                    "aria-describedby": "concessionaria-help",
                                  }),
                                  (0, t.jsx)("p", {
                                    id: "concessionaria-help",
                                    className: "mt-1 text-xs text-gray-500",
                                    children:
                                      "Informe a concessionária de energia da região (opcional)",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("label", {
                                htmlFor: "descricaoProjeto",
                                className: "block text-sm font-medium text-gray-700 mb-2",
                                children: "Descrição do Projeto *",
                              }),
                              (0, t.jsx)("textarea", {
                                id: "descricaoProjeto",
                                name: "descricaoProjeto",
                                placeholder:
                                  "Descreva os detalhes técnicos e necessidades específicas do seu projeto...",
                                className:
                                  "p-3 border rounded h-28 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full resize-vertical",
                                required: !0,
                                "aria-describedby": "descricaoProjeto-help",
                              }),
                              (0, t.jsx)("p", {
                                id: "descricaoProjeto-help",
                                className: "mt-1 text-xs text-gray-500",
                                children:
                                  "Forneça o máximo de detalhes sobre seu projeto para melhor atendimento",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("label", {
                                htmlFor: "anexos",
                                className: "block text-sm font-medium text-gray-800",
                                children: "Anexos",
                              }),
                              (0, t.jsx)("input", {
                                id: "anexos",
                                name: "anexos",
                                type: "file",
                                accept: ".pdf,.dwg,.doc,.docx",
                                className:
                                  "mt-1 p-3 border rounded text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600",
                                "aria-describedby": "anexos-help",
                                multiple: !0,
                              }),
                              (0, t.jsx)("p", {
                                id: "anexos-help",
                                className: "mt-1 text-sm text-muted-fg",
                                children: "Formatos permitidos: PDF, DWG, DOC, DOCX.",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("label", {
                            htmlFor: "lgpd",
                            className: "inline-flex items-start gap-2",
                            children: [
                              (0, t.jsx)("input", {
                                id: "lgpd",
                                name: "lgpd",
                                type: "checkbox",
                                required: !0,
                                className:
                                  "mt-1 h-4 w-4 rounded bg-white border border-black dark:border-white accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
                              }),
                              (0, t.jsxs)("span", {
                                className: "text-gray-600",
                                children: [
                                  "Autorizo a Ultratech Sistemas a utilizar meus dados para contato e elaboração de proposta. Li e aceito a",
                                  " ",
                                  (0, t.jsx)("a", {
                                    href: "/politica-privacidade",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-blue-600 hover:text-blue-700 underline",
                                    children: "Política de Privacidade",
                                  }),
                                  ".",
                                ],
                              }),
                            ],
                          }),
                          i &&
                            (0, t.jsx)("div", {
                              className: "p-4 rounded-lg ".concat(
                                "success" === i.type
                                  ? "bg-green-50 border border-green-200 text-green-800"
                                  : "bg-red-50 border border-red-200 text-red-800"
                              ),
                              children: (0, t.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  "success" === i.type
                                    ? (0, t.jsx)(v.CheckCircle, {
                                        className: "w-5 h-5 text-green-600",
                                      })
                                    : (0, t.jsx)(Y, { className: "w-5 h-5 text-red-600" }),
                                  (0, t.jsx)("span", {
                                    className: "font-medium",
                                    children: i.text,
                                  }),
                                ],
                              }),
                            }),
                          (0, t.jsx)("button", {
                            type: "submit",
                            disabled: r,
                            className:
                              "px-6 py-3 rounded-lg font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition ".concat(
                                r
                                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                                  : "bg-blue-700 text-white hover:bg-blue-800"
                              ),
                            children: r ? "Enviando..." : "Enviar Solicitação",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "bg-white p-8 rounded-lg shadow-lg",
                    children: [
                      (0, t.jsx)("h3", {
                        className: "text-2xl font-semibold text-gray-800 mb-6",
                        children: "Contato Direto",
                      }),
                      (0, t.jsxs)("div", {
                        className: "space-y-6",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "text-center",
                            children: [
                              (0, t.jsx)("div", { className: "text-5xl mb-4", children: "📱" }),
                              (0, t.jsx)("h4", {
                                className: "font-semibold text-green-700 mb-2",
                                children: "WhatsApp",
                              }),
                              (0, t.jsx)("p", {
                                className: "text-sm text-gray-600 mb-4",
                                children: "Fale diretamente com nossa equipe técnica",
                              }),
                              (0, t.jsx)("a", {
                                href: "https://wa.me/5554999961487?text=Olá! Gostaria de solicitar uma consultoria técnica para projeto de energia solar.",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className:
                                  "inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold cursor-pointer",
                                children: "Conversar no WhatsApp",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "border-t pt-6",
                            children: [
                              (0, t.jsx)("h4", {
                                className: "font-semibold text-blue-600 mb-4",
                                children: "Informações de Contato",
                              }),
                              (0, t.jsxs)("div", {
                                className: "space-y-3 text-sm text-gray-600",
                                children: [
                                  (0, t.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      (0, t.jsx)(Q, { className: "w-5 h-5 text-blue-600" }),
                                      (0, t.jsx)("span", { children: "(54) 99961-4879" }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      (0, t.jsx)(J, { className: "w-5 h-5 text-blue-600" }),
                                      (0, t.jsx)("span", {
                                        children: "ultratechsistemas@gmail.com",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      (0, t.jsx)(X, { className: "w-5 h-5 text-blue-600" }),
                                      (0, t.jsx)("span", { children: "Caxias do Sul - RS" }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "bg-blue-50 p-4 rounded-lg",
                            children: [
                              (0, t.jsx)("h5", {
                                className: "font-semibold text-blue-800 mb-2",
                                children: "⚡ Resposta Rápida",
                              }),
                              (0, t.jsx)("p", {
                                className: "text-sm text-blue-700",
                                children:
                                  "Nossa equipe responde em até 30 minutos durante o horário comercial.",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    let Z = (0, A.default)("instagram", [
        ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
        ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
        ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
      ]),
      ee = (0, A.default)("facebook", [
        [
          "path",
          { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" },
        ],
      ]);
    function ea() {
      return (0, t.jsxs)("footer", {
        className: "bg-gray-900 text-gray-300 py-10",
        children: [
          (0, t.jsxs)("div", {
            className: "max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10",
            children: [
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("h3", { className: "font-semibold text-white", children: "Contato" }),
                  (0, t.jsxs)("p", {
                    className: "flex items-center gap-2 mt-2",
                    children: [(0, t.jsx)(Q, { size: 16 }), " (54) 99961-4879"],
                  }),
                  (0, t.jsxs)("p", {
                    className: "flex items-center gap-2 mt-2",
                    children: [(0, t.jsx)(J, { size: 16 }), " ultratechsistemas@gmail.com"],
                  }),
                  (0, t.jsxs)("p", {
                    className: "flex items-center gap-2 mt-2",
                    children: [(0, t.jsx)(X, { size: 16 }), " Caxias do Sul - RS"],
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-3",
                    children: [
                      (0, t.jsx)("h4", {
                        className: "font-medium text-white text-sm mb-1",
                        children: "Horário de Atendimento",
                      }),
                      (0, t.jsx)("p", {
                        className: "text-gray-300 text-sm",
                        children: "Segunda a Sexta: 09:00 - 18:00",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-white",
                    children: "Mapa do Site",
                  }),
                  (0, t.jsxs)("ul", {
                    className: "mt-2 space-y-2 text-sm",
                    children: [
                      (0, t.jsx)("li", {
                        children: (0, t.jsx)(f, { to: "#sobre", children: "Sobre" }),
                      }),
                      (0, t.jsx)("li", {
                        children: (0, t.jsx)(f, { to: "#servicos", children: "Serviços" }),
                      }),
                      (0, t.jsx)("li", {
                        children: (0, t.jsx)(f, { to: "#beneficios", children: "Benefícios" }),
                      }),
                      (0, t.jsx)("li", {
                        children: (0, t.jsx)(f, { to: "#projetos", children: "Projetos" }),
                      }),
                      (0, t.jsx)("li", {
                        children: (0, t.jsx)(f, { to: "#formulario", children: "Contato" }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-white",
                    children: "Redes Sociais",
                  }),
                  (0, t.jsxs)("div", {
                    className: "mt-2 space-y-2",
                    children: [
                      (0, t.jsxs)("p", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, t.jsx)(Z, {
                            className: "w-4 h-4 text-white",
                            "aria-hidden": "true",
                            strokeWidth: 2,
                          }),
                          (0, t.jsx)("a", {
                            href: "https://www.instagram.com/ultratechsistemas/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "underline text-white hover:text-orange-300",
                            children: "Instagram",
                          }),
                        ],
                      }),
                      (0, t.jsxs)("p", {
                        className: "flex items-center gap-2",
                        children: [
                          (0, t.jsx)(ee, {
                            className: "w-4 h-4 text-white",
                            "aria-hidden": "true",
                            strokeWidth: 2,
                          }),
                          (0, t.jsx)("a", {
                            href: "https://www.facebook.com/ultratechsistemas/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "underline text-white hover:text-orange-300",
                            children: "Facebook",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("h3", {
                    className: "font-semibold text-white mb-4",
                    children: "Instituições",
                  }),
                  (0, t.jsxs)("div", {
                    className: "flex flex-col gap-4",
                    children: [
                      (0, t.jsx)("a", {
                        href: "https://www.crea-rs.org.br/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 inline-block",
                        children: (0, t.jsx)(b.default, {
                          src: "/images/crea-logo.png",
                          alt: "CREA - Conselho Regional de Engenharia e Agronomia",
                          width: 100,
                          height: 60,
                          className: "object-contain",
                          quality: 90,
                        }),
                      }),
                      (0, t.jsx)("a", {
                        href: "https://www.cft.org.br/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 inline-block",
                        children: (0, t.jsx)(b.default, {
                          src: "/images/cft-logo.png",
                          alt: "CFT - Conselho Federal de Tecnólogos",
                          width: 100,
                          height: 60,
                          className: "object-contain",
                          quality: 90,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "mt-10 text-center text-sm text-gray-400",
            children: [
              (0, t.jsxs)("div", {
                className: "flex flex-col sm:flex-row justify-center items-center gap-4 mb-4",
                children: [
                  (0, t.jsx)("a", {
                    href: "/politica-privacidade",
                    className: "text-gray-400 hover:text-white transition-colors underline",
                    children: "Política de Privacidade",
                  }),
                  (0, t.jsx)("span", { className: "hidden sm:inline", children: "•" }),
                  (0, t.jsx)("a", {
                    href: "/termos-uso",
                    className: "text-gray-400 hover:text-white transition-colors underline",
                    children: "Termos de Uso",
                  }),
                  (0, t.jsx)("span", { className: "hidden sm:inline", children: "•" }),
                  (0, t.jsx)("span", {
                    className: "text-gray-400",
                    children: "LGPD | GDPR Compliant",
                  }),
                ],
              }),
              (0, t.jsxs)("p", {
                children: [
                  "© ",
                  new Date().getFullYear(),
                  " Ultratech Sistemas. Todos os direitos reservados.",
                ],
              }),
            ],
          }),
        ],
      });
    }
    function et() {
      return (0, t.jsx)("div", {
        className: "bg-gradient-to-r from-gray-800 to-gray-900 py-3",
        children: (0, t.jsx)("div", {
          className: "max-w-6xl mx-auto px-6",
          children: (0, t.jsxs)("div", {
            className: "flex items-center justify-center gap-3",
            children: [
              (0, t.jsx)(b.default, {
                src: "/images/devisma.svg",
                alt: "José Ismael - Desenvolvedor",
                width: 32,
                height: 32,
                className: "rounded-full object-cover",
              }),
              (0, t.jsxs)("span", {
                className: "text-white text-sm font-medium",
                children: [
                  "Desenvolvido por",
                  " ",
                  (0, t.jsx)("a", {
                    href: "https://personal-portfolio-topaz-eight.vercel.app/",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-orange-400 hover:text-orange-300 transition-colors underline",
                    children: "José Ismael Dev",
                  }),
                ],
              }),
            ],
          }),
        }),
      });
    }
    var es = e.i(11109);
    let er = (0, A.default)("file-text", [
        [
          "path",
          { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" },
        ],
        ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
        ["path", { d: "M10 9H8", key: "b1mrlr" }],
        ["path", { d: "M16 13H8", key: "t4e002" }],
        ["path", { d: "M16 17H8", key: "z1uh3a" }],
      ]),
      eo = (0, A.default)("trending-up", [
        ["path", { d: "M16 7h6v6", key: "box55l" }],
        ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
      ]);
    function ei() {
      let [e, a] = (0, s.useState)(!1),
        [r, o] = (0, s.useState)(!1);
      (0, s.useEffect)(() => {
        if (sessionStorage.getItem("popup-ad-shown")) return void o(!0);
        let e = setTimeout(() => {
          a(!0);
        }, 3e4);
        return () => clearTimeout(e);
      }, []);
      let i = () => {
        (a(!1), sessionStorage.setItem("popup-ad-shown", "true"), o(!0));
      };
      return r || !e
        ? null
        : (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)("div", {
                className:
                  "fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300",
                onClick: i,
                onKeyDown: (e) => "Escape" === e.key && i(),
                role: "button",
                tabIndex: 0,
                "aria-label": "Fechar popup",
              }),
              (0, t.jsx)("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: (0, t.jsxs)("div", {
                  className:
                    "bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 scale-100",
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center",
                              children: (0, t.jsx)(T, { className: "w-6 h-6 text-white" }),
                            }),
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("h3", {
                                  className: "text-lg font-bold text-gray-900 dark:text-white",
                                  children: "Contrato Energia Solar",
                                }),
                                (0, t.jsx)("p", {
                                  className: "text-sm text-gray-600 dark:text-gray-400",
                                  children: "Visual Law",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)("button", {
                          onClick: i,
                          className:
                            "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors",
                          "aria-label": "Fechar",
                          children: (0, t.jsx)(es.X, { className: "w-6 h-6" }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "p-6",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "text-center mb-6",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "text-xl font-bold text-gray-900 dark:text-white mb-2",
                              children: "Revitalize seu negócio solar! 🚀",
                            }),
                            (0, t.jsx)("p", {
                              className: "text-gray-600 dark:text-gray-300 text-sm",
                              children:
                                "Plataforma completa de gestão integrada para empresas de energia solar",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "space-y-3 mb-6",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                  children: (0, t.jsx)(er, {
                                    className: "w-3 h-3 text-green-600 dark:text-green-400",
                                  }),
                                }),
                                (0, t.jsxs)("p", {
                                  className: "text-sm text-gray-700 dark:text-gray-300",
                                  children: [
                                    (0, t.jsx)("strong", { children: "Propostas profissionais" }),
                                    " geradas rapidamente",
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                  children: (0, t.jsx)(eo, {
                                    className: "w-3 h-3 text-blue-600 dark:text-blue-400",
                                  }),
                                }),
                                (0, t.jsxs)("p", {
                                  className: "text-sm text-gray-700 dark:text-gray-300",
                                  children: [
                                    (0, t.jsx)("strong", { children: "Dashboard completo" }),
                                    " com insights e controle total",
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, t.jsx)("div", {
                                  className:
                                    "w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                  children: (0, t.jsx)(T, {
                                    className: "w-3 h-3 text-purple-600 dark:text-purple-400",
                                  }),
                                }),
                                (0, t.jsxs)("p", {
                                  className: "text-sm text-gray-700 dark:text-gray-300",
                                  children: [
                                    (0, t.jsx)("strong", { children: "Elimine planilhas" }),
                                    " do Excel e Word",
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)("div", {
                          className:
                            "bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 p-4 rounded-lg mb-6",
                          children: (0, t.jsx)("p", {
                            className:
                              "text-sm text-gray-800 dark:text-gray-200 text-center font-medium",
                            children:
                              "“Nunca mais você vai usar as velhas planilhas do Excel ou do Word. Gere a partir de agora propostas profissionais de maneira rápida e fácil.”",
                          }),
                        }),
                        (0, t.jsxs)("button", {
                          onClick: () => {
                            (window.open(
                              "https://kiwify.app/jhYDLsR?afid=mjnkeIh8",
                              "_blank",
                              "noopener,noreferrer"
                            ),
                              i());
                          },
                          className:
                            "w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2",
                          children: [
                            (0, t.jsx)(R, { className: "w-5 h-5" }),
                            "Conhecer a Plataforma",
                          ],
                        }),
                        (0, t.jsx)("p", {
                          className: "text-xs text-gray-500 dark:text-gray-400 text-center mt-3",
                          children: "Produto independente - não afiliado à Ultratech Sistemas",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          });
    }
    let el = (0, A.default)("calculator", [
        ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
        ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
        ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
        ["path", { d: "M16 10h.01", key: "1m94wz" }],
        ["path", { d: "M12 10h.01", key: "1nrarc" }],
        ["path", { d: "M8 10h.01", key: "19clt8" }],
        ["path", { d: "M12 14h.01", key: "1etili" }],
        ["path", { d: "M8 14h.01", key: "6423bh" }],
        ["path", { d: "M12 18h.01", key: "mhygvu" }],
        ["path", { d: "M8 18h.01", key: "lrp35t" }],
      ]),
      en = (0, A.default)("message-circle", [
        [
          "path",
          {
            d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
            key: "1sd12s",
          },
        ],
      ]),
      ec = (0, A.default)("tag", [
        [
          "path",
          {
            d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
            key: "vktsd0",
          },
        ],
        ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }],
      ]),
      ed = [
        {
          code: "ULTRA5",
          discountPercentage: 5,
          description: "Desconto de 5% para clientes Ultratech",
          isActive: !0,
        },
        {
          code: "ENERGIA10",
          discountPercentage: 10,
          description: "Desconto de 10% para projetos de energia solar",
          isActive: !0,
        },
        {
          code: "FASTTRACK7",
          discountPercentage: 7,
          description: "Desconto de 7% para projetos Fast Track",
          isActive: !0,
        },
        {
          code: "PRIMEIRO8",
          discountPercentage: 8,
          description: "Desconto de 8% para novos clientes",
          isActive: !0,
        },
        {
          code: "VOLUME6",
          discountPercentage: 6,
          description: "Desconto de 6% para projetos de alto volume",
          isActive: !0,
        },
        {
          code: "TECNICO9",
          discountPercentage: 9,
          description: "Desconto de 9% para técnicos parceiros",
          isActive: !0,
        },
        {
          code: "PROMO2024",
          discountPercentage: 10,
          description: "Promoção especial 2024 - 10% de desconto",
          isActive: !0,
        },
        {
          code: "RENOVACAO5",
          discountPercentage: 5,
          description: "Desconto de 5% para renovações",
          isActive: !0,
        },
        {
          code: "INDICACAO8",
          discountPercentage: 8,
          description: "Desconto de 8% por indicação",
          isActive: !0,
        },
        {
          code: "FIDELIDADE6",
          discountPercentage: 6,
          description: "Desconto de 6% para clientes fiéis",
          isActive: !0,
        },
      ];
    function em(e, a) {
      return e <= 0 || a <= 0 ? e : Math.max(0, e - (e * a) / 100);
    }
    function ex(e, a) {
      return e <= 0 || a <= 0 ? 0 : (e * a) / 100;
    }
    let eg = [
      { min: 0, max: 7.5, price: 499, description: "Até 7,5 kWp (Fast Track)" },
      { min: 7.5, max: 15, price: 80, description: "> 7,5 até 15 kWp" },
      { min: 15, max: 35, price: 70, description: "> 15 até 35 kWp" },
      { min: 35, max: 60, price: 65, description: "> 35 até 60 kWp" },
      { min: 60, max: 75, price: 90, description: "> 60 até 75 kWp" },
      { min: 75, max: 300, price: 60, description: "Minigeração: > 75 até 300 kWp" },
      { min: 300, max: 500, price: 50, description: "Minigeração: > 300 até 500 kWp" },
      { min: 500, max: null, price: 0, description: "Acima de 500 kWp" },
    ];
    function ep(e) {
      let { isOpen: a, onClose: r } = e,
        [o, i] = (0, s.useState)(0),
        [l, n] = (0, s.useState)(0),
        [c, d] = (0, s.useState)([]),
        [m, x] = (0, s.useState)(""),
        [g, p] = (0, s.useState)(null),
        [u, h] = (0, s.useState)(""),
        [b, f] = (0, s.useState)(0),
        j = (0, s.useCallback)(
          (e) => {
            if (e <= 0) {
              (n(0), d([]));
              return;
            }
            let a = 0,
              t = [],
              s = e;
            if (s > 0 && s <= 7.5) {
              let e = s;
              ((a += 499),
                t.push({ range: "Até 7,5 kWp (Fast Track)", power: e, price: 499, total: 499 }),
                (s = 0));
            } else
              s > 7.5 &&
                ((a += 499),
                t.push({ range: "Até 7,5 kWp (Fast Track)", power: 7.5, price: 499, total: 499 }),
                (s -= 7.5));
            for (let e = 1; e < eg.length; e++) {
              let r = eg[e];
              if (s <= 0) break;
              if (null === r.max) {
                t.push({ range: r.description, power: s, price: 0, total: 0 });
                break;
              }
              let o = Math.min(s, r.max - r.min);
              if (o > 0) {
                let e = o * r.price;
                ((a += e),
                  t.push({ range: r.description, power: o, price: r.price, total: e }),
                  (s -= o));
              }
            }
            (n(a), d(t), g ? f(em(a, g.discountPercentage)) : f(a));
          },
          [g]
        );
      (0, s.useEffect)(() => {
        j(o);
      }, [o, g, j]);
      let y = "https://wa.me/5554999961487?text=".concat(
        (() => {
          let e = g ? ex(l, g.discountPercentage) : 0;
          return encodeURIComponent(
            "Olá! Gostaria de solicitar uma proposta para projeto de energia solar.\n\n📊 *Informações do Projeto:*\n• Potência: "
              .concat(o, " kWp\n• Valor base: R$ ")
              .concat(l.toLocaleString("pt-BR", { minimumFractionDigits: 2 }), "\n\n")
              .concat(
                g
                  ? "🎫 *Cupom Aplicado:*\n• Código: "
                      .concat(g.code, "\n• Desconto: ")
                      .concat(g.discountPercentage, "% (R$ ")
                      .concat(
                        e.toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
                        ")\n• Valor final: R$ "
                      )
                      .concat(b.toLocaleString("pt-BR", { minimumFractionDigits: 2 }), "\n\n")
                  : ""
              )
              .concat(
                c.length > 0
                  ? "📋 *Detalhamento do Cálculo:*\n".concat(
                      c
                        .map((e) =>
                          "• "
                            .concat(e.range, ": ")
                            .concat(e.power, " kWp × R$ ")
                            .concat(e.price, "/kWp = R$ ")
                            .concat(e.total.toLocaleString("pt-BR", { minimumFractionDigits: 2 }))
                        )
                        .join("\n")
                    )
                  : "",
                "\n\nGostaria de receber mais informações sobre os serviços da Ultratech Sistemas."
              )
          );
        })()
      );
      return a
        ? (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)("div", {
                className:
                  "fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300",
                onClick: r,
                onKeyDown: (e) => "Escape" === e.key && r(),
                role: "button",
                tabIndex: 0,
                "aria-label": "Fechar popup",
              }),
              (0, t.jsx)("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: (0, t.jsxs)("div", {
                  className:
                    "bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto",
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800 rounded-t-xl",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-600 rounded-lg flex items-center justify-center",
                              children: (0, t.jsx)(el, { className: "w-6 h-6 text-white" }),
                            }),
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsx)("h3", {
                                  className: "text-xl font-bold text-gray-900 dark:text-white",
                                  children: "Tabela de Preços - Ultratech Sistemas",
                                }),
                                (0, t.jsx)("p", {
                                  className: "text-sm text-gray-600 dark:text-gray-400",
                                  children: "Cálculo progressivo por faixas de potência",
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, t.jsx)("button", {
                          onClick: r,
                          className:
                            "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors",
                          "aria-label": "Fechar",
                          children: (0, t.jsx)(es.X, { className: "w-6 h-6" }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "p-6",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "mb-8",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "text-lg font-semibold text-gray-800 dark:text-white mb-4",
                              children: "Calculadora de Preços",
                            }),
                            (0, t.jsx)("div", {
                              className: "bg-gray-50 dark:bg-gray-700 p-6 rounded-lg",
                              children: (0, t.jsxs)("div", {
                                className: "flex flex-col sm:flex-row gap-4 items-end",
                                children: [
                                  (0, t.jsxs)("div", {
                                    className: "flex-1",
                                    children: [
                                      (0, t.jsx)("label", {
                                        htmlFor: "power-input",
                                        className:
                                          "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                                        children: "Potência do Projeto (kWp)",
                                      }),
                                      (0, t.jsx)("input", {
                                        id: "power-input",
                                        type: "number",
                                        value: o || "",
                                        onChange: (e) => {
                                          i(parseFloat(e.target.value) || 0);
                                        },
                                        placeholder: "Ex: 12.5",
                                        step: "0.1",
                                        min: "0",
                                        className:
                                          "w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className: "text-center",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        className:
                                          "text-2xl font-bold text-blue-600 dark:text-blue-400",
                                        children: [
                                          "R$ ",
                                          b.toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
                                        ],
                                      }),
                                      (0, t.jsx)("div", {
                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                        children: g ? "Valor Final" : "Valor Total",
                                      }),
                                      g &&
                                        (0, t.jsxs)("div", {
                                          className:
                                            "text-xs text-green-600 dark:text-green-400 mt-1",
                                          children: ["Desconto: ", g.discountPercentage, "%"],
                                        }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "mb-8",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "text-lg font-semibold text-gray-800 dark:text-white mb-4",
                              children: "Cupom de Desconto",
                            }),
                            (0, t.jsx)("div", {
                              className: "bg-gray-50 dark:bg-gray-700 p-6 rounded-lg",
                              children: g
                                ? (0, t.jsx)("div", {
                                    className:
                                      "bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700",
                                    children: (0, t.jsxs)("div", {
                                      className: "flex items-center justify-between",
                                      children: [
                                        (0, t.jsxs)("div", {
                                          className: "flex items-center gap-3",
                                          children: [
                                            (0, t.jsx)(v.CheckCircle, {
                                              className:
                                                "w-5 h-5 text-green-600 dark:text-green-400",
                                            }),
                                            (0, t.jsxs)("div", {
                                              children: [
                                                (0, t.jsxs)("div", {
                                                  className:
                                                    "font-semibold text-green-800 dark:text-green-200",
                                                  children: ["Cupom Aplicado: ", g.code],
                                                }),
                                                (0, t.jsx)("div", {
                                                  className:
                                                    "text-sm text-green-600 dark:text-green-400",
                                                  children: g.description,
                                                }),
                                                (0, t.jsxs)("div", {
                                                  className:
                                                    "text-sm text-green-600 dark:text-green-400",
                                                  children: [
                                                    "Desconto de ",
                                                    g.discountPercentage,
                                                    "% aplicado",
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, t.jsx)("button", {
                                          onClick: () => {
                                            (p(null), x(""), h(""), f(l));
                                          },
                                          className:
                                            "text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors cursor-pointer",
                                          title: "Remover cupom",
                                          children: (0, t.jsx)(Y, { className: "w-5 h-5" }),
                                        }),
                                      ],
                                    }),
                                  })
                                : (0, t.jsxs)("div", {
                                    className: "flex flex-col sm:flex-row gap-4",
                                    children: [
                                      (0, t.jsxs)("div", {
                                        className: "flex-1",
                                        children: [
                                          (0, t.jsx)("label", {
                                            htmlFor: "coupon-input",
                                            className:
                                              "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                                            children: "Código do Cupom",
                                          }),
                                          (0, t.jsx)("input", {
                                            id: "coupon-input",
                                            type: "text",
                                            value: m,
                                            onChange: (e) => x(e.target.value.toUpperCase()),
                                            placeholder: "Digite o código do cupom",
                                            className:
                                              "w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white",
                                          }),
                                          u &&
                                            (0, t.jsxs)("div", {
                                              className:
                                                "flex items-center gap-2 mt-2 text-red-600 dark:text-red-400 text-sm",
                                              children: [
                                                (0, t.jsx)(Y, { className: "w-4 h-4" }),
                                                u,
                                              ],
                                            }),
                                        ],
                                      }),
                                      (0, t.jsx)("div", {
                                        className: "flex items-end",
                                        children: (0, t.jsxs)("button", {
                                          onClick: () => {
                                            if (!m.trim())
                                              return void h("Digite um código de cupom");
                                            let e = (function (e) {
                                              if (!e || "string" != typeof e) return null;
                                              let a = e.trim().toUpperCase();
                                              return (
                                                ed.find((e) => e.code === a && e.isActive) || null
                                              );
                                            })(m);
                                            e
                                              ? (p(e), h(""), f(em(l, e.discountPercentage)))
                                              : (h("Cupom inválido ou expirado"), p(null), f(l));
                                          },
                                          className:
                                            "bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-2",
                                          children: [
                                            (0, t.jsx)(ec, { className: "w-4 h-4" }),
                                            "Aplicar Cupom",
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "mb-8",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "text-lg font-semibold text-gray-800 dark:text-white mb-4",
                              children: "Tabela de Preços por Faixa",
                            }),
                            (0, t.jsx)("div", {
                              className: "overflow-x-auto",
                              children: (0, t.jsxs)("table", {
                                className:
                                  "w-full border-collapse border border-gray-300 dark:border-gray-600",
                                children: [
                                  (0, t.jsx)("thead", {
                                    children: (0, t.jsxs)("tr", {
                                      className: "bg-gray-100 dark:bg-gray-700",
                                      children: [
                                        (0, t.jsx)("th", {
                                          className:
                                            "border border-gray-300 dark:border-gray-600 px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300",
                                          children: "Faixa de Potência (kWp)",
                                        }),
                                        (0, t.jsx)("th", {
                                          className:
                                            "border border-gray-300 dark:border-gray-600 px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-300",
                                          children: "Preço",
                                        }),
                                      ],
                                    }),
                                  }),
                                  (0, t.jsx)("tbody", {
                                    children: eg.map((e, a) =>
                                      (0, t.jsxs)(
                                        "tr",
                                        {
                                          className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                                          children: [
                                            (0, t.jsx)("td", {
                                              className:
                                                "border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm text-gray-700 dark:text-gray-300",
                                              children: e.description,
                                            }),
                                            (0, t.jsx)("td", {
                                              className:
                                                "border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm text-gray-700 dark:text-gray-300",
                                              children:
                                                0 === e.price
                                                  ? (0, t.jsx)("span", {
                                                      className: "text-orange-600 font-semibold",
                                                      children: "Sob consulta",
                                                    })
                                                  : "R$ ".concat(
                                                      e.price.toLocaleString("pt-BR"),
                                                      "/kWp"
                                                    ),
                                            }),
                                          ],
                                        },
                                        a
                                      )
                                    ),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        c.length > 0 &&
                          o > 0 &&
                          (0, t.jsxs)("div", {
                            className: "mb-8",
                            children: [
                              (0, t.jsx)("h4", {
                                className:
                                  "text-lg font-semibold text-gray-800 dark:text-white mb-4",
                                children: "Detalhamento do Cálculo",
                              }),
                              (0, t.jsx)("div", {
                                className: "bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg",
                                children: (0, t.jsxs)("div", {
                                  className: "space-y-3",
                                  children: [
                                    c.map((e, a) =>
                                      (0, t.jsxs)(
                                        "div",
                                        {
                                          className:
                                            "flex justify-between items-center py-2 border-b border-blue-200 dark:border-blue-700 last:border-b-0",
                                          children: [
                                            (0, t.jsxs)("div", {
                                              className: "flex-1",
                                              children: [
                                                (0, t.jsx)("div", {
                                                  className:
                                                    "text-sm font-medium text-gray-800 dark:text-gray-200",
                                                  children: e.range,
                                                }),
                                                (0, t.jsxs)("div", {
                                                  className:
                                                    "text-xs text-gray-600 dark:text-gray-400",
                                                  children: [
                                                    e.power,
                                                    " kWp × R$ ",
                                                    e.price.toLocaleString("pt-BR"),
                                                    "/kWp",
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, t.jsxs)("div", {
                                              className:
                                                "text-sm font-semibold text-blue-600 dark:text-blue-400",
                                              children: [
                                                "R$ ",
                                                e.total.toLocaleString("pt-BR", {
                                                  minimumFractionDigits: 2,
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        a
                                      )
                                    ),
                                    (0, t.jsxs)("div", {
                                      className:
                                        "flex justify-between items-center py-2 pt-4 border-t-2 border-blue-300 dark:border-blue-600",
                                      children: [
                                        (0, t.jsx)("div", {
                                          className:
                                            "text-lg font-bold text-gray-800 dark:text-white",
                                          children: "Total",
                                        }),
                                        (0, t.jsxs)("div", {
                                          className:
                                            "text-lg font-bold text-blue-600 dark:text-blue-400",
                                          children: [
                                            "R$ ",
                                            l.toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    g &&
                                      (0, t.jsxs)(t.Fragment, {
                                        children: [
                                          (0, t.jsxs)("div", {
                                            className:
                                              "flex justify-between items-center py-2 border-t border-blue-200 dark:border-blue-700",
                                            children: [
                                              (0, t.jsxs)("div", {
                                                className:
                                                  "text-sm font-medium text-gray-800 dark:text-gray-200",
                                                children: [
                                                  "Desconto (",
                                                  g.code,
                                                  "): ",
                                                  g.discountPercentage,
                                                  "%",
                                                ],
                                              }),
                                              (0, t.jsxs)("div", {
                                                className:
                                                  "text-sm font-semibold text-red-600 dark:text-red-400",
                                                children: [
                                                  "-R$",
                                                  " ",
                                                  ex(l, g.discountPercentage).toLocaleString(
                                                    "pt-BR",
                                                    { minimumFractionDigits: 2 }
                                                  ),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, t.jsxs)("div", {
                                            className:
                                              "flex justify-between items-center py-2 pt-4 border-t-2 border-green-300 dark:border-green-600",
                                            children: [
                                              (0, t.jsx)("div", {
                                                className:
                                                  "text-lg font-bold text-gray-800 dark:text-white",
                                                children: "Valor Final",
                                              }),
                                              (0, t.jsxs)("div", {
                                                className:
                                                  "text-lg font-bold text-green-600 dark:text-green-400",
                                                children: [
                                                  "R$ ",
                                                  b.toLocaleString("pt-BR", {
                                                    minimumFractionDigits: 2,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        (0, t.jsxs)("div", {
                          className: "mb-8",
                          children: [
                            (0, t.jsx)("h4", {
                              className: "text-lg font-semibold text-gray-800 dark:text-white mb-4",
                              children: "Observações Contratuais",
                            }),
                            (0, t.jsx)("div", {
                              className: "bg-gray-50 dark:bg-gray-700 p-6 rounded-lg",
                              children: (0, t.jsxs)("ul", {
                                className: "space-y-2 text-sm text-gray-700 dark:text-gray-300",
                                children: [
                                  (0, t.jsx)("li", {
                                    children:
                                      "• O preço base inclui projeto/homologação até 7,5 kWp (Fast Track)",
                                  }),
                                  (0, t.jsx)("li", {
                                    children: "• Subestação (quando aplicável) é cobrada à parte",
                                  }),
                                  (0, t.jsx)("li", {
                                    children:
                                      "• Serviços adicionais (manutenção, verificação, vistoria, relatórios especiais, etc.) são cobrados à parte conforme escopo",
                                  }),
                                  (0, t.jsx)("li", {
                                    children: "• Para acima de 500 kWp, orçamento customizado",
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "flex flex-col sm:flex-row gap-4 justify-center",
                          children: [
                            (0, t.jsxs)("a", {
                              href: y,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className:
                                "flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors",
                              children: [
                                (0, t.jsx)(en, { className: "w-5 h-5" }),
                                "Enviar para WhatsApp",
                              ],
                            }),
                            (0, t.jsx)("button", {
                              onClick: r,
                              className:
                                "px-8 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                              children: "Fechar",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          })
        : null;
    }
    let eu = (0, A.default)("chevron-up", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
    function eh() {
      let [e, a] = (0, s.useState)(!1);
      return ((0, s.useEffect)(() => {
        let e = () => {
          window.pageYOffset > 300 ? a(!0) : a(!1);
        };
        return (
          window.addEventListener("scroll", e),
          () => window.removeEventListener("scroll", e)
        );
      }, []),
      e)
        ? (0, t.jsx)("button", {
            onClick: () => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
            className:
              "fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer",
            "aria-label": "Voltar ao topo",
            title: "Voltar ao topo",
            children: (0, t.jsx)(eu, { className: "w-6 h-6" }),
          })
        : null;
    }
    var eb = e.i(41158);
    let ef = [
        {
          serviceType: "Laudo e Inspeção de SPDA",
          provider: "Ultratech Sistemas",
          areaServed: "Rio Grande do Sul e Santa Catarina",
          description:
            "Serviço especializado de inspeção e elaboração de Laudo de SPDA conforme NBR 5419, com emissão de ART.",
          url: "https://ultratechsistemas.com.br/#servicos",
        },
        {
          serviceType: "Projetos de Energia Solar Fotovoltaica",
          provider: "Ultratech Sistemas",
          areaServed: "Rio Grande do Sul e Santa Catarina",
          description:
            "Projetos completos de sistemas fotovoltaicos com ART, homologação junto às concessionárias e consultoria técnica especializada.",
          url: "https://ultratechsistemas.com.br/#servicos",
        },
        {
          serviceType: "Engenharia Elétrica Industrial",
          provider: "Ultratech Sistemas",
          areaServed: "Rio Grande do Sul e Santa Catarina",
          description:
            "Projetos elétricos industriais e prediais com foco em eficiência energética e conformidade normativa.",
          url: "https://ultratechsistemas.com.br/#servicos",
        },
        {
          serviceType: "Termografia Elétrica",
          provider: "Ultratech Sistemas",
          areaServed: "Rio Grande do Sul e Santa Catarina",
          description:
            "Inspeção termográfica de equipamentos elétricos para identificação de pontos de aquecimento e falhas.",
          url: "https://ultratechsistemas.com.br/#servicos",
        },
        {
          serviceType: "Consultoria Técnica",
          provider: "Ultratech Sistemas",
          areaServed: "Rio Grande do Sul e Santa Catarina",
          description:
            "Consultoria especializada em energia solar e elétrica para integradores e empresas do setor energético.",
          url: "https://ultratechsistemas.com.br/#servicos",
        },
      ],
      ej = [
        {
          name: "Curso de Energia Solar Fotovoltaica",
          description:
            "Curso completo de energia solar com prática em campo, certificado e suporte pós-curso. Aprenda desde o dimensionamento até a homologação de sistemas fotovoltaicos.",
          image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
          price: "1497.00",
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
          url: "https://ultratechsistemas.com.br/#cursos",
          ratingValue: "4.9",
          reviewCount: "112",
        },
        {
          name: "Curso de Engenharia Elétrica Industrial",
          description:
            "Capacitação em projetos elétricos industriais com foco em eficiência energética e conformidade normativa.",
          image: "https://ultratechsistemas.com.br/images/industrial.webp",
          price: "1297.00",
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
          url: "https://ultratechsistemas.com.br/#cursos",
          ratingValue: "4.8",
          reviewCount: "89",
        },
        {
          name: "Curso de SPDA e Aterramento",
          description:
            "Treinamento especializado em sistemas de proteção contra descargas atmosféricas e aterramento elétrico.",
          image: "https://ultratechsistemas.com.br/images/aterramento.webp",
          price: "997.00",
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
          url: "https://ultratechsistemas.com.br/#cursos",
          ratingValue: "4.7",
          reviewCount: "67",
        },
      ],
      ev = [
        {
          question: "Quanto tempo demora a homologação de um sistema solar?",
          answer:
            "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia. Com nossa consultoria especializada, conseguimos acelerar este processo.",
        },
        {
          question: "O laudo SPDA precisa de ART?",
          answer:
            "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado no CREA.",
        },
        {
          question: "Vocês atendem outras regiões além do RS e SC?",
          answer:
            "Sim, atendemos todo o Brasil através de consultoria remota e deslocamento quando necessário.",
        },
        {
          question: "Qual a garantia dos projetos elaborados?",
          answer:
            "Oferecemos garantia de 12 meses para todos os projetos, com suporte técnico especializado durante todo o período.",
        },
        {
          question: "Os cursos emitem certificado válido?",
          answer:
            "Sim, todos os nossos cursos emitem certificado válido e reconhecido pelo mercado, com carga horária adequada para cada modalidade.",
        },
        {
          question: "Como funciona o suporte pós-curso?",
          answer:
            "Oferecemos 6 meses de suporte gratuito via WhatsApp e email, além de acesso ao grupo exclusivo de alunos no Telegram.",
        },
        {
          question: "Qual a diferença entre os planos Ultra, Power e UltraPower?",
          answer:
            "O plano Ultra é ideal para iniciantes com 2 projetos/mês. O Power é o mais vendido com 5 projetos/mês e SLA de 72h. O UltraPower oferece 12 projetos/mês com engenheiro dedicado e SLA de 24-48h.",
        },
        {
          question: "Posso cancelar meu plano a qualquer momento?",
          answer:
            "Sim, não há fidelidade. O cancelamento pode ser feito com aviso prévio de 30 dias, sem multas ou taxas adicionais.",
        },
        {
          question: "Como funciona o rollover de projetos?",
          answer:
            "Até 50% da franquia mensal pode ser acumulada por 30 dias, permitindo maior flexibilidade no uso dos projetos incluídos no plano.",
        },
        {
          question: "Qual o custo de projetos excedentes?",
          answer:
            "Projetos excedentes custam R$ 449 (Ultra), R$ 399 (Power) ou R$ 349 (UltraPower) cada, com desconto progressivo conforme o plano escolhido.",
        },
      ],
      ey = [
        {
          name: "Plano Ultra",
          description:
            "Ideal para iniciantes e baixo volume de projetos. Inclui 2 projetos por mês com SLA de até 5 dias úteis.",
          price: "690.00",
          priceCurrency: "BRL",
          billingIncrement: "P1M",
          url: "https://ultratechsistemas.com.br/#planos",
          features: [
            "2 projetos/mês incluídos (≤ 7,5 kW)",
            "Excedente: R$ 449 cada",
            "SLA: até 5 dias úteis",
            "1 revisão por projeto",
            "Suporte: horário comercial",
          ],
          category: "Projetos de Energia Solar",
          availability: "https://schema.org/InStock",
        },
        {
          name: "Plano Power",
          description:
            "Mais vendido! Para parceiros com fluxo constante. Inclui 5 projetos por mês com SLA de 72h e suporte prioritário.",
          price: "1990.00",
          priceCurrency: "BRL",
          billingIncrement: "P1M",
          url: "https://ultratechsistemas.com.br/#planos",
          features: [
            "5 projetos/mês incluídos (≤ 7,5 kW)",
            "Excedente: R$ 399 cada",
            "SLA: até 72h úteis",
            "2 revisões por projeto",
            "Suporte prioritário + painel",
          ],
          category: "Projetos de Energia Solar",
          availability: "https://schema.org/InStock",
        },
        {
          name: "Plano UltraPower",
          description:
            "Para alto volume e urgência. Inclui 12 projetos por mês com engenheiro dedicado e SLA de 24-48h.",
          price: "4990.00",
          priceCurrency: "BRL",
          billingIncrement: "P1M",
          url: "https://ultratechsistemas.com.br/#planos",
          features: [
            "12 projetos/mês incluídos (≤ 7,5 kW)",
            "Excedente: R$ 349 cada",
            "SLA: 24-48h úteis",
            "Revisões ilimitadas",
            "Engenheiro dedicado",
          ],
          category: "Projetos de Energia Solar",
          availability: "https://schema.org/InStock",
        },
      ];
    function eN(e) {
      let {
          includeServices: a = !1,
          includeCourses: s = !1,
          includeFAQ: r = !1,
          includePlans: o = !1,
          customServices: i = [],
          customCourses: l = [],
          customFAQ: n = [],
          customPlans: c = [],
        } = e,
        d = i.length > 0 ? i : ef,
        m = l.length > 0 ? l : ej,
        x = n.length > 0 ? n : ev,
        g = c.length > 0 ? c : ey;
      return (0, t.jsxs)(t.Fragment, {
        children: [
          a &&
            d.map((e, a) =>
              (0, t.jsx)(
                eb.default,
                {
                  id: "json-ld-service-".concat(a),
                  type: "application/ld+json",
                  strategy: "afterInteractive",
                  dangerouslySetInnerHTML: {
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "Service",
                      serviceType: e.serviceType,
                      provider: { "@type": "Organization", name: e.provider },
                      areaServed: { "@type": "Place", name: e.areaServed },
                      description: e.description,
                      url: e.url,
                    }),
                  },
                },
                "service-".concat(a)
              )
            ),
          s &&
            m.map((e, a) =>
              (0, t.jsx)(
                eb.default,
                {
                  id: "json-ld-course-".concat(a),
                  type: "application/ld+json",
                  strategy: "afterInteractive",
                  dangerouslySetInnerHTML: {
                    __html: JSON.stringify(
                      (function (e) {
                        let a = {
                          "@context": "https://schema.org",
                          "@type": "Product",
                          name: e.name,
                          image: e.image,
                          description: e.description,
                          brand: { "@type": "Brand", name: "Ultratech Sistemas" },
                          offers: {
                            "@type": "Offer",
                            url: e.url,
                            priceCurrency: e.priceCurrency,
                            price: e.price,
                            availability: e.availability,
                          },
                        };
                        return (
                          e.ratingValue &&
                            e.reviewCount &&
                            (a.aggregateRating = {
                              "@type": "AggregateRating",
                              ratingValue: e.ratingValue,
                              reviewCount: e.reviewCount,
                            }),
                          a
                        );
                      })(e)
                    ),
                  },
                },
                "course-".concat(a)
              )
            ),
          r &&
            (0, t.jsx)(eb.default, {
              id: "json-ld-faq",
              type: "application/ld+json",
              strategy: "afterInteractive",
              dangerouslySetInnerHTML: {
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: x.map((e) => ({
                    "@type": "Question",
                    name: e.question,
                    acceptedAnswer: { "@type": "Answer", text: e.answer },
                  })),
                }),
              },
            }),
          o &&
            g.map((e, a) =>
              (0, t.jsx)(
                eb.default,
                {
                  id: "json-ld-plan-".concat(a),
                  type: "application/ld+json",
                  strategy: "afterInteractive",
                  dangerouslySetInnerHTML: {
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "Product",
                      name: e.name,
                      description: e.description,
                      category: e.category,
                      brand: { "@type": "Brand", name: "Ultratech Sistemas" },
                      offers: {
                        "@type": "Offer",
                        url: e.url,
                        priceCurrency: e.priceCurrency,
                        price: e.price,
                        priceSpecification: {
                          "@type": "RecurringPaymentsPriceSpecification",
                          price: e.price,
                          priceCurrency: e.priceCurrency,
                          billingIncrement: e.billingIncrement,
                        },
                        availability: e.availability,
                        seller: { "@type": "Organization", name: "Ultratech Sistemas" },
                      },
                      additionalProperty: e.features.map((e, a) => ({
                        "@type": "PropertyValue",
                        name: "Recurso ".concat(a + 1),
                        value: e,
                      })),
                    }),
                  },
                },
                "plan-".concat(a)
              )
            ),
          o &&
            g.map((e, a) =>
              (0, t.jsx)(
                eb.default,
                {
                  id: "json-ld-software-".concat(a),
                  type: "application/ld+json",
                  strategy: "afterInteractive",
                  dangerouslySetInnerHTML: {
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "SoftwareApplication",
                      name: e.name,
                      description: e.description,
                      applicationCategory: "BusinessApplication",
                      operatingSystem: "Web",
                      offers: {
                        "@type": "Offer",
                        url: e.url,
                        priceCurrency: e.priceCurrency,
                        price: e.price,
                        priceSpecification: {
                          "@type": "RecurringPaymentsPriceSpecification",
                          price: e.price,
                          priceCurrency: e.priceCurrency,
                          billingIncrement: e.billingIncrement,
                        },
                        availability: e.availability,
                      },
                      provider: {
                        "@type": "Organization",
                        name: "Ultratech Sistemas",
                        url: "https://ultratechsistemas.com.br",
                      },
                      featureList: e.features,
                    }),
                  },
                },
                "software-".concat(a)
              )
            ),
        ],
      });
    }
    function ew(e) {
      let { sections: a = [], cards: s = [] } = e,
        r = {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
          description:
            "Empresa especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético",
          url: "https://ultratechsistemas.com.br",
          mainEntity: a.map((e) => ({
            "@type": "WebPageElement",
            name: e.title,
            description: e.description,
            url: "https://ultratechsistemas.com.br/#".concat(e.id),
            isPartOf: { "@type": "WebPage", url: "https://ultratechsistemas.com.br" },
          })),
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://ultratechsistemas.com.br",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Serviços",
                item: "https://ultratechsistemas.com.br/#servicos",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Cursos",
                item: "https://ultratechsistemas.com.br/#cursos",
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "Planos",
                item: "https://ultratechsistemas.com.br/#planos",
              },
              {
                "@type": "ListItem",
                position: 5,
                name: "Contato",
                item: "https://ultratechsistemas.com.br/#contato",
              },
            ],
          },
        },
        o = {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Produtos e Serviços Ultratech Sistemas",
          description: "Lista de produtos e serviços oferecidos pela Ultratech Sistemas",
          itemListElement: s.map((e, a) => ({
            "@type": "Product",
            position: a + 1,
            name: e.title,
            description: e.description,
            category: e.category,
            brand: { "@type": "Brand", name: "Ultratech Sistemas" },
            offers: e.price
              ? {
                  "@type": "Offer",
                  price: e.price,
                  priceCurrency: "BRL",
                  availability: "https://schema.org/InStock",
                }
              : void 0,
          })),
        };
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: { __html: JSON.stringify(r) },
          }),
          s.length > 0 &&
            (0, t.jsx)("script", {
              type: "application/ld+json",
              dangerouslySetInnerHTML: { __html: JSON.stringify(o) },
            }),
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Quanto tempo demora a homologação de um sistema solar?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia. Com nossa consultoria especializada, conseguimos acelerar este processo.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "O laudo SPDA precisa de ART?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado no CREA.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Vocês atendem outras regiões além do RS e SC?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Sim, atendemos todo o Brasil através de consultoria remota e deslocamento quando necessário.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Qual a garantia dos projetos elaborados?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Oferecemos garantia de 12 meses para todos os projetos, com suporte técnico especializado durante todo o período.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Os cursos emitem certificado válido?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Sim, todos os nossos cursos emitem certificado válido e reconhecido pelo mercado, com carga horária adequada para cada modalidade.",
                    },
                  },
                ],
              }),
            },
          }),
          (0, t.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
                image: "https://ultratechsistemas.com.br/images/Logo_ULTRATECH_HorizontalRGB.png",
                "@id": "https://ultratechsistemas.com.br",
                url: "https://ultratechsistemas.com.br",
                telephone: "+55-54-99214-3922",
                email: "ultratechsistemas@gmail.com",
                priceRange: "$$",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Rua Henrique Leonardi, 645",
                  addressLocality: "Caxias do Sul",
                  addressRegion: "RS",
                  postalCode: "95084-020",
                  addressCountry: "BR",
                },
                geo: { "@type": "GeoCoordinates", latitude: -29.167, longitude: -51.179 },
                openingHours: "Mo-Fr 09:00-18:00",
                foundingDate: "2019",
                numberOfEmployees: "5-10",
                areaServed: "Rio Grande do Sul e Santa Catarina",
                sameAs: [
                  "https://www.facebook.com/ultratechsistemas",
                  "https://www.instagram.com/ultratechsistemas",
                  "https://www.linkedin.com/company/ultratechsistemas",
                ],
              }),
            },
          }),
        ],
      });
    }
    function ek() {
      let [e, a] = (0, s.useState)(!1);
      return (0, t.jsxs)("div", {
        className: "font-sans",
        children: [
          (0, t.jsx)(j, { onOpenPricePopup: () => a(!0) }),
          (0, t.jsx)(y, { onOpenPricePopup: () => a(!0) }),
          (0, t.jsx)(N, {}),
          (0, t.jsx)(w, {}),
          (0, t.jsx)(S, {}),
          (0, t.jsx)(P, {}),
          (0, t.jsx)(C, {}),
          (0, t.jsx)(E, {}),
          (0, t.jsx)(q, {}),
          (0, t.jsx)(H, { onOpenPricePopup: () => a(!0) }),
          (0, t.jsx)($, {}),
          (0, t.jsx)(K, { onOpenPricePopup: () => a(!0) }),
          (0, t.jsx)(ea, {}),
          (0, t.jsx)(et, {}),
          (0, t.jsx)(ep, { isOpen: e, onClose: () => a(!1) }),
          (0, t.jsx)(ei, {}),
          (0, t.jsx)(eh, {}),
          (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(m, {}), (0, t.jsx)(h, {})] }),
          (0, t.jsx)(eN, {
            includeServices: !0,
            includeCourses: !0,
            includeFAQ: !0,
            includePlans: !0,
          }),
          (0, t.jsx)(ew, {
            sections: [
              {
                id: "servicos",
                title: "Nossos Serviços",
                description:
                  "Soluções técnicas especializadas para diferentes perfis de clientes no setor energético",
                type: "Service",
              },
              {
                id: "cursos",
                title: "Cursos Especializados",
                description: "Capacitação técnica em energia solar e engenharia elétrica",
                type: "Course",
              },
              {
                id: "planos",
                title: "Planos de Projetos",
                description:
                  "Planos de assinatura para projetos de energia solar e engenharia elétrica",
                type: "Product",
              },
              {
                id: "sobre",
                title: "Sobre Nós",
                description:
                  "Conheça a Ultratech Sistemas e nossa equipe de engenheiros especializados",
                type: "AboutPage",
              },
              {
                id: "contato",
                title: "Contato",
                description: "Entre em contato conosco para solicitar orçamentos e informações",
                type: "ContactPage",
              },
            ],
            cards: [
              {
                title: "Plano Ultra",
                description: "Para iniciantes / baixo volume",
                price: "690.00",
                category: "Plano de Assinatura",
              },
              {
                title: "Plano Power",
                description: "Para parceiros com fluxo constante",
                price: "1990.00",
                category: "Plano de Assinatura",
              },
              {
                title: "Plano UltraPower",
                description: "Para alto volume / urgência",
                price: "4990.00",
                category: "Plano de Assinatura",
              },
              {
                title: "Curso de Energia Solar Fotovoltaica",
                description: "Capacitação em energia solar com prática em campo",
                price: "1497.00",
                category: "Curso",
              },
              {
                title: "Curso de Engenharia Elétrica Industrial",
                description: "Capacitação em projetos elétricos industriais",
                price: "1297.00",
                category: "Curso",
              },
              {
                title: "Curso de SPDA e Aterramento",
                description: "Treinamento especializado em sistemas de proteção",
                price: "997.00",
                category: "Curso",
              },
            ],
          }),
        ],
      });
    }
  },
]);
