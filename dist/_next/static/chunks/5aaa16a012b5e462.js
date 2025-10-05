(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  22924,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let a = (e) => {};
  },
  16632,
  16528,
  (e) => {
    "use strict";
    (e.s(["CheckCircle", () => o], 16632), e.s(["default", () => i], 16528));
    var t = e.i(5623);
    let r = (e) => {
        let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) =>
          r ? r.toUpperCase() : t.toLowerCase()
        );
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      a = function () {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
        return t
          .filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t)
          .join(" ")
          .trim();
      };
    var n = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };
    let s = (0, t.forwardRef)((e, r) => {
        let {
          color: s = "currentColor",
          size: i = 24,
          strokeWidth: o = 2,
          absoluteStrokeWidth: l,
          className: c = "",
          children: d,
          iconNode: u,
          ...f
        } = e;
        return (0, t.createElement)(
          "svg",
          {
            ref: r,
            ...n,
            width: i,
            height: i,
            stroke: s,
            strokeWidth: l ? (24 * Number(o)) / Number(i) : o,
            className: a("lucide", c),
            ...(!d &&
              !((e) => {
                for (let t in e)
                  if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
              })(f) && { "aria-hidden": "true" }),
            ...f,
          },
          [
            ...u.map((e) => {
              let [r, a] = e;
              return (0, t.createElement)(r, a);
            }),
            ...(Array.isArray(d) ? d : [d]),
          ]
        );
      }),
      i = (e, n) => {
        let i = (0, t.forwardRef)((i, o) => {
          let { className: l, ...c } = i;
          return (0, t.createElement)(s, {
            ref: o,
            iconNode: n,
            className: a(
              "lucide-".concat(
                r(e)
                  .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                  .toLowerCase()
              ),
              "lucide-".concat(e),
              l
            ),
            ...c,
          });
        });
        return ((i.displayName = r(e)), i);
      },
      o = i("circle-check-big", [
        ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
        ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
      ]);
  },
  36388,
  (e) => {
    "use strict";
    e.s(["Cookie", () => t], 36388);
    let t = (0, e.i(16528).default)("cookie", [
      ["path", { d: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5", key: "laymnq" }],
      ["path", { d: "M8.5 8.5v.01", key: "ue8clq" }],
      ["path", { d: "M16 15.5v.01", key: "14dtrp" }],
      ["path", { d: "M12 12v.01", key: "u5ubse" }],
      ["path", { d: "M11 17v.01", key: "1hyl5a" }],
      ["path", { d: "M7 14v.01", key: "uct60s" }],
    ]);
  },
  71,
  (e) => {
    "use strict";
    e.s(["Settings", () => t], 71);
    let t = (0, e.i(16528).default)("settings", [
      [
        "path",
        {
          d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
          key: "1i5ecw",
        },
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ]);
  },
  66864,
  (e) => {
    "use strict";
    e.s(["Shield", () => t], 66864);
    let t = (0, e.i(16528).default)("shield", [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y",
        },
      ],
    ]);
  },
  86385,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        cancelIdleCallback: function () {
          return n;
        },
        requestIdleCallback: function () {
          return a;
        },
      }));
    let a =
        ("undefined" != typeof self &&
          self.requestIdleCallback &&
          self.requestIdleCallback.bind(window)) ||
        function (e) {
          let t = Date.now();
          return self.setTimeout(function () {
            e({
              didTimeout: !1,
              timeRemaining: function () {
                return Math.max(0, 50 - (Date.now() - t));
              },
            });
          }, 1);
        },
      n =
        ("undefined" != typeof self &&
          self.cancelIdleCallback &&
          self.cancelIdleCallback.bind(window)) ||
        function (e) {
          return clearTimeout(e);
        };
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  73763,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        default: function () {
          return x;
        },
        handleClientScriptLoad: function () {
          return m;
        },
        initScriptLoader: function () {
          return h;
        },
      }));
    let a = e.r(32207),
      n = e.r(32076),
      s = e.r(58083),
      i = a._(e.r(13741)),
      o = n._(e.r(5623)),
      l = e.r(80018),
      c = e.r(61174),
      d = e.r(86385),
      u = new Map(),
      f = new Set(),
      g = (e) => {
        let {
            src: t,
            id: r,
            onLoad: a = () => {},
            onReady: n = null,
            dangerouslySetInnerHTML: s,
            children: o = "",
            strategy: l = "afterInteractive",
            onError: d,
            stylesheets: g,
          } = e,
          m = r || t;
        if (m && f.has(m)) return;
        if (u.has(t)) {
          (f.add(m), u.get(t).then(a, d));
          return;
        }
        let h = () => {
            (n && n(), f.add(m));
          },
          y = document.createElement("script"),
          x = new Promise((e, t) => {
            (y.addEventListener("load", function (t) {
              (e(), a && a.call(this, t), h());
            }),
              y.addEventListener("error", function (e) {
                t(e);
              }));
          }).catch(function (e) {
            d && d(e);
          });
        (s
          ? ((y.innerHTML = s.__html || ""), h())
          : o
            ? ((y.textContent = "string" == typeof o ? o : Array.isArray(o) ? o.join("") : ""), h())
            : t && ((y.src = t), u.set(t, x)),
          (0, c.setAttributesFromProps)(y, e),
          "worker" === l && y.setAttribute("type", "text/partytown"),
          y.setAttribute("data-nscript", l),
          g &&
            ((e) => {
              if (i.default.preinit)
                return e.forEach((e) => {
                  i.default.preinit(e, { as: "style" });
                });
              if ("undefined" != typeof window) {
                let t = document.head;
                e.forEach((e) => {
                  let r = document.createElement("link");
                  ((r.type = "text/css"), (r.rel = "stylesheet"), (r.href = e), t.appendChild(r));
                });
              }
            })(g),
          document.body.appendChild(y));
      };
    function m(e) {
      let { strategy: t = "afterInteractive" } = e;
      "lazyOnload" === t
        ? window.addEventListener("load", () => {
            (0, d.requestIdleCallback)(() => g(e));
          })
        : g(e);
    }
    function h(e) {
      (e.forEach(m),
        [
          ...document.querySelectorAll('[data-nscript="beforeInteractive"]'),
          ...document.querySelectorAll('[data-nscript="beforePageRender"]'),
        ].forEach((e) => {
          let t = e.id || e.getAttribute("src");
          f.add(t);
        }));
    }
    function y(e) {
      let {
          id: t,
          src: r = "",
          onLoad: a = () => {},
          onReady: n = null,
          strategy: c = "afterInteractive",
          onError: u,
          stylesheets: m,
          ...h
        } = e,
        {
          updateScripts: y,
          scripts: x,
          getIsSsr: p,
          appDir: b,
          nonce: k,
        } = (0, o.useContext)(l.HeadManagerContext);
      k = h.nonce || k;
      let v = (0, o.useRef)(!1);
      (0, o.useEffect)(() => {
        let e = t || r;
        v.current || (n && e && f.has(e) && n(), (v.current = !0));
      }, [n, t, r]);
      let j = (0, o.useRef)(!1);
      if (
        ((0, o.useEffect)(() => {
          if (!j.current) {
            if ("afterInteractive" === c) g(e);
            else
              "lazyOnload" === c &&
                ("complete" === document.readyState
                  ? (0, d.requestIdleCallback)(() => g(e))
                  : window.addEventListener("load", () => {
                      (0, d.requestIdleCallback)(() => g(e));
                    }));
            j.current = !0;
          }
        }, [e, c]),
        ("beforeInteractive" === c || "worker" === c) &&
          (y
            ? ((x[c] = (x[c] || []).concat([
                { id: t, src: r, onLoad: a, onReady: n, onError: u, ...h, nonce: k },
              ])),
              y(x))
            : p && p()
              ? f.add(t || r)
              : p && !p() && g({ ...e, nonce: k })),
        b)
      ) {
        if (
          (m &&
            m.forEach((e) => {
              i.default.preinit(e, { as: "style" });
            }),
          "beforeInteractive" === c)
        )
          if (!r)
            return (
              h.dangerouslySetInnerHTML &&
                ((h.children = h.dangerouslySetInnerHTML.__html), delete h.dangerouslySetInnerHTML),
              (0, s.jsx)("script", {
                nonce: k,
                dangerouslySetInnerHTML: {
                  __html:
                    "(self.__next_s=self.__next_s||[]).push(" +
                    JSON.stringify([0, { ...h, id: t }]) +
                    ")",
                },
              })
            );
          else
            return (
              i.default.preload(
                r,
                h.integrity
                  ? { as: "script", integrity: h.integrity, nonce: k, crossOrigin: h.crossOrigin }
                  : { as: "script", nonce: k, crossOrigin: h.crossOrigin }
              ),
              (0, s.jsx)("script", {
                nonce: k,
                dangerouslySetInnerHTML: {
                  __html:
                    "(self.__next_s=self.__next_s||[]).push(" +
                    JSON.stringify([r, { ...h, id: t }]) +
                    ")",
                },
              })
            );
        "afterInteractive" === c &&
          r &&
          i.default.preload(
            r,
            h.integrity
              ? { as: "script", integrity: h.integrity, nonce: k, crossOrigin: h.crossOrigin }
              : { as: "script", nonce: k, crossOrigin: h.crossOrigin }
          );
      }
      return null;
    }
    Object.defineProperty(y, "__nextScript", { value: !0 });
    let x = y;
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  11109,
  (e) => {
    "use strict";
    e.s(["X", () => t], 11109);
    let t = (0, e.i(16528).default)("x", [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ]);
  },
  27841,
  (e) => {
    "use strict";
    e.s(["default", () => l]);
    var t = e.i(58083),
      r = e.i(5623),
      a = e.i(36388),
      n = e.i(11109),
      s = e.i(71),
      i = e.i(66864),
      o = e.i(16632);
    function l() {
      let [e, l] = (0, r.useState)(!1),
        [c, d] = (0, r.useState)(!1),
        [u, f] = (0, r.useState)({ necessary: !0, analytics: !1, marketing: !1, preferences: !1 });
      (0, r.useEffect)(() => {
        g("cookie-consent") || l(!0);
      }, []);
      let g = (e) => {
          var t;
          if ("undefined" == typeof document) return null;
          let r = "; ".concat(document.cookie).split("; ".concat(e, "="));
          return (
            (2 === r.length && (null == (t = r.pop()) ? void 0 : t.split(";").shift())) || null
          );
        },
        m = function (e, t) {
          let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 365;
          if ("undefined" == typeof document) return;
          let a = new Date();
          (a.setTime(a.getTime() + 24 * r * 36e5),
            (document.cookie = ""
              .concat(e, "=")
              .concat(t, ";expires=")
              .concat(a.toUTCString(), ";path=/;SameSite=Lax")));
        },
        h = (e) => {
          "necessary" !== e && f((t) => ({ ...t, [e]: !t[e] }));
        };
      return e
        ? (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)("div", { className: "fixed inset-0 bg-black bg-opacity-50 z-50" }),
              (0, t.jsx)("div", {
                className:
                  "fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg",
                children: (0, t.jsx)("div", {
                  className: "max-w-7xl mx-auto p-6",
                  children: c
                    ? (0, t.jsxs)("div", {
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex items-center justify-between mb-6",
                            children: [
                              (0, t.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-white",
                                children: "Configurações de Cookies",
                              }),
                              (0, t.jsx)("button", {
                                onClick: () => d(!1),
                                className:
                                  "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300",
                                children: (0, t.jsx)(n.X, { className: "w-5 h-5" }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "space-y-4 mb-6",
                            children: [
                              (0, t.jsxs)("div", {
                                className:
                                  "flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                                children: [
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h4", {
                                        className: "font-medium text-gray-900 dark:text-white",
                                        children: "Cookies Necessários",
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-300",
                                        children: "Essenciais para o funcionamento básico do site",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsxs)("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                      (0, t.jsx)("span", {
                                        className: "text-xs text-gray-500 dark:text-gray-400",
                                        children: "Obrigatório",
                                      }),
                                      (0, t.jsx)("div", {
                                        className:
                                          "w-12 h-6 bg-orange-500 rounded-full flex items-center justify-end px-1",
                                        children: (0, t.jsx)(o.CheckCircle, {
                                          className: "w-4 h-4 text-white",
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className:
                                  "flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                                children: [
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h4", {
                                        className: "font-medium text-gray-900 dark:text-white",
                                        children: "Cookies de Analytics",
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-300",
                                        children: "Nos ajudam a entender como você usa o site",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("button", {
                                    onClick: () => h("analytics"),
                                    className:
                                      "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                                        u.analytics
                                          ? "bg-orange-500 justify-end"
                                          : "bg-gray-300 dark:bg-gray-600 justify-start"
                                      ),
                                    children: (0, t.jsx)("div", {
                                      className: "w-5 h-5 bg-white rounded-full shadow-sm",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className:
                                  "flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                                children: [
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h4", {
                                        className: "font-medium text-gray-900 dark:text-white",
                                        children: "Cookies de Marketing",
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-300",
                                        children: "Usados para personalizar anúncios e conteúdo",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("button", {
                                    onClick: () => h("marketing"),
                                    className:
                                      "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                                        u.marketing
                                          ? "bg-orange-500 justify-end"
                                          : "bg-gray-300 dark:bg-gray-600 justify-start"
                                      ),
                                    children: (0, t.jsx)("div", {
                                      className: "w-5 h-5 bg-white rounded-full shadow-sm",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className:
                                  "flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg",
                                children: [
                                  (0, t.jsxs)("div", {
                                    children: [
                                      (0, t.jsx)("h4", {
                                        className: "font-medium text-gray-900 dark:text-white",
                                        children: "Cookies de Preferências",
                                      }),
                                      (0, t.jsx)("p", {
                                        className: "text-sm text-gray-600 dark:text-gray-300",
                                        children: "Lembram suas configurações e preferências",
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("button", {
                                    onClick: () => h("preferences"),
                                    className:
                                      "w-12 h-6 rounded-full flex items-center transition-colors ".concat(
                                        u.preferences
                                          ? "bg-orange-500 justify-end"
                                          : "bg-gray-300 dark:bg-gray-600 justify-start"
                                      ),
                                    children: (0, t.jsx)("div", {
                                      className: "w-5 h-5 bg-white rounded-full shadow-sm",
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-3 justify-end",
                            children: [
                              (0, t.jsx)("button", {
                                onClick: () => d(!1),
                                className:
                                  "px-6 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                                children: "Cancelar",
                              }),
                              (0, t.jsx)("button", {
                                onClick: () => {
                                  (m(
                                    "cookie-consent",
                                    JSON.stringify({ ...u, timestamp: new Date().toISOString() })
                                  ),
                                    l(!1),
                                    d(!1),
                                    u.analytics && console.log("Analytics ativado"),
                                    u.marketing && console.log("Marketing ativado"));
                                },
                                className:
                                  "px-6 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium",
                                children: "Salvar Preferências",
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, t.jsxs)("div", {
                        className:
                          "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "flex-1",
                            children: [
                              (0, t.jsxs)("div", {
                                className: "flex items-center gap-3 mb-3",
                                children: [
                                  (0, t.jsx)(a.Cookie, { className: "w-6 h-6 text-orange-500" }),
                                  (0, t.jsx)("h3", {
                                    className:
                                      "text-lg font-semibold text-gray-900 dark:text-white",
                                    children: "Utilizamos Cookies",
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("p", {
                                className: "text-sm text-gray-600 dark:text-gray-300 mb-2",
                                children: [
                                  "Utilizamos cookies para melhorar sua experiência, analisar o tráfego do site e personalizar conteúdo. Ao continuar navegando, você concorda com nossa",
                                  " ",
                                  (0, t.jsx)("a", {
                                    href: "/politica-privacidade",
                                    className: "text-orange-500 hover:text-orange-600 underline",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: "Política de Privacidade",
                                  }),
                                  ".",
                                  " ",
                                  (0, t.jsx)("a", {
                                    href: "/configuracoes-cookies",
                                    className: "text-orange-500 hover:text-orange-600 underline",
                                    children: "Gerenciar cookies",
                                  }),
                                  ".",
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className:
                                  "flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400",
                                children: [
                                  (0, t.jsxs)("span", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      (0, t.jsx)(i.Shield, { className: "w-3 h-3" }),
                                      "LGPD Compliant",
                                    ],
                                  }),
                                  (0, t.jsxs)("span", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      (0, t.jsx)(o.CheckCircle, { className: "w-3 h-3" }),
                                      "GDPR Compliant",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-3",
                            children: [
                              (0, t.jsxs)("button", {
                                onClick: () => d(!0),
                                className:
                                  "flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors",
                                children: [
                                  (0, t.jsx)(s.Settings, { className: "w-4 h-4" }),
                                  "Personalizar",
                                ],
                              }),
                              (0, t.jsx)("button", {
                                onClick: () => {
                                  (m(
                                    "cookie-consent",
                                    JSON.stringify({
                                      necessary: !0,
                                      analytics: !1,
                                      marketing: !1,
                                      preferences: !1,
                                      timestamp: new Date().toISOString(),
                                    })
                                  ),
                                    l(!1));
                                },
                                className:
                                  "px-6 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                                children: "Rejeitar Todos",
                              }),
                              (0, t.jsx)("button", {
                                onClick: () => {
                                  (m(
                                    "cookie-consent",
                                    JSON.stringify({
                                      necessary: !0,
                                      analytics: !0,
                                      marketing: !0,
                                      preferences: !0,
                                      timestamp: new Date().toISOString(),
                                    })
                                  ),
                                    l(!1),
                                    console.log("Analytics ativado"));
                                },
                                className:
                                  "px-6 py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors font-medium",
                                children: "Aceitar Todos",
                              }),
                            ],
                          }),
                        ],
                      }),
                }),
              }),
            ],
          })
        : null;
    }
  },
  8367,
  (e) => {
    "use strict";
    e.s(["default", () => n], 8367);
    var t = e.i(68536),
      r = e.i(58083),
      a = e.i(5623);
    function n(e) {
      let { children: n } = e,
        {
          canUseAnalytics: s,
          canUseMarketing: i,
          isLoading: o,
        } = (function () {
          let [e, t] = (0, a.useState)(null),
            [r, n] = (0, a.useState)(!0);
          (0, a.useEffect)(() => {
            let e = s("cookie-consent");
            if (e)
              try {
                let r = JSON.parse(e);
                t(r);
              } catch (e) {
                console.error("Erro ao parsear consentimento de cookies:", e);
              }
            n(!1);
          }, []);
          let s = (e) => {
              var t;
              if ("undefined" == typeof document) return null;
              let r = "; ".concat(document.cookie).split("; ".concat(e, "="));
              return (
                (2 === r.length && (null == (t = r.pop()) ? void 0 : t.split(";").shift())) || null
              );
            },
            i = (t) => !!e && e[t];
          return {
            consent: e,
            isLoading: r,
            hasConsent: i,
            canUseAnalytics: () => i("analytics"),
            canUseMarketing: () => i("marketing"),
            canUsePreferences: () => i("preferences"),
            setCookie: function (e, t) {
              let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 365;
              if ("undefined" == typeof document) return;
              let a = new Date();
              (a.setTime(a.getTime() + 24 * r * 36e5),
                (document.cookie = ""
                  .concat(e, "=")
                  .concat(t, ";expires=")
                  .concat(a.toUTCString(), ";path=/;SameSite=Lax")));
            },
            getCookie: s,
          };
        })();
      (0, a.useEffect)(() => {
        !o &&
          (window.dataLayer &&
            window.dataLayer.push({
              event: "gtm.init",
              gtm: {
                consent: {
                  analytics_storage: s() ? "granted" : "denied",
                  ad_storage: i() ? "granted" : "denied",
                  ad_user_data: i() ? "granted" : "denied",
                  ad_personalization: i() ? "granted" : "denied",
                  functionality_storage: "granted",
                  personalization_storage: i() ? "granted" : "denied",
                  security_storage: "granted",
                },
              },
            }),
          s() ? l(!0) : l(!1),
          i() && c(),
          i() && d());
      }, [s, i, o]);
      let l = (e) => {
          "function" == typeof window.gtag &&
            window.gtag("consent", "update", {
              analytics_storage: e ? "granted" : "denied",
              ad_storage: "denied",
              ad_user_data: "denied",
              ad_personalization: "denied",
            });
        },
        c = () => {
          if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
          let e = document.createElement("script");
          ((e.async = !0),
            (e.src =
              "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=".concat(
                "ca-pub-2168289191342379"
              )),
            (e.crossOrigin = "anonymous"),
            document.head.appendChild(e));
        },
        d = () => {
          if ("function" == typeof window.fbq) return;
          let e = document.createElement("script");
          ((e.innerHTML =
            "\n      !function(f,b,e,v,n,t,s)\n      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?\n      n.callMethod.apply(n,arguments):n.queue.push(arguments)};\n      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';\n      n.queue=[];t=b.createElement(e);t.async=!0;\n      t.src=v;s=b.getElementsByTagName(e)[0];\n      s.parentNode.insertBefore(t,s)}(window, document,'script',\n      'https://connect.facebook.net/en_US/fbevents.js');\n      fbq('init', '".concat(
              t.default.env.NEXT_PUBLIC_FB_PIXEL_ID,
              "');\n      fbq('track', 'PageView');\n    "
            )),
            document.head.appendChild(e));
        };
      return (0, r.jsx)(r.Fragment, { children: n });
    }
  },
  82198,
  (e) => {
    "use strict";
    e.s(["default", () => r]);
    var t = e.i(5623);
    function r() {
      return (
        (0, t.useEffect)(() => {
          let e = setTimeout(() => {
            try {
              let e = localStorage.getItem("theme"),
                t = document.documentElement;
              "dark" === e
                ? (t.classList.add("dark"), t.setAttribute("data-theme", "dark"))
                : (t.classList.remove("dark"), t.setAttribute("data-theme", "light"));
            } catch (e) {
              (document.documentElement.classList.remove("dark"),
                document.documentElement.setAttribute("data-theme", "light"));
            }
          }, 100);
          return () => clearTimeout(e);
        }, []),
        null
      );
    }
  },
]);
