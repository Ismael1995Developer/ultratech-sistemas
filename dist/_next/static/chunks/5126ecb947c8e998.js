(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  64315,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return i;
        },
      }));
    let n = e.r(5623);
    function i(e, t) {
      let r = (0, n.useRef)(null),
        i = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = i.current;
            t && ((i.current = null), t());
          } else (e && (r.current = o(e, n)), t && (i.current = o(t, n)));
        },
        [e, t]
      );
    }
    function o(e, t) {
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
      i = "undefined" == typeof window,
      o = i ? () => {} : n.useLayoutEffect,
      a = i ? () => {} : n.useEffect;
    function l(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function l() {
        if (t && t.mountedInstances) {
          let i = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
          t.updateHead(r(i, e));
        }
      }
      if (i) {
        var s;
        (null == t || null == (s = t.mountedInstances) || s.add(e.children), l());
      }
      return (
        o(() => {
          var r;
          return (
            null == t || null == (r = t.mountedInstances) || r.add(e.children),
            () => {
              var r;
              null == t || null == (r = t.mountedInstances) || r.delete(e.children);
            }
          );
        }),
        o(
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
          return g;
        },
        defaultHead: function () {
          return c;
        },
      }));
    let n = e.r(32207),
      i = e.r(32076),
      o = e.r(58083),
      a = i._(e.r(5623)),
      l = n._(e.r(27118)),
      s = e.r(85618),
      d = e.r(80018),
      u = e.r(89995);
    function c(e) {
      void 0 === e && (e = !1);
      let t = [(0, o.jsx)("meta", { charSet: "utf-8" }, "charset")];
      return (
        e ||
          t.push(
            (0, o.jsx)("meta", { name: "viewport", content: "width=device-width" }, "viewport")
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
    let m = ["name", "httpEquiv", "charSet", "itemProp"];
    function p(e, t) {
      let { inAmpMode: r } = t;
      return e
        .reduce(f, [])
        .reverse()
        .concat(c(r).reverse())
        .filter(
          (function () {
            let e = new Set(),
              t = new Set(),
              r = new Set(),
              n = {};
            return (i) => {
              let o = !0,
                a = !1;
              if (i.key && "number" != typeof i.key && i.key.indexOf("$") > 0) {
                a = !0;
                let t = i.key.slice(i.key.indexOf("$") + 1);
                e.has(t) ? (o = !1) : e.add(t);
              }
              switch (i.type) {
                case "title":
                case "base":
                  t.has(i.type) ? (o = !1) : t.add(i.type);
                  break;
                case "meta":
                  for (let e = 0, t = m.length; e < t; e++) {
                    let t = m[e];
                    if (i.props.hasOwnProperty(t))
                      if ("charSet" === t) r.has(t) ? (o = !1) : r.add(t);
                      else {
                        let e = i.props[t],
                          r = n[t] || new Set();
                        ("name" !== t || !a) && r.has(e) ? (o = !1) : (r.add(e), (n[t] = r));
                      }
                  }
              }
              return o;
            };
          })()
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return a.default.cloneElement(e, { key: r });
        });
    }
    let g = function (e) {
      let { children: t } = e,
        r = (0, a.useContext)(s.AmpStateContext),
        n = (0, a.useContext)(d.HeadManagerContext);
      return (0, o.jsx)(l.default, {
        reduceComponentsToState: p,
        headManager: n,
        inAmpMode: (0, u.isInAmpMode)(r),
        children: t,
      });
    };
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
          blurHeight: i,
          blurDataURL: o,
          objectFit: a,
        } = e,
        l = n ? 40 * n : t,
        s = i ? 40 * i : r,
        d = l && s ? "viewBox='0 0 " + l + " " + s + "'" : "";
      return (
        "%3Csvg xmlns='http://www.w3.org/2000/svg' " +
        d +
        "%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='" +
        (d ? "none" : "contain" === a ? "xMidYMid" : "cover" === a ? "xMidYMid slice" : "none") +
        "' style='filter: url(%23b);' href='" +
        o +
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
          return i;
        },
      }));
    let n = ["default", "imgix", "cloudinary", "akamai", "custom"],
      i = {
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
          return s;
        },
      }),
      e.r(22924));
    let n = e.r(76755),
      i = e.r(408),
      o = ["-moz-initial", "fill", "none", "scale-down", void 0];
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
    function s(e, t) {
      var r, s;
      let d,
        u,
        c,
        {
          src: f,
          sizes: m,
          unoptimized: p = !1,
          priority: g = !1,
          loading: h,
          className: b,
          quality: x,
          width: y,
          height: v,
          fill: j = !1,
          style: _,
          overrideSrc: w,
          onLoad: C,
          onLoadingComplete: S,
          placeholder: O = "empty",
          blurDataURL: P,
          fetchPriority: E,
          decoding: N = "async",
          layout: R,
          objectFit: M,
          objectPosition: I,
          lazyBoundary: T,
          lazyRoot: z,
          ...k
        } = e,
        { imgConf: A, showAltText: D, blurComplete: F, defaultLoader: U } = t,
        q = A || i.imageConfigDefault;
      if ("allSizes" in q) d = q;
      else {
        let e = [...q.deviceSizes, ...q.imageSizes].sort((e, t) => e - t),
          t = q.deviceSizes.sort((e, t) => e - t),
          n = null == (r = q.qualities) ? void 0 : r.sort((e, t) => e - t);
        d = { ...q, allSizes: e, deviceSizes: t, qualities: n };
      }
      if (void 0 === U)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let B = k.loader || U;
      (delete k.loader, delete k.srcSet);
      let G = "__next_img_default" in B;
      if (G) {
        if ("custom" === d.loader)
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
      if (R) {
        "fill" === R && (j = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[R];
        e && (_ = { ..._, ...e });
        let t = { responsive: "100vw", fill: "100vw" }[R];
        t && !m && (m = t);
      }
      let L = "",
        W = l(y),
        X = l(v);
      if ((s = f) && "object" == typeof s && (a(s) || void 0 !== s.src)) {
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
        if (((u = e.blurWidth), (c = e.blurHeight), (P = P || e.blurDataURL), (L = e.src), !j))
          if (W || X) {
            if (W && !X) {
              let t = W / e.width;
              X = Math.round(e.height * t);
            } else if (!W && X) {
              let t = X / e.height;
              W = Math.round(e.width * t);
            }
          } else ((W = e.width), (X = e.height));
      }
      let H = !g && ("lazy" === h || void 0 === h);
      ((!(f = "string" == typeof f ? f : L) || f.startsWith("data:") || f.startsWith("blob:")) &&
        ((p = !0), (H = !1)),
        d.unoptimized && (p = !0),
        G && !d.dangerouslyAllowSVG && f.split("?", 1)[0].endsWith(".svg") && (p = !0));
      let V = l(x),
        $ = Object.assign(
          j
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: M,
                objectPosition: I,
              }
            : {},
          D ? {} : { color: "transparent" },
          _
        ),
        J =
          F || "empty" === O
            ? null
            : "blur" === O
              ? 'url("data:image/svg+xml;charset=utf-8,' +
                (0, n.getImageBlurSvg)({
                  widthInt: W,
                  heightInt: X,
                  blurWidth: u,
                  blurHeight: c,
                  blurDataURL: P || "",
                  objectFit: $.objectFit,
                }) +
                '")'
              : 'url("' + O + '")',
        K = o.includes($.objectFit)
          ? "fill" === $.objectFit
            ? "100% 100%"
            : "cover"
          : $.objectFit,
        Y = J
          ? {
              backgroundSize: K,
              backgroundPosition: $.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: J,
            }
          : {},
        Q = (function (e) {
          let { config: t, src: r, unoptimized: n, width: i, quality: o, sizes: a, loader: l } = e;
          if (n) return { src: r, srcSet: void 0, sizes: void 0 };
          let { widths: s, kind: d } = (function (e, t, r) {
              let { deviceSizes: n, allSizes: i } = e;
              if (r) {
                let e = /(^|\s)(1?\d?\d)vw/g,
                  t = [];
                for (let n; (n = e.exec(r)); ) t.push(parseInt(n[2]));
                if (t.length) {
                  let e = 0.01 * Math.min(...t);
                  return { widths: i.filter((t) => t >= n[0] * e), kind: "w" };
                }
                return { widths: i, kind: "w" };
              }
              return "number" != typeof t
                ? { widths: n, kind: "w" }
                : {
                    widths: [
                      ...new Set([t, 2 * t].map((e) => i.find((t) => t >= e) || i[i.length - 1])),
                    ],
                    kind: "x",
                  };
            })(t, i, a),
            u = s.length - 1;
          return {
            sizes: a || "w" !== d ? a : "100vw",
            srcSet: s
              .map(
                (e, n) =>
                  l({ config: t, src: r, quality: o, width: e }) + " " + ("w" === d ? e : n + 1) + d
              )
              .join(", "),
            src: l({ config: t, src: r, quality: o, width: s[u] }),
          };
        })({ config: d, src: f, unoptimized: p, width: W, quality: V, sizes: m, loader: B });
      return {
        props: {
          ...k,
          loading: H ? "lazy" : h,
          fetchPriority: E,
          width: W,
          height: X,
          decoding: N,
          className: b,
          style: { ...$, ...Y },
          sizes: Q.sizes,
          srcSet: Q.srcSet,
          src: w || Q.src,
        },
        meta: { unoptimized: p, priority: g, placeholder: O, fill: j },
      };
    }
  },
  45581,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let n = e.r(32207)._(e.r(5623)),
      i = e.r(408),
      o = n.default.createContext(i.imageConfigDefault);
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
      let { config: r, src: n, width: i, quality: o } = e,
        a =
          o ||
          (null == (t = r.qualities)
            ? void 0
            : t.reduce((e, t) => (Math.abs(t - 75) < Math.abs(e - 75) ? t : e))) ||
          75;
      return (
        r.path +
        "?url=" +
        encodeURIComponent(n) +
        "&w=" +
        i +
        "&q=" +
        a +
        (n.startsWith("/_next/static/media/"), "")
      );
    }
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return i;
        },
      }),
      (n.__next_img_default = !0));
    let i = n;
  },
  14878,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return v;
        },
      }));
    let n = e.r(32207),
      i = e.r(32076),
      o = e.r(58083),
      a = i._(e.r(5623)),
      l = n._(e.r(13741)),
      s = n._(e.r(26386)),
      d = e.r(27248),
      u = e.r(408),
      c = e.r(45581);
    e.r(22924);
    let f = e.r(2462),
      m = n._(e.r(64091)),
      p = e.r(64315),
      g = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image/",
        loader: "default",
        dangerouslyAllowSVG: !0,
        unoptimized: !0,
      };
    function h(e, t, r, n, i, o, a) {
      let l = null == e ? void 0 : e.src;
      e &&
        e["data-loaded-src"] !== l &&
        ((e["data-loaded-src"] = l),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && i(!0), null == r ? void 0 : r.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let n = !1,
                  i = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => i,
                  persist: () => {},
                  preventDefault: () => {
                    ((n = !0), t.preventDefault());
                  },
                  stopPropagation: () => {
                    ((i = !0), t.stopPropagation());
                  },
                });
              }
              (null == n ? void 0 : n.current) && n.current(e);
            }
          }));
    }
    function b(e) {
      return a.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "undefined" == typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let x = (0, a.forwardRef)((e, t) => {
      let {
          src: r,
          srcSet: n,
          sizes: i,
          height: l,
          width: s,
          decoding: d,
          className: u,
          style: c,
          fetchPriority: f,
          placeholder: m,
          loading: g,
          unoptimized: x,
          fill: y,
          onLoadRef: v,
          onLoadingCompleteRef: j,
          setBlurComplete: _,
          setShowAltText: w,
          sizesInput: C,
          onLoad: S,
          onError: O,
          ...P
        } = e,
        E = (0, a.useCallback)(
          (e) => {
            e && (O && (e.src = e.src), e.complete && h(e, m, v, j, _, x, C));
          },
          [r, m, v, j, _, O, x, C]
        ),
        N = (0, p.useMergedRef)(t, E);
      return (0, o.jsx)("img", {
        ...P,
        ...b(f),
        loading: g,
        width: s,
        height: l,
        decoding: d,
        "data-nimg": y ? "fill" : "1",
        className: u,
        style: c,
        sizes: i,
        srcSet: n,
        src: r,
        ref: N,
        onLoad: (e) => {
          h(e.currentTarget, m, v, j, _, x, C);
        },
        onError: (e) => {
          (w(!0), "empty" !== m && _(!0), O && O(e));
        },
      });
    });
    function y(e) {
      let { isAppRouter: t, imgAttributes: r } = e,
        n = {
          as: "image",
          imageSrcSet: r.srcSet,
          imageSizes: r.sizes,
          crossOrigin: r.crossOrigin,
          referrerPolicy: r.referrerPolicy,
          ...b(r.fetchPriority),
        };
      return t && l.default.preload
        ? (l.default.preload(r.src, n), null)
        : (0, o.jsx)(s.default, {
            children: (0, o.jsx)(
              "link",
              { rel: "preload", href: r.srcSet ? void 0 : r.src, ...n },
              "__nimg-" + r.src + r.srcSet + r.sizes
            ),
          });
    }
    let v = (0, a.forwardRef)((e, t) => {
      let r = (0, a.useContext)(f.RouterContext),
        n = (0, a.useContext)(c.ImageConfigContext),
        i = (0, a.useMemo)(() => {
          var e;
          let t = g || n || u.imageConfigDefault,
            r = [...t.deviceSizes, ...t.imageSizes].sort((e, t) => e - t),
            i = t.deviceSizes.sort((e, t) => e - t),
            o = null == (e = t.qualities) ? void 0 : e.sort((e, t) => e - t);
          return { ...t, allSizes: r, deviceSizes: i, qualities: o };
        }, [n]),
        { onLoad: l, onLoadingComplete: s } = e,
        p = (0, a.useRef)(l);
      (0, a.useEffect)(() => {
        p.current = l;
      }, [l]);
      let h = (0, a.useRef)(s);
      (0, a.useEffect)(() => {
        h.current = s;
      }, [s]);
      let [b, v] = (0, a.useState)(!1),
        [j, _] = (0, a.useState)(!1),
        { props: w, meta: C } = (0, d.getImgProps)(e, {
          defaultLoader: m.default,
          imgConf: i,
          blurComplete: b,
          showAltText: j,
        });
      return (0, o.jsxs)(o.Fragment, {
        children: [
          (0, o.jsx)(x, {
            ...w,
            unoptimized: C.unoptimized,
            placeholder: C.placeholder,
            fill: C.fill,
            onLoadRef: p,
            onLoadingCompleteRef: h,
            setBlurComplete: v,
            setShowAltText: _,
            sizesInput: e.sizes,
            ref: t,
          }),
          C.priority ? (0, o.jsx)(y, { isAppRouter: !r, imgAttributes: w }) : null,
        ],
      });
    });
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  26722,
  (e) => {
    "use strict";
    e.s(["default", () => n]);
    var t = e.i(58083),
      r = e.i(5623);
    function n(e) {
      let { serviceName: n, className: i = "", onClose: o } = e,
        [a, l] = (0, r.useState)({ name: "", clientType: "", phone: "", email: "", message: "" }),
        [s, d] = (0, r.useState)(!1),
        u = (e) => {
          let { name: t, value: r } = e.target;
          l((e) => ({ ...e, [t]: r }));
        };
      return (0, t.jsxs)("div", {
        className: "bg-white rounded-xl p-8 shadow-lg ".concat(i),
        children: [
          !o &&
            (0, t.jsxs)("div", {
              className: "text-center mb-6",
              children: [
                (0, t.jsx)("h3", {
                  className: "text-2xl font-bold text-gray-800 mb-2",
                  children: "Entre em Contato Conosco",
                }),
                (0, t.jsx)("p", {
                  className: "text-gray-600",
                  children: "Preencha os dados abaixo e será direcionado para o WhatsApp",
                }),
              ],
            }),
          (0, t.jsxs)("form", {
            onSubmit: (e) => {
              (e.preventDefault(), d(!0));
              let t = (() => {
                  let e = a.clientType
                    ? "\n*Tipo de cliente:* ".concat(
                        {
                          integrador: "Integrador",
                          "cliente-final": "Cliente Final",
                          instalador: "Instalador",
                        }[a.clientType]
                      )
                    : "";
                  return "Olá! Gostaria de solicitar informações sobre os serviços da Ultratech Sistemas.\n\n*Dados do contato:*\n*Nome:* "
                    .concat(a.name, "\n*Telefone:* ")
                    .concat(a.phone, "\n*Email:* ")
                    .concat(a.email)
                    .concat(e)
                    .concat(n ? "\n\n*Serviço de interesse:* ".concat(n) : "", "\n\n*Mensagem:* ")
                    .concat(
                      a.message || "Gostaria de mais informações sobre os serviços oferecidos."
                    );
                })(),
                r = "https://wa.me/5554999961487?text=".concat(encodeURIComponent(t));
              (window.open(r, "_blank"),
                setTimeout(() => {
                  (l({ name: "", clientType: "", phone: "", email: "", message: "" }),
                    d(!1),
                    o && o());
                }, 1e3));
            },
            className: "space-y-6",
            children: [
              (0, t.jsxs)("div", {
                className: "grid md:grid-cols-2 gap-4",
                children: [
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("label", {
                        htmlFor: "name",
                        className: "block text-sm font-medium text-gray-700 mb-2",
                        children: "Nome Completo *",
                      }),
                      (0, t.jsx)("input", {
                        type: "text",
                        id: "name",
                        name: "name",
                        value: a.name,
                        onChange: u,
                        required: !0,
                        className:
                          "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                        placeholder: "Seu nome completo",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("label", {
                        htmlFor: "clientType",
                        className: "block text-sm font-medium text-gray-700 mb-2",
                        children: "Tipo de Cliente *",
                      }),
                      (0, t.jsxs)("select", {
                        id: "clientType",
                        name: "clientType",
                        value: a.clientType,
                        onChange: u,
                        required: !0,
                        className:
                          "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                        children: [
                          (0, t.jsx)("option", { value: "", children: "Selecione uma opção" }),
                          (0, t.jsx)("option", { value: "integrador", children: "Integrador" }),
                          (0, t.jsx)("option", {
                            value: "cliente-final",
                            children: "Cliente Final",
                          }),
                          (0, t.jsx)("option", { value: "instalador", children: "Instalador" }),
                        ],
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
                        htmlFor: "phone",
                        className: "block text-sm font-medium text-gray-700 mb-2",
                        children: "Telefone/WhatsApp *",
                      }),
                      (0, t.jsx)("input", {
                        type: "tel",
                        id: "phone",
                        name: "phone",
                        value: a.phone,
                        onChange: u,
                        required: !0,
                        className:
                          "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                        placeholder: "(54) 99999-9999",
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("label", {
                        htmlFor: "email",
                        className: "block text-sm font-medium text-gray-700 mb-2",
                        children: "Email *",
                      }),
                      (0, t.jsx)("input", {
                        type: "email",
                        id: "email",
                        name: "email",
                        value: a.email,
                        onChange: u,
                        required: !0,
                        className:
                          "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                        placeholder: "seu@email.com",
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("label", {
                    htmlFor: "message",
                    className: "block text-sm font-medium text-gray-700 mb-2",
                    children: "Mensagem (opcional)",
                  }),
                  (0, t.jsx)("textarea", {
                    id: "message",
                    name: "message",
                    value: a.message,
                    onChange: u,
                    rows: 4,
                    className:
                      "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                    placeholder: "Descreva brevemente sua necessidade ou dúvida...",
                  }),
                ],
              }),
              (0, t.jsx)("button", {
                type: "submit",
                disabled: s,
                className:
                  "w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-flex items-center justify-center gap-2",
                children: s
                  ? (0, t.jsxs)(t.Fragment, {
                      children: [
                        (0, t.jsx)("div", {
                          className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white",
                        }),
                        "Enviando...",
                      ],
                    })
                  : (0, t.jsx)(t.Fragment, { children: "📱 Enviar via WhatsApp" }),
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "mt-4 text-center text-sm text-gray-500",
            children: (0, t.jsx)("p", {
              children: "Os dados serão enviados diretamente para nosso WhatsApp",
            }),
          }),
        ],
      });
    }
  },
  51215,
  (e) => {
    "use strict";
    e.s(["default", () => i]);
    var t = e.i(58083),
      r = e.i(5623),
      n = e.i(26722);
    function i(e) {
      let {
          whatsappMessage: i,
          whatsappNumber: o = "5554999961487",
          contactText: a = "📧 Entrar em Contato",
          className: l = "",
          serviceName: s,
        } = e,
        [d, u] = (0, r.useState)(!1),
        c = "https://wa.me/".concat(o, "?text=").concat(encodeURIComponent(i)),
        f =
          "px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2",
        m = () => u(!1);
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsxs)("div", {
            className: "flex flex-col sm:flex-row gap-4 justify-center ".concat(l),
            children: [
              (0, t.jsx)("a", {
                href: c,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "".concat(f, " ").concat("bg-green-600 hover:bg-green-700 text-white"),
                children: "📱 Solicitar Orçamento",
              }),
              (0, t.jsx)("button", {
                onClick: () => u(!0),
                className: "".concat(f, " ").concat("bg-white text-blue-600 hover:bg-gray-100"),
                children: a,
              }),
            ],
          }),
          d &&
            (0, t.jsx)("div", {
              className:
                "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
              children: (0, t.jsx)("div", {
                className: "bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                children: (0, t.jsxs)("div", {
                  className: "p-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "flex justify-between items-center mb-4",
                      children: [
                        (0, t.jsx)("h3", {
                          className: "text-2xl font-bold text-gray-800",
                          children: "Entre em Contato",
                        }),
                        (0, t.jsx)("button", {
                          onClick: m,
                          className: "text-gray-500 hover:text-gray-700 text-2xl font-bold",
                          children: "×",
                        }),
                      ],
                    }),
                    (0, t.jsx)(n.default, { serviceName: s, onClose: m }),
                  ],
                }),
              }),
            }),
        ],
      });
    }
  },
]);
