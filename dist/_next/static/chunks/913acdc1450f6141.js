(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  64315,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let n = e.r(5623);
    function o(e, t) {
      let r = (0, n.useRef)(null),
        o = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = o.current;
            t && ((o.current = null), t());
          } else (e && (r.current = i(e, n)), t && (o.current = i(t, n)));
        },
        [e, t]
      );
    }
    function i(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  76755,
  (e, t, r) => {
    "use strict";
    function n(e) {
      let {
          widthInt: t,
          heightInt: r,
          blurWidth: n,
          blurHeight: o,
          blurDataURL: i,
          objectFit: a,
        } = e,
        l = n ? 40 * n : t,
        u = o ? 40 * o : r,
        s = l && u ? "viewBox='0 0 " + l + " " + u + "'" : "";
      return (
        "%3Csvg xmlns='http://www.w3.org/2000/svg' " +
        s +
        "%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='" +
        (s ? "none" : "contain" === a ? "xMidYMid" : "cover" === a ? "xMidYMid slice" : "none") +
        "' style='filter: url(%23b);' href='" +
        i +
        "'/%3E%3C/svg%3E"
      );
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
  },
  408,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        VALID_LOADERS: function () {
          return n;
        },
        imageConfigDefault: function () {
          return o;
        },
      }));
    let n = ["default", "imgix", "cloudinary", "akamai", "custom"],
      o = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 60,
        formats: ["image/webp"],
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: void 0,
        unoptimized: !1,
      };
  },
  27248,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function () {
          return u;
        },
      }),
      e.r(22924));
    let n = e.r(76755),
      o = e.r(408),
      i = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function a(e) {
      return void 0 !== e.default;
    }
    function l(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
          ? Number.isFinite(e)
            ? e
            : NaN
          : "string" == typeof e && /^[0-9]+$/.test(e)
            ? parseInt(e, 10)
            : NaN;
    }
    function u(e, t) {
      var r, u;
      let s,
        c,
        d,
        {
          src: f,
          sizes: p,
          unoptimized: g = !1,
          priority: m = !1,
          loading: h,
          className: y,
          quality: b,
          width: v,
          height: _,
          fill: x = !1,
          style: j,
          overrideSrc: P,
          onLoad: w,
          onLoadingComplete: O,
          placeholder: S = "empty",
          blurDataURL: E,
          fetchPriority: C,
          decoding: R = "async",
          layout: M,
          objectFit: N,
          objectPosition: I,
          lazyBoundary: A,
          lazyRoot: T,
          ...k
        } = e,
        { imgConf: z, showAltText: U, blurComplete: L, defaultLoader: D } = t,
        F = z || o.imageConfigDefault;
      if ("allSizes" in F) s = F;
      else {
        let e = [...F.deviceSizes, ...F.imageSizes].sort((e, t) => e - t),
          t = F.deviceSizes.sort((e, t) => e - t),
          n = null == (r = F.qualities) ? void 0 : r.sort((e, t) => e - t);
        s = { ...F, allSizes: e, deviceSizes: t, qualities: n };
      }
      if (void 0 === D)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let B = k.loader || D;
      (delete k.loader, delete k.srcSet);
      let q = "__next_img_default" in B;
      if (q) {
        if ("custom" === s.loader)
          throw Object.defineProperty(
            Error(
              'Image with src "' +
                f +
                '" is missing "loader" prop.\nRead more: https://nextjs.org/docs/messages/next-image-missing-loader'
            ),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 }
          );
      } else {
        let e = B;
        B = (t) => {
          let { config: r, ...n } = t;
          return e(n);
        };
      }
      if (M) {
        "fill" === M && (x = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[M];
        e && (j = { ...j, ...e });
        let t = { responsive: "100vw", fill: "100vw" }[M];
        t && !p && (p = t);
      }
      let G = "",
        K = l(v),
        W = l(_);
      if ((u = f) && "object" == typeof u && (a(u) || void 0 !== u.src)) {
        let e = a(f) ? f.default : f;
        if (!e.src)
          throw Object.defineProperty(
            Error(
              "An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received " +
                JSON.stringify(e)
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 }
          );
        if (!e.height || !e.width)
          throw Object.defineProperty(
            Error(
              "An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received " +
                JSON.stringify(e)
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 }
          );
        if (((c = e.blurWidth), (d = e.blurHeight), (E = E || e.blurDataURL), (G = e.src), !x))
          if (K || W) {
            if (K && !W) {
              let t = K / e.width;
              W = Math.round(e.height * t);
            } else if (!K && W) {
              let t = W / e.height;
              K = Math.round(e.width * t);
            }
          } else ((K = e.width), (W = e.height));
      }
      let V = !m && ("lazy" === h || void 0 === h);
      ((!(f = "string" == typeof f ? f : G) || f.startsWith("data:") || f.startsWith("blob:")) &&
        ((g = !0), (V = !1)),
        s.unoptimized && (g = !0),
        q && !s.dangerouslyAllowSVG && f.split("?", 1)[0].endsWith(".svg") && (g = !0));
      let X = l(b),
        H = Object.assign(
          x
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: N,
                objectPosition: I,
              }
            : {},
          U ? {} : { color: "transparent" },
          j
        ),
        J =
          L || "empty" === S
            ? null
            : "blur" === S
              ? 'url("data:image/svg+xml;charset=utf-8,' +
                (0, n.getImageBlurSvg)({
                  widthInt: K,
                  heightInt: W,
                  blurWidth: c,
                  blurHeight: d,
                  blurDataURL: E || "",
                  objectFit: H.objectFit,
                }) +
                '")'
              : 'url("' + S + '")',
        Q = i.includes(H.objectFit)
          ? "fill" === H.objectFit
            ? "100% 100%"
            : "cover"
          : H.objectFit,
        $ = J
          ? {
              backgroundSize: Q,
              backgroundPosition: H.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: J,
            }
          : {},
        Y = (function (e) {
          let { config: t, src: r, unoptimized: n, width: o, quality: i, sizes: a, loader: l } = e;
          if (n) return { src: r, srcSet: void 0, sizes: void 0 };
          let { widths: u, kind: s } = (function (e, t, r) {
              let { deviceSizes: n, allSizes: o } = e;
              if (r) {
                let e = /(^|\s)(1?\d?\d)vw/g,
                  t = [];
                for (let n; (n = e.exec(r)); ) t.push(parseInt(n[2]));
                if (t.length) {
                  let e = 0.01 * Math.min(...t);
                  return { widths: o.filter((t) => t >= n[0] * e), kind: "w" };
                }
                return { widths: o, kind: "w" };
              }
              return "number" != typeof t
                ? { widths: n, kind: "w" }
                : {
                    widths: [
                      ...new Set([t, 2 * t].map((e) => o.find((t) => t >= e) || o[o.length - 1])),
                    ],
                    kind: "x",
                  };
            })(t, o, a),
            c = u.length - 1;
          return {
            sizes: a || "w" !== s ? a : "100vw",
            srcSet: u
              .map(
                (e, n) =>
                  l({ config: t, src: r, quality: i, width: e }) + " " + ("w" === s ? e : n + 1) + s
              )
              .join(", "),
            src: l({ config: t, src: r, quality: i, width: u[c] }),
          };
        })({ config: s, src: f, unoptimized: g, width: K, quality: X, sizes: p, loader: B });
      return {
        props: {
          ...k,
          loading: V ? "lazy" : h,
          fetchPriority: C,
          width: K,
          height: W,
          decoding: R,
          className: y,
          style: { ...H, ...$ },
          sizes: Y.sizes,
          srcSet: Y.srcSet,
          src: P || Y.src,
        },
        meta: { unoptimized: g, priority: m, placeholder: S, fill: x },
      };
    }
  },
  27118,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return l;
        },
      }));
    let n = e.r(5623),
      o = "undefined" == typeof window,
      i = o ? () => {} : n.useLayoutEffect,
      a = o ? () => {} : n.useEffect;
    function l(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function l() {
        if (t && t.mountedInstances) {
          let o = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
          t.updateHead(r(o, e));
        }
      }
      if (o) {
        var u;
        (null == t || null == (u = t.mountedInstances) || u.add(e.children), l());
      }
      return (
        i(() => {
          var r;
          return (
            null == t || null == (r = t.mountedInstances) || r.add(e.children),
            () => {
              var r;
              null == t || null == (r = t.mountedInstances) || r.delete(e.children);
            }
          );
        }),
        i(
          () => (
            t && (t._pendingUpdate = l),
            () => {
              t && (t._pendingUpdate = l);
            }
          )
        ),
        a(
          () => (
            t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          )
        ),
        null
      );
    }
  },
  85618,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "AmpStateContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = e.r(32207)._(e.r(5623)).default.createContext({});
  },
  89995,
  (e, t, r) => {
    "use strict";
    function n(e) {
      let { ampFirst: t = !1, hybrid: r = !1, hasQuery: n = !1 } = void 0 === e ? {} : e;
      return t || (r && n);
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isInAmpMode", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
  },
  26386,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        default: function () {
          return m;
        },
        defaultHead: function () {
          return d;
        },
      }));
    let n = e.r(32207),
      o = e.r(32076),
      i = e.r(58083),
      a = o._(e.r(5623)),
      l = n._(e.r(27118)),
      u = e.r(85618),
      s = e.r(80018),
      c = e.r(89995);
    function d(e) {
      void 0 === e && (e = !1);
      let t = [(0, i.jsx)("meta", { charSet: "utf-8" }, "charset")];
      return (
        e ||
          t.push(
            (0, i.jsx)("meta", { name: "viewport", content: "width=device-width" }, "viewport")
          ),
        t
      );
    }
    function f(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === a.default.Fragment
          ? e.concat(
              a.default.Children.toArray(t.props.children).reduce(
                (e, t) => ("string" == typeof t || "number" == typeof t ? e : e.concat(t)),
                []
              )
            )
          : e.concat(t);
    }
    e.r(22924);
    let p = ["name", "httpEquiv", "charSet", "itemProp"];
    function g(e, t) {
      let { inAmpMode: r } = t;
      return e
        .reduce(f, [])
        .reverse()
        .concat(d(r).reverse())
        .filter(
          (function () {
            let e = new Set(),
              t = new Set(),
              r = new Set(),
              n = {};
            return (o) => {
              let i = !0,
                a = !1;
              if (o.key && "number" != typeof o.key && o.key.indexOf("$") > 0) {
                a = !0;
                let t = o.key.slice(o.key.indexOf("$") + 1);
                e.has(t) ? (i = !1) : e.add(t);
              }
              switch (o.type) {
                case "title":
                case "base":
                  t.has(o.type) ? (i = !1) : t.add(o.type);
                  break;
                case "meta":
                  for (let e = 0, t = p.length; e < t; e++) {
                    let t = p[e];
                    if (o.props.hasOwnProperty(t))
                      if ("charSet" === t) r.has(t) ? (i = !1) : r.add(t);
                      else {
                        let e = o.props[t],
                          r = n[t] || new Set();
                        ("name" !== t || !a) && r.has(e) ? (i = !1) : (r.add(e), (n[t] = r));
                      }
                  }
              }
              return i;
            };
          })()
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return a.default.cloneElement(e, { key: r });
        });
    }
    let m = function (e) {
      let { children: t } = e,
        r = (0, a.useContext)(u.AmpStateContext),
        n = (0, a.useContext)(s.HeadManagerContext);
      return (0, i.jsx)(l.default, {
        reduceComponentsToState: g,
        headManager: n,
        inAmpMode: (0, c.isInAmpMode)(r),
        children: t,
      });
    };
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  45581,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return i;
        },
      }));
    let n = e.r(32207)._(e.r(5623)),
      o = e.r(408),
      i = n.default.createContext(o.imageConfigDefault);
  },
  2462,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = e.r(32207)._(e.r(5623)).default.createContext(null);
  },
  64091,
  (e, t, r) => {
    "use strict";
    function n(e) {
      var t;
      let { config: r, src: n, width: o, quality: i } = e,
        a =
          i ||
          (null == (t = r.qualities)
            ? void 0
            : t.reduce((e, t) => (Math.abs(t - 75) < Math.abs(e - 75) ? t : e))) ||
          75;
      return (
        r.path +
        "?url=" +
        encodeURIComponent(n) +
        "&w=" +
        o +
        "&q=" +
        a +
        (n.startsWith("/_next/static/media/"), "")
      );
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }),
      (n.__next_img_default = !0));
    let o = n;
  },
  14878,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return _;
        },
      }));
    let n = e.r(32207),
      o = e.r(32076),
      i = e.r(58083),
      a = o._(e.r(5623)),
      l = n._(e.r(13741)),
      u = n._(e.r(26386)),
      s = e.r(27248),
      c = e.r(408),
      d = e.r(45581);
    e.r(22924);
    let f = e.r(2462),
      p = n._(e.r(64091)),
      g = e.r(64315),
      m = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image/",
        loader: "default",
        dangerouslyAllowSVG: !0,
        unoptimized: !0,
      };
    function h(e, t, r, n, o, i, a) {
      let l = null == e ? void 0 : e.src;
      e &&
        e["data-loaded-src"] !== l &&
        ((e["data-loaded-src"] = l),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && o(!0), null == r ? void 0 : r.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let n = !1,
                  o = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => o,
                  persist: () => {},
                  preventDefault: () => {
                    ((n = !0), t.preventDefault());
                  },
                  stopPropagation: () => {
                    ((o = !0), t.stopPropagation());
                  },
                });
              }
              (null == n ? void 0 : n.current) && n.current(e);
            }
          }));
    }
    function y(e) {
      return a.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "undefined" == typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, a.forwardRef)((e, t) => {
      let {
          src: r,
          srcSet: n,
          sizes: o,
          height: l,
          width: u,
          decoding: s,
          className: c,
          style: d,
          fetchPriority: f,
          placeholder: p,
          loading: m,
          unoptimized: b,
          fill: v,
          onLoadRef: _,
          onLoadingCompleteRef: x,
          setBlurComplete: j,
          setShowAltText: P,
          sizesInput: w,
          onLoad: O,
          onError: S,
          ...E
        } = e,
        C = (0, a.useCallback)(
          (e) => {
            e && (S && (e.src = e.src), e.complete && h(e, p, _, x, j, b, w));
          },
          [r, p, _, x, j, S, b, w]
        ),
        R = (0, g.useMergedRef)(t, C);
      return (0, i.jsx)("img", {
        ...E,
        ...y(f),
        loading: m,
        width: u,
        height: l,
        decoding: s,
        "data-nimg": v ? "fill" : "1",
        className: c,
        style: d,
        sizes: o,
        srcSet: n,
        src: r,
        ref: R,
        onLoad: (e) => {
          h(e.currentTarget, p, _, x, j, b, w);
        },
        onError: (e) => {
          (P(!0), "empty" !== p && j(!0), S && S(e));
        },
      });
    });
    function v(e) {
      let { isAppRouter: t, imgAttributes: r } = e,
        n = {
          as: "image",
          imageSrcSet: r.srcSet,
          imageSizes: r.sizes,
          crossOrigin: r.crossOrigin,
          referrerPolicy: r.referrerPolicy,
          ...y(r.fetchPriority),
        };
      return t && l.default.preload
        ? (l.default.preload(r.src, n), null)
        : (0, i.jsx)(u.default, {
            children: (0, i.jsx)(
              "link",
              { rel: "preload", href: r.srcSet ? void 0 : r.src, ...n },
              "__nimg-" + r.src + r.srcSet + r.sizes
            ),
          });
    }
    let _ = (0, a.forwardRef)((e, t) => {
      let r = (0, a.useContext)(f.RouterContext),
        n = (0, a.useContext)(d.ImageConfigContext),
        o = (0, a.useMemo)(() => {
          var e;
          let t = m || n || c.imageConfigDefault,
            r = [...t.deviceSizes, ...t.imageSizes].sort((e, t) => e - t),
            o = t.deviceSizes.sort((e, t) => e - t),
            i = null == (e = t.qualities) ? void 0 : e.sort((e, t) => e - t);
          return { ...t, allSizes: r, deviceSizes: o, qualities: i };
        }, [n]),
        { onLoad: l, onLoadingComplete: u } = e,
        g = (0, a.useRef)(l);
      (0, a.useEffect)(() => {
        g.current = l;
      }, [l]);
      let h = (0, a.useRef)(u);
      (0, a.useEffect)(() => {
        h.current = u;
      }, [u]);
      let [y, _] = (0, a.useState)(!1),
        [x, j] = (0, a.useState)(!1),
        { props: P, meta: w } = (0, s.getImgProps)(e, {
          defaultLoader: p.default,
          imgConf: o,
          blurComplete: y,
          showAltText: x,
        });
      return (0, i.jsxs)(i.Fragment, {
        children: [
          (0, i.jsx)(b, {
            ...P,
            unoptimized: w.unoptimized,
            placeholder: w.placeholder,
            fill: w.fill,
            onLoadRef: g,
            onLoadingCompleteRef: h,
            setBlurComplete: _,
            setShowAltText: j,
            sizesInput: e.sizes,
            ref: t,
          }),
          w.priority ? (0, i.jsx)(v, { isAppRouter: !r, imgAttributes: P }) : null,
        ],
      });
    });
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  93482,
  (e, t, r) => {
    "use strict";
    function n(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e ? (t[r] = n) : Array.isArray(e) ? e.push(n) : (t[r] = [e, n]);
      }
      return t;
    }
    function o(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
          ? ""
          : String(e);
    }
    function i(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, o(e));
        else t.set(r, o(n));
      return t;
    }
    function a(e) {
      for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++)
        r[n - 1] = arguments[n];
      for (let t of r) {
        for (let r of t.keys()) e.delete(r);
        for (let [r, n] of t.entries()) e.append(r, n);
      }
      return e;
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        assign: function () {
          return a;
        },
        searchParamsToUrlQuery: function () {
          return n;
        },
        urlQueryToSearchParams: function () {
          return i;
        },
      }));
  },
  91780,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        formatUrl: function () {
          return i;
        },
        formatWithValidation: function () {
          return l;
        },
        urlObjectKeys: function () {
          return a;
        },
      }));
    let n = e.r(32076)._(e.r(93482)),
      o = /https?|ftp|gopher|file/;
    function i(e) {
      let { auth: t, hostname: r } = e,
        i = e.protocol || "",
        a = e.pathname || "",
        l = e.hash || "",
        u = e.query || "",
        s = !1;
      ((t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (s = t + e.host)
          : r && ((s = t + (~r.indexOf(":") ? "[" + r + "]" : r)), e.port && (s += ":" + e.port)),
        u && "object" == typeof u && (u = String(n.urlQueryToSearchParams(u))));
      let c = e.search || (u && "?" + u) || "";
      return (
        i && !i.endsWith(":") && (i += ":"),
        e.slashes || ((!i || o.test(i)) && !1 !== s)
          ? ((s = "//" + (s || "")), a && "/" !== a[0] && (a = "/" + a))
          : s || (s = ""),
        l && "#" !== l[0] && (l = "#" + l),
        c && "?" !== c[0] && (c = "?" + c),
        "" + i + s + (a = a.replace(/[?#]/g, encodeURIComponent)) + (c = c.replace("#", "%23")) + l
      );
    }
    let a = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function l(e) {
      return i(e);
    }
  },
  11676,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        DecodeError: function () {
          return m;
        },
        MiddlewareNotFoundError: function () {
          return v;
        },
        MissingStaticPage: function () {
          return b;
        },
        NormalizeError: function () {
          return h;
        },
        PageNotFoundError: function () {
          return y;
        },
        SP: function () {
          return p;
        },
        ST: function () {
          return g;
        },
        WEB_VITALS: function () {
          return n;
        },
        execOnce: function () {
          return o;
        },
        getDisplayName: function () {
          return s;
        },
        getLocationOrigin: function () {
          return l;
        },
        getURL: function () {
          return u;
        },
        isAbsoluteUrl: function () {
          return a;
        },
        isResSent: function () {
          return c;
        },
        loadGetInitialProps: function () {
          return f;
        },
        normalizeRepeatedSlashes: function () {
          return d;
        },
        stringifyError: function () {
          return _;
        },
      }));
    let n = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function o(e) {
      let t,
        r = !1;
      return function () {
        for (var n = arguments.length, o = Array(n), i = 0; i < n; i++) o[i] = arguments[i];
        return (r || ((r = !0), (t = e(...o))), t);
      };
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      a = (e) => i.test(e);
    function l() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return e + "//" + t + (r ? ":" + r : "");
    }
    function u() {
      let { href: e } = window.location,
        t = l();
      return e.substring(t.length);
    }
    function s(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function c(e) {
      return e.finished || e.headersSent;
    }
    function d(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? "?" + t.slice(1).join("?") : "")
      );
    }
    async function f(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component ? { pageProps: await f(t.Component, t.ctx) } : {};
      let n = await e.getInitialProps(t);
      if (r && c(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            '"' +
              s(e) +
              '.getInitialProps()" should resolve to an object. But found "' +
              n +
              '" instead.'
          ),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return n;
    }
    let p = "undefined" != typeof performance,
      g =
        p &&
        ["mark", "measure", "getEntriesByName"].every((e) => "function" == typeof performance[e]);
    class m extends Error {}
    class h extends Error {}
    class y extends Error {
      constructor(e) {
        (super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = "Cannot find module for page: " + e));
      }
    }
    class b extends Error {
      constructor(e, t) {
        (super(), (this.message = "Failed to load static file for page: " + e + " " + t));
      }
    }
    class v extends Error {
      constructor() {
        (super(), (this.code = "ENOENT"), (this.message = "Cannot find the middleware module"));
      }
    }
    function _(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  94270,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return i;
        },
      }));
    let n = e.r(11676),
      o = e.r(61999);
    function i(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, o.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  17717,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = (e) => {};
  },
  74243,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        default: function () {
          return h;
        },
        useLinkStatus: function () {
          return b;
        },
      }));
    let n = e.r(32076),
      o = e.r(58083),
      i = n._(e.r(5623)),
      a = e.r(91780),
      l = e.r(16561),
      u = e.r(64315),
      s = e.r(11676),
      c = e.r(69058);
    e.r(22924);
    let d = e.r(10134),
      f = e.r(94270),
      p = e.r(21089);
    e.r(17717);
    let g = e.r(63870);
    function m(e) {
      return "string" == typeof e ? e : (0, a.formatUrl)(e);
    }
    function h(e) {
      var t;
      let r,
        n,
        a,
        [h, b] = (0, i.useOptimistic)(d.IDLE_LINK_STATUS),
        v = (0, i.useRef)(null),
        {
          href: _,
          as: x,
          children: j,
          prefetch: P = null,
          passHref: w,
          replace: O,
          shallow: S,
          scroll: E,
          onClick: C,
          onMouseEnter: R,
          onTouchStart: M,
          legacyBehavior: N = !1,
          onNavigate: I,
          ref: A,
          unstable_dynamicOnHover: T,
          ...k
        } = e;
      ((r = j),
        N &&
          ("string" == typeof r || "number" == typeof r) &&
          (r = (0, o.jsx)("a", { children: r })));
      let z = i.default.useContext(l.AppRouterContext),
        U = !1 !== P,
        L =
          !1 !== P
            ? null === (t = P) || "auto" === t
              ? g.FetchStrategy.PPR
              : g.FetchStrategy.Full
            : g.FetchStrategy.PPR,
        { href: D, as: F } = i.default.useMemo(() => {
          let e = m(_);
          return { href: e, as: x ? m(x) : e };
        }, [_, x]);
      N && (n = i.default.Children.only(r));
      let B = N ? n && "object" == typeof n && n.ref : A,
        q = i.default.useCallback(
          (e) => (
            null !== z && (v.current = (0, d.mountLinkInstance)(e, D, z, L, U, b)),
            () => {
              (v.current && ((0, d.unmountLinkForCurrentNavigation)(v.current), (v.current = null)),
                (0, d.unmountPrefetchableInstance)(e));
            }
          ),
          [U, D, z, L, b]
        ),
        G = {
          ref: (0, u.useMergedRef)(q, B),
          onClick(e) {
            (N || "function" != typeof C || C(e),
              N && n.props && "function" == typeof n.props.onClick && n.props.onClick(e),
              z &&
                (e.defaultPrevented ||
                  (function (e, t, r, n, o, a, l) {
                    let { nodeName: u } = e.currentTarget;
                    if (
                      !(
                        ("A" === u.toUpperCase() &&
                          (function (e) {
                            let t = e.currentTarget.getAttribute("target");
                            return (
                              (t && "_self" !== t) ||
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.altKey ||
                              (e.nativeEvent && 2 === e.nativeEvent.which)
                            );
                          })(e)) ||
                        e.currentTarget.hasAttribute("download")
                      )
                    ) {
                      if (!(0, f.isLocalURL)(t)) {
                        o && (e.preventDefault(), location.replace(t));
                        return;
                      }
                      if ((e.preventDefault(), l)) {
                        let e = !1;
                        if (
                          (l({
                            preventDefault: () => {
                              e = !0;
                            },
                          }),
                          e)
                        )
                          return;
                      }
                      i.default.startTransition(() => {
                        (0, p.dispatchNavigateAction)(
                          r || t,
                          o ? "replace" : "push",
                          null == a || a,
                          n.current
                        );
                      });
                    }
                  })(e, D, F, v, O, E, I)));
          },
          onMouseEnter(e) {
            (N || "function" != typeof R || R(e),
              N && n.props && "function" == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
              z && U && (0, d.onNavigationIntent)(e.currentTarget, !0 === T));
          },
          onTouchStart: function (e) {
            (N || "function" != typeof M || M(e),
              N && n.props && "function" == typeof n.props.onTouchStart && n.props.onTouchStart(e),
              z && U && (0, d.onNavigationIntent)(e.currentTarget, !0 === T));
          },
        };
      return (
        (0, s.isAbsoluteUrl)(F)
          ? (G.href = F)
          : (N && !w && ("a" !== n.type || "href" in n.props)) || (G.href = (0, c.addBasePath)(F)),
        (a = N ? i.default.cloneElement(n, G) : (0, o.jsx)("a", { ...k, ...G, children: r })),
        (0, o.jsx)(y.Provider, { value: h, children: a })
      );
    }
    let y = (0, i.createContext)(d.IDLE_LINK_STATUS),
      b = () => (0, i.useContext)(y);
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  13970,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      !(function (e, t) {
        for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
      })(r, {
        default: function () {
          return u;
        },
        getImageProps: function () {
          return l;
        },
      }));
    let n = e.r(32207),
      o = e.r(27248),
      i = e.r(14878),
      a = n._(e.r(64091));
    function l(e) {
      let { props: t } = (0, o.getImgProps)(e, {
        defaultLoader: a.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
          path: "/_next/image/",
          loader: "default",
          dangerouslyAllowSVG: !0,
          unoptimized: !0,
        },
      });
      for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
      return { props: t };
    }
    let u = i.Image;
  },
  87461,
  (e, t, r) => {
    t.exports = e.r(13970);
  },
  13567,
  (e) => {
    "use strict";
    e.s(["default", () => i]);
    var t = e.i(58083),
      r = e.i(5623),
      n = e.i(74243),
      o = e.i(87461);
    function i(e) {
      let { error: i, reset: a } = e;
      return (
        (0, r.useEffect)(() => {
          console.error(i);
        }, [i]),
        (0, t.jsx)("div", {
          className:
            "min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4",
          children: (0, t.jsxs)("div", {
            className: "max-w-md w-full text-center",
            children: [
              (0, t.jsx)("div", {
                className: "mb-8",
                children: (0, t.jsx)(n.default, {
                  href: "/",
                  className: "inline-block",
                  children: (0, t.jsx)(o.default, {
                    src: "/icon.png",
                    alt: "Ultratech Sistemas",
                    width: 200,
                    height: 60,
                    className: "mx-auto",
                  }),
                }),
              }),
              (0, t.jsxs)("div", {
                className: "bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8",
                children: [
                  (0, t.jsx)("div", {
                    className: "text-6xl font-bold text-red-500 mb-4",
                    children: "⚠️",
                  }),
                  (0, t.jsx)("h1", {
                    className: "text-2xl font-bold text-gray-800 dark:text-white mb-4",
                    children: "Ops! Algo deu errado",
                  }),
                  (0, t.jsx)("p", {
                    className: "text-gray-600 dark:text-gray-300 mb-8",
                    children:
                      "Ocorreu um erro inesperado. Nossa equipe foi notificada e está trabalhando para resolver o problema.",
                  }),
                  (0, t.jsxs)("div", {
                    className: "space-y-4",
                    children: [
                      (0, t.jsx)("button", {
                        onClick: a,
                        className:
                          "block w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors",
                        children: "Tentar Novamente",
                      }),
                      (0, t.jsx)(n.default, {
                        href: "/",
                        className:
                          "block w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors",
                        children: "Voltar ao Início",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "mt-8 text-sm text-gray-500 dark:text-gray-400",
                children: [
                  (0, t.jsx)("p", {
                    children: "Ultratech Sistemas - Engenharia Elétrica e Energia Solar",
                  }),
                  i.digest &&
                    (0, t.jsxs)("p", {
                      className: "mt-2 text-xs",
                      children: ["ID do erro: ", i.digest],
                    }),
                ],
              }),
            ],
          }),
        })
      );
    }
  },
]);
