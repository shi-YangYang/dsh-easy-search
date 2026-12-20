window.__ModuleLoader__.load({
  id: "dsh-easy-search",
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
    var __create = Object.create;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __getProtoOf = Object.getPrototypeOf;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/client/index.tsx
    var index_exports = {};
    __export(index_exports, {
      default: () => index_default
    });
    module.exports = __toCommonJS(index_exports);

    // src/client/plugin.tsx
    var import_react59 = require("react");

    // src/client/App.tsx
    var import_react57 = require("react");

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.js
    var import_react2 = require("react");

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils.js
    var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    var mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.js
    var import_react = require("react");

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/defaultAttributes.js
    var defaultAttributes = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.js
    var Icon = (0, import_react.forwardRef)(
      ({
        color: color2 = "currentColor",
        size = 24,
        strokeWidth = 2,
        absoluteStrokeWidth,
        className = "",
        children,
        iconNode,
        ...rest
      }, ref) => {
        return (0, import_react.createElement)(
          "svg",
          {
            ref,
            ...defaultAttributes,
            width: size,
            height: size,
            stroke: color2,
            strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
            className: mergeClasses("lucide", className),
            ...rest
          },
          [
            ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
            ...Array.isArray(children) ? children : [children]
          ]
        );
      }
    );

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.js
    var createLucideIcon = (iconName, iconNode) => {
      const Component3 = (0, import_react2.forwardRef)(
        ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
          ref,
          iconNode,
          className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
          ...props
        })
      );
      Component3.displayName = `${iconName}`;
      return Component3;
    };

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
    var ArrowUpRight = createLucideIcon("ArrowUpRight", [
      ["path", { d: "M7 7h10v10", key: "1tivn9" }],
      ["path", { d: "M7 17 17 7", key: "1vkiza" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/boxes.js
    var Boxes = createLucideIcon("Boxes", [
      [
        "path",
        {
          d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
          key: "lc1i9w"
        }
      ],
      ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
      ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
      ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
      [
        "path",
        {
          d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
          key: "8zsnat"
        }
      ],
      ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
      ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
      ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
      [
        "path",
        {
          d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
          key: "1xygjf"
        }
      ],
      ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
      ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
      ["path", { d: "M12 13.5V8", key: "1io7kd" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/check.js
    var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.js
    var ChevronDown = createLucideIcon("ChevronDown", [
      ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.js
    var ChevronLeft = createLucideIcon("ChevronLeft", [
      ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.js
    var ChevronRight = createLucideIcon("ChevronRight", [
      ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-up.js
    var ChevronUp = createLucideIcon("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.js
    var CircleCheck = createLucideIcon("CircleCheck", [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock-3.js
    var Clock3 = createLucideIcon("Clock3", [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/database.js
    var Database = createLucideIcon("Database", [
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
      ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
      ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/earth.js
    var Earth = createLucideIcon("Earth", [
      ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
      [
        "path",
        {
          d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
          key: "1tzkfa"
        }
      ],
      ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "14pb5j" }],
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/file-text.js
    var FileText = createLucideIcon("FileText", [
      ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
      ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
      ["path", { d: "M10 9H8", key: "b1mrlr" }],
      ["path", { d: "M16 13H8", key: "t4e002" }],
      ["path", { d: "M16 17H8", key: "z1uh3a" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/gauge.js
    var Gauge = createLucideIcon("Gauge", [
      ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
      ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/history.js
    var History = createLucideIcon("History", [
      ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/languages.js
    var Languages = createLucideIcon("Languages", [
      ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
      ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
      ["path", { d: "M2 5h12", key: "or177f" }],
      ["path", { d: "M7 2h1", key: "1t2jsx" }],
      ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
      ["path", { d: "M14 18h6", key: "1m8k6r" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/layers.js
    var Layers = createLucideIcon("Layers", [
      [
        "path",
        {
          d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
          key: "zw3jo"
        }
      ],
      [
        "path",
        {
          d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
          key: "1wduqc"
        }
      ],
      [
        "path",
        {
          d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
          key: "kqbvx6"
        }
      ]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/link-2.js
    var Link2 = createLucideIcon("Link2", [
      ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
      ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
      ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/loader-circle.js
    var LoaderCircle = createLucideIcon("LoaderCircle", [
      ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js
    var Minus = createLucideIcon("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/monitor.js
    var Monitor = createLucideIcon("Monitor", [
      ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
      ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
      ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/network.js
    var Network = createLucideIcon("Network", [
      ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
      ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
      ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
      ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
      ["path", { d: "M12 12V8", key: "2874zd" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plug-zap.js
    var PlugZap = createLucideIcon("PlugZap", [
      [
        "path",
        { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z", key: "goz73y" }
      ],
      ["path", { d: "m2 22 3-3", key: "19mgm9" }],
      ["path", { d: "M7.5 13.5 10 11", key: "7xgeeb" }],
      ["path", { d: "M10.5 16.5 13 14", key: "10btkg" }],
      ["path", { d: "m18 3-4 4h6l-4 4", key: "16psg9" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/refresh-cw.js
    var RefreshCw = createLucideIcon("RefreshCw", [
      ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
      ["path", { d: "M8 16H3v5", key: "1cv678" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/save.js
    var Save = createLucideIcon("Save", [
      [
        "path",
        {
          d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
          key: "1c8476"
        }
      ],
      ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
      ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/search.js
    var Search = createLucideIcon("Search", [
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/settings-2.js
    var Settings2 = createLucideIcon("Settings2", [
      ["path", { d: "M20 7h-9", key: "3s1dr2" }],
      ["path", { d: "M14 17H5", key: "gfn3mx" }],
      ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
      ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.js
    var ShieldCheck = createLucideIcon("ShieldCheck", [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y"
        }
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
    var SlidersHorizontal = createLucideIcon("SlidersHorizontal", [
      ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
      ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
      ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
      ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
      ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
      ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
      ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
      ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
      ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.js
    var Sparkles = createLucideIcon("Sparkles", [
      [
        "path",
        {
          d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
          key: "4pj2yx"
        }
      ],
      ["path", { d: "M20 3v4", key: "1olli1" }],
      ["path", { d: "M22 5h-4", key: "1gvqau" }],
      ["path", { d: "M4 17v2", key: "vumght" }],
      ["path", { d: "M5 18H3", key: "zchphs" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js
    var Trash2 = createLucideIcon("Trash2", [
      ["path", { d: "M3 6h18", key: "d0wm0j" }],
      ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
      ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
      ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
      ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/undo-2.js
    var Undo2 = createLucideIcon("Undo2", [
      ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
      ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/unplug.js
    var Unplug = createLucideIcon("Unplug", [
      ["path", { d: "m19 5 3-3", key: "yk6iyv" }],
      ["path", { d: "m2 22 3-3", key: "19mgm9" }],
      [
        "path",
        { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z", key: "goz73y" }
      ],
      ["path", { d: "M7.5 13.5 10 11", key: "7xgeeb" }],
      ["path", { d: "M10.5 16.5 13 14", key: "10btkg" }],
      [
        "path",
        { d: "m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z", key: "1snsnr" }
      ]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/wrench.js
    var Wrench = createLucideIcon("Wrench", [
      [
        "path",
        {
          d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
          key: "cbrjhi"
        }
      ]
    ]);

    // node_modules/.pnpm/lucide-react@0.468.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.js
    var X = createLucideIcon("X", [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]);

    // src/client/components.tsx
    var import_react48 = require("react");

    // node_modules/.pnpm/@radix-ui+react-switch@1.4.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-switch/dist/index.mjs
    var React11 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/can-use-dom.mjs
    var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/dom.mjs
    var __defProp2 = Object.defineProperty;
    var __name = (target, value) => __defProp2(target, "name", { value, configurable: true });
    function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
      return /* @__PURE__ */ __name(function handleEvent(event) {
        originalEventHandler?.(event);
        if (checkForDefaultPrevented === false || !event || !event.defaultPrevented) {
          return ourEventHandler?.(event);
        }
      }, "handleEvent");
    }
    __name(composeEventHandlers, "composeEventHandlers");
    function getOwnerWindow(element) {
      if (!canUseDOM) {
        throw new Error("Cannot access window outside of the DOM");
      }
      return element?.ownerDocument?.defaultView ?? window;
    }
    __name(getOwnerWindow, "getOwnerWindow");
    function getOwnerDocument(element) {
      if (!canUseDOM) {
        throw new Error("Cannot access document outside of the DOM");
      }
      return element?.ownerDocument ?? document;
    }
    __name(getOwnerDocument, "getOwnerDocument");
    function getActiveElement(node, activeDescendant = false) {
      const { activeElement } = getOwnerDocument(node);
      if (!activeElement?.nodeName) {
        return null;
      }
      if (isFrame(activeElement) && activeElement.contentDocument) {
        return getActiveElement(activeElement.contentDocument.body, activeDescendant);
      }
      if (activeDescendant) {
        const id3 = activeElement.getAttribute("aria-activedescendant");
        if (id3) {
          const element = getOwnerDocument(activeElement).getElementById(id3);
          if (element) {
            return element;
          }
        }
      }
      return activeElement;
    }
    __name(getActiveElement, "getActiveElement");
    function isFrame(element) {
      return element.tagName === "IFRAME";
    }
    __name(isFrame, "isFrame");

    // node_modules/.pnpm/@radix-ui+react-compose-refs@1.1.7_react@19.3.1/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
    var React = __toESM(require("react"), 1);
    var __defProp3 = Object.defineProperty;
    var __name2 = (target, value) => __defProp3(target, "name", { value, configurable: true });
    function setRef(ref, value) {
      if (typeof ref === "function") {
        return ref(value);
      } else if (ref !== null && ref !== void 0) {
        ref.current = value;
      }
    }
    __name2(setRef, "setRef");
    function composeRefs(...refs) {
      return (node) => {
        let hasCleanup = false;
        const cleanups = refs.map((ref) => {
          const cleanup = setRef(ref, node);
          if (!hasCleanup && typeof cleanup == "function") {
            hasCleanup = true;
          }
          return cleanup;
        });
        if (hasCleanup) {
          return () => {
            for (let i = 0; i < cleanups.length; i++) {
              const cleanup = cleanups[i];
              if (typeof cleanup == "function") {
                cleanup();
              } else {
                setRef(refs[i], null);
              }
            }
          };
        }
      };
    }
    __name2(composeRefs, "composeRefs");
    function useComposedRefs(...refs) {
      return React.useCallback(composeRefs(...refs), refs);
    }
    __name2(useComposedRefs, "useComposedRefs");

    // node_modules/.pnpm/@radix-ui+react-context@1.3.2_react@19.3.1/node_modules/@radix-ui/react-context/dist/index.mjs
    var React2 = __toESM(require("react"), 1);
    var import_jsx_runtime = require("react/jsx-runtime");
    var __defProp4 = Object.defineProperty;
    var __name3 = (target, value) => __defProp4(target, "name", { value, configurable: true });
    // @__NO_SIDE_EFFECTS__
    function createContext2(rootComponentName, defaultContext) {
      const Context = React2.createContext(defaultContext);
      Context.displayName = rootComponentName + "Context";
      const Provider = /* @__PURE__ */ __name3((props) => {
        const { children, ...context } = props;
        const value = React2.useMemo(() => context, Object.values(context));
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, { value, children });
      }, "Provider");
      Provider.displayName = rootComponentName + "Provider";
      function useContext22(consumerName, options = {}) {
        const { optional = false } = options;
        const context = React2.useContext(Context);
        if (context) return context;
        if (defaultContext !== void 0) return defaultContext;
        if (optional) return void 0;
        throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
      }
      __name3(useContext22, "useContext");
      return [Provider, useContext22];
    }
    __name3(createContext2, "createContext");
    // @__NO_SIDE_EFFECTS__
    function createContextScope(scopeName, createContextScopeDeps = []) {
      let defaultContexts = [];
      function createContext32(rootComponentName, defaultContext) {
        const BaseContext = React2.createContext(defaultContext);
        BaseContext.displayName = rootComponentName + "Context";
        const index = defaultContexts.length;
        defaultContexts = [...defaultContexts, defaultContext];
        const Provider = /* @__PURE__ */ __name3((props) => {
          const { scope, children, ...context } = props;
          const Context = scope?.[scopeName]?.[index] || BaseContext;
          const value = React2.useMemo(() => context, Object.values(context));
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, { value, children });
        }, "Provider");
        Provider.displayName = rootComponentName + "Provider";
        function useContext22(consumerName, scope, options = {}) {
          const { optional = false } = options;
          const Context = scope?.[scopeName]?.[index] || BaseContext;
          const context = React2.useContext(Context);
          if (context) return context;
          if (defaultContext !== void 0) return defaultContext;
          if (optional) return void 0;
          throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
        }
        __name3(useContext22, "useContext");
        return [Provider, useContext22];
      }
      __name3(createContext32, "createContext");
      const createScope = /* @__PURE__ */ __name3(() => {
        const scopeContexts = defaultContexts.map((defaultContext) => {
          return React2.createContext(defaultContext);
        });
        return /* @__PURE__ */ __name3(function useScope(scope) {
          const contexts = scope?.[scopeName] || scopeContexts;
          return React2.useMemo(
            () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
            [scope, contexts]
          );
        }, "useScope");
      }, "createScope");
      createScope.scopeName = scopeName;
      return [createContext32, composeContextScopes(createScope, ...createContextScopeDeps)];
    }
    __name3(createContextScope, "createContextScope");
    function composeContextScopes(...scopes) {
      const baseScope = scopes[0];
      if (scopes.length === 1) return baseScope;
      const createScope = /* @__PURE__ */ __name3(() => {
        const scopeHooks = scopes.map((createScope2) => ({
          useScope: createScope2(),
          scopeName: createScope2.scopeName
        }));
        return /* @__PURE__ */ __name3(function useComposedScopes(overrideScopes) {
          const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
            const scopeProps = useScope(overrideScopes);
            const currentScope = scopeProps[`__scope${scopeName}`];
            return { ...nextScopes2, ...currentScope };
          }, {});
          return React2.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
        }, "useComposedScopes");
      }, "createScope");
      createScope.scopeName = baseScope.scopeName;
      return createScope;
    }
    __name3(composeContextScopes, "composeContextScopes");

    // node_modules/.pnpm/@radix-ui+react-use-controllable-state@1.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
    var React5 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/conditional/is-development.false.mjs
    var IS_DEVELOPMENT = false;

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/warning.mjs
    var __defProp5 = Object.defineProperty;
    var __name4 = (target, value) => __defProp5(target, "name", { value, configurable: true });
    function warning(condition, message) {
      if (IS_DEVELOPMENT) {
        if (condition) {
          return;
        }
        try {
          console.warn(message);
          throw new Error(message);
        } catch {
        }
      }
    }
    __name4(warning, "warning");

    // node_modules/.pnpm/@radix-ui+react-use-layout-effect@1.1.6_react@19.3.1/node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
    var React3 = __toESM(require("react"), 1);
    var useLayoutEffect2 = globalThis?.document ? React3.useLayoutEffect : () => {
    };

    // node_modules/.pnpm/@radix-ui+react-use-controllable-state@1.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
    var React22 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+react-use-effect-event@0.0.7_react@19.3.1/node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
    var React4 = __toESM(require("react"), 1);
    var __defProp6 = Object.defineProperty;
    var __name5 = (target, value) => __defProp6(target, "name", { value, configurable: true });
    var useReactEffectEvent = React4[" useEffectEvent ".trim().toString()];
    var useReactInsertionEffect = React4[" useInsertionEffect ".trim().toString()];
    function useEffectEvent(callback) {
      if (typeof useReactEffectEvent === "function") {
        return useReactEffectEvent(callback);
      }
      const ref = React4.useRef(() => {
        throw new Error("Cannot call an event handler while rendering.");
      });
      if (typeof useReactInsertionEffect === "function") {
        useReactInsertionEffect(() => {
          ref.current = callback;
        });
      } else {
        useLayoutEffect2(() => {
          ref.current = callback;
        });
      }
      return React4.useMemo(() => ((...args) => ref.current?.(...args)), []);
    }
    __name5(useEffectEvent, "useEffectEvent");

    // node_modules/.pnpm/@radix-ui+react-use-controllable-state@1.3.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
    var __defProp7 = Object.defineProperty;
    var __name6 = (target, value) => __defProp7(target, "name", { value, configurable: true });
    var useInsertionEffect = React5[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
    function useControllableState({
      prop,
      defaultProp,
      onChange = /* @__PURE__ */ __name6(() => {
      }, "onChange"),
      caller
    }) {
      const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
        defaultProp,
        onChange
      });
      const isControlled = prop !== void 0;
      const value = isControlled ? prop : uncontrolledProp;
      if (IS_DEVELOPMENT) {
        const isControlledRef = React5.useRef(prop !== void 0);
        React5.useEffect(() => {
          const wasControlled = isControlledRef.current;
          const from = wasControlled ? "controlled" : "uncontrolled";
          const to = isControlled ? "controlled" : "uncontrolled";
          warning(
            wasControlled === isControlled,
            `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
          );
          isControlledRef.current = isControlled;
        }, [isControlled, caller]);
      }
      const setValue = React5.useCallback(
        (nextValue) => {
          if (isControlled) {
            const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
            if (value2 !== prop) {
              onChangeRef.current?.(value2);
            }
          } else {
            setUncontrolledProp(nextValue);
          }
        },
        [isControlled, prop, setUncontrolledProp, onChangeRef]
      );
      return [value, setValue];
    }
    __name6(useControllableState, "useControllableState");
    function useUncontrolledState({
      defaultProp,
      onChange
    }) {
      const [value, setValue] = React5.useState(defaultProp);
      const prevValueRef = React5.useRef(value);
      const onChangeRef = React5.useRef(onChange);
      useInsertionEffect(() => {
        onChangeRef.current = onChange;
      }, [onChange]);
      React5.useEffect(() => {
        if (prevValueRef.current !== value) {
          onChangeRef.current?.(value);
          prevValueRef.current = value;
        }
      }, [value, prevValueRef]);
      return [value, setValue, onChangeRef];
    }
    __name6(useUncontrolledState, "useUncontrolledState");
    function isFunction(value) {
      return typeof value === "function";
    }
    __name6(isFunction, "isFunction");
    var SYNC_STATE = Symbol("RADIX:SYNC_STATE");
    function useControllableStateReducer(reducer, userArgs, initialArg, init) {
      const { prop: controlledState, defaultProp, onChange: onChangeProp, caller } = userArgs;
      const isControlled = controlledState !== void 0;
      const onChange = useEffectEvent(onChangeProp);
      if (IS_DEVELOPMENT) {
        const isControlledRef = React22.useRef(controlledState !== void 0);
        React22.useEffect(() => {
          const wasControlled = isControlledRef.current;
          const from = wasControlled ? "controlled" : "uncontrolled";
          const to = isControlled ? "controlled" : "uncontrolled";
          warning(
            wasControlled === isControlled,
            `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
          );
          isControlledRef.current = isControlled;
        }, [isControlled, caller]);
      }
      const args = [{ ...initialArg, state: defaultProp }];
      if (init) {
        args.push(init);
      }
      const [internalState, dispatch] = React22.useReducer(
        (state2, action) => {
          if (action.type === SYNC_STATE) {
            return { ...state2, state: action.state };
          }
          const next = reducer(state2, action);
          if (isControlled && !Object.is(next.state, state2.state)) {
            onChange(next.state);
          }
          return next;
        },
        ...args
      );
      const uncontrolledState = internalState.state;
      const prevValueRef = React22.useRef(uncontrolledState);
      React22.useEffect(() => {
        if (prevValueRef.current !== uncontrolledState) {
          prevValueRef.current = uncontrolledState;
          if (!isControlled) {
            onChange(uncontrolledState);
          }
        }
      }, [uncontrolledState, prevValueRef, isControlled]);
      const state = React22.useMemo(() => {
        const isControlled2 = controlledState !== void 0;
        if (isControlled2) {
          return { ...internalState, state: controlledState };
        }
        return internalState;
      }, [internalState, controlledState]);
      React22.useEffect(() => {
        if (isControlled && !Object.is(controlledState, internalState.state)) {
          dispatch({ type: SYNC_STATE, state: controlledState });
        }
      }, [controlledState, internalState.state, isControlled]);
      return [state, dispatch];
    }
    __name6(useControllableStateReducer, "useControllableStateReducer");

    // node_modules/.pnpm/@radix-ui+react-use-is-hydrated@0.1.5_react@19.3.1/node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
    var React23 = __toESM(require("react"), 1);
    var React6 = __toESM(require("react"), 1);
    var __defProp8 = Object.defineProperty;
    var __name7 = (target, value) => __defProp8(target, "name", { value, configurable: true });
    var _isHydrated = false;
    function useIsHydrated() {
      const [isHydrated, setIsHydrated] = React6.useState(_isHydrated);
      React6.useEffect(() => {
        if (!_isHydrated) {
          _isHydrated = true;
          setIsHydrated(true);
        }
      }, []);
      return isHydrated;
    }
    __name7(useIsHydrated, "useIsHydrated");
    var useReactSyncExternalStore = React23[" useSyncExternalStore ".trim().toString()];
    function subscribe() {
      return () => {
      };
    }
    __name7(subscribe, "subscribe");
    function useIsHydratedModern() {
      return useReactSyncExternalStore(
        subscribe,
        () => true,
        () => false
      );
    }
    __name7(useIsHydratedModern, "useIsHydratedModern");
    var useIsHydrated2 = typeof useReactSyncExternalStore === "function" ? useIsHydratedModern : useIsHydrated;

    // node_modules/.pnpm/@radix-ui+react-use-size@1.1.8_react@19.3.1/node_modules/@radix-ui/react-use-size/dist/index.mjs
    var React7 = __toESM(require("react"), 1);
    var __defProp9 = Object.defineProperty;
    var __name8 = (target, value) => __defProp9(target, "name", { value, configurable: true });
    function useSize(element) {
      const [size, setSize] = React7.useState(void 0);
      useLayoutEffect2(() => {
        if (element) {
          const initialWidth = element.offsetWidth;
          const initialHeight = element.offsetHeight;
          setSize((previousSize) => {
            if (previousSize && previousSize.width === initialWidth && previousSize.height === initialHeight) {
              return previousSize;
            }
            return { width: initialWidth, height: initialHeight };
          });
          let lastWidth = initialWidth;
          let lastHeight = initialHeight;
          let rAF = 0;
          const resizeObserver = new ResizeObserver((entries) => {
            if (!Array.isArray(entries)) {
              return;
            }
            if (!entries.length) {
              return;
            }
            const entry = entries[0];
            window.cancelAnimationFrame(rAF);
            rAF = window.requestAnimationFrame(() => {
              let width;
              let height;
              if ("borderBoxSize" in entry) {
                const borderSizeEntry = entry["borderBoxSize"];
                const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
                width = borderSize["inlineSize"];
                height = borderSize["blockSize"];
              } else {
                width = element.offsetWidth;
                height = element.offsetHeight;
              }
              if (width === lastWidth && height === lastHeight) {
                return;
              }
              lastWidth = width;
              lastHeight = height;
              setSize({ width, height });
            });
          });
          resizeObserver.observe(element, { box: "border-box" });
          return () => {
            window.cancelAnimationFrame(rAF);
            resizeObserver.unobserve(element);
          };
        } else {
          setSize(void 0);
        }
      }, [element]);
      return size;
    }
    __name8(useSize, "useSize");

    // node_modules/.pnpm/@radix-ui+react-primitive@2.2.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-primitive/dist/index.mjs
    var React10 = __toESM(require("react"), 1);
    var ReactDOM = __toESM(require("react-dom"), 1);

    // node_modules/.pnpm/@radix-ui+react-slot@1.5.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-slot/dist/index.mjs
    var React9 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/react.mjs
    var React8 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/type-checking.mjs
    var __defProp10 = Object.defineProperty;
    var __name9 = (target, value) => __defProp10(target, "name", { value, configurable: true });
    function isFunction2(value) {
      return !(!value || "[object Function]" !== {}.toString.call(value));
    }
    __name9(isFunction2, "isFunction");
    function isPromiseLike(value) {
      return typeof value === "object" && value !== null && "then" in value;
    }
    __name9(isPromiseLike, "isPromiseLike");

    // node_modules/.pnpm/@radix-ui+utils@0.0.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/utils/dist/react.mjs
    var __defProp11 = Object.defineProperty;
    var __name10 = (target, value) => __defProp11(target, "name", { value, configurable: true });
    var use = React8[" use ".trim().toString()];
    var REACT_LAZY_TYPE = Symbol.for("react.lazy");
    function isLazyComponent(element) {
      return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
    }
    __name10(isLazyComponent, "isLazyComponent");
    function useUnwrappedLazy(value) {
      let unwrapped = value;
      while (isLazyComponent(unwrapped) && typeof use === "function") {
        unwrapped = use(unwrapped._payload);
      }
      return unwrapped;
    }
    __name10(useUnwrappedLazy, "useUnwrappedLazy");

    // node_modules/.pnpm/@radix-ui+react-slot@1.5.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-slot/dist/index.mjs
    var __defProp12 = Object.defineProperty;
    var __name11 = (target, value) => __defProp12(target, "name", { value, configurable: true });
    var use2 = React9[" use ".trim().toString()];
    // @__NO_SIDE_EFFECTS__
    function createSlot(ownerName) {
      const Slot2 = React9.forwardRef((props, forwardedRef) => {
        let { children, ...slotProps } = props;
        let slottableElement = null;
        let hasSlottable = false;
        const newChildren = [];
        children = useUnwrappedLazy(children);
        React9.Children.forEach(children, (maybeSlottable) => {
          if (isSlottable(maybeSlottable)) {
            hasSlottable = true;
            const slottable = maybeSlottable;
            let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
            while (isLazyComponent(child) && typeof use2 === "function") {
              child = use2(child._payload);
            }
            slottableElement = getSlottableElementFromSlottable(slottable, child);
            newChildren.push(slottableElement?.props?.children);
          } else {
            newChildren.push(maybeSlottable);
          }
        });
        if (slottableElement) {
          slottableElement = React9.cloneElement(slottableElement, void 0, newChildren);
        } else if (
          // A `Slottable` was found but it didn't resolve to a single element (e.g.
          // it wrapped multiple elements, text, or a render-prop `child` that
          // wasn't an element). Don't fall back to treating the `Slottable` wrapper
          // itself as the slot target — throw a descriptive error below instead.
          !hasSlottable && React9.Children.count(children) === 1 && React9.isValidElement(children)
        ) {
          slottableElement = children;
        }
        const slottableElementRef = slottableElement ? getElementRef(slottableElement) : void 0;
        const composedRef = useComposedRefs(forwardedRef, slottableElementRef);
        if (!slottableElement) {
          if (children || children === 0) {
            throw new Error(
              hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName)
            );
          }
          return children;
        }
        const mergedProps = mergeProps(slotProps, slottableElement.props ?? {});
        if (slottableElement.type !== React9.Fragment) {
          mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
        }
        return React9.cloneElement(slottableElement, mergedProps);
      });
      Slot2.displayName = `${ownerName}.Slot`;
      return Slot2;
    }
    __name11(createSlot, "createSlot");
    var SLOTTABLE_IDENTIFIER = Symbol.for("radix.slottable");
    // @__NO_SIDE_EFFECTS__
    function createSlottable(ownerName) {
      const Slottable2 = /* @__PURE__ */ __name11((props) => "child" in props ? props.children(props.child) : props.children, "Slottable");
      Slottable2.displayName = `${ownerName}.Slottable`;
      Slottable2.__radixId = SLOTTABLE_IDENTIFIER;
      return Slottable2;
    }
    __name11(createSlottable, "createSlottable");
    var getSlottableElementFromSlottable = /* @__PURE__ */ __name11((slottable, child) => {
      if ("child" in slottable.props) {
        if (!React9.isValidElement(child)) return null;
        return React9.cloneElement(child, void 0, slottable.props.children(child.props.children));
      }
      return React9.isValidElement(child) ? child : null;
    }, "getSlottableElementFromSlottable");
    function mergeProps(slotProps, childProps) {
      const overrideProps = { ...childProps };
      for (const propName in childProps) {
        const slotPropValue = slotProps[propName];
        const childPropValue = childProps[propName];
        const isHandler = /^on[A-Z]/.test(propName);
        if (isHandler) {
          if (slotPropValue && childPropValue) {
            overrideProps[propName] = (...args) => {
              const result = childPropValue(...args);
              slotPropValue(...args);
              return result;
            };
          } else if (slotPropValue) {
            overrideProps[propName] = slotPropValue;
          }
        } else if (propName === "style") {
          overrideProps[propName] = { ...slotPropValue, ...childPropValue };
        } else if (propName === "className") {
          overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
        } else if (propName === "aria-describedby") {
          overrideProps[propName] = concatAriaDescribedby(childPropValue, slotPropValue);
        }
      }
      return { ...slotProps, ...overrideProps };
    }
    __name11(mergeProps, "mergeProps");
    function getElementRef(element) {
      let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
      let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
      if (mayWarn) {
        return element.ref;
      }
      getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
      mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
      if (mayWarn) {
        return element.props.ref;
      }
      return element.props.ref || element.ref;
    }
    __name11(getElementRef, "getElementRef");
    function isSlottable(child) {
      return React9.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
    }
    __name11(isSlottable, "isSlottable");
    function concatAriaDescribedby(...values) {
      const ids = /* @__PURE__ */ new Set();
      for (const value of values) {
        if (typeof value !== "string") continue;
        for (const id3 of String(value).trim().split(/\s+/)) {
          if (id3) ids.add(id3);
        }
      }
      return ids.size > 0 ? Array.from(ids).join(" ") : void 0;
    }
    __name11(concatAriaDescribedby, "concatAriaDescribedby");
    var createSlotError = /* @__PURE__ */ __name11((ownerName) => {
      return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
    }, "createSlotError");
    var createSlottableError = /* @__PURE__ */ __name11((ownerName) => {
      return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
    }, "createSlottableError");

    // node_modules/.pnpm/@radix-ui+react-primitive@2.2.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-primitive/dist/index.mjs
    var import_jsx_runtime2 = require("react/jsx-runtime");
    var __defProp13 = Object.defineProperty;
    var __name12 = (target, value) => __defProp13(target, "name", { value, configurable: true });
    var NODES = [
      "a",
      "button",
      "div",
      "form",
      "h2",
      "h3",
      "img",
      "input",
      "label",
      "li",
      "nav",
      "ol",
      "p",
      "select",
      "span",
      "svg",
      "ul"
    ];
    var Primitive = NODES.reduce((primitive, node) => {
      const Slot = createSlot(`Primitive.${node}`);
      const Node2 = React10.forwardRef((props, forwardedRef) => {
        const { asChild, ...primitiveProps } = props;
        const Comp = asChild ? Slot : node;
        if (typeof window !== "undefined") {
          window[Symbol.for("radix-ui")] = true;
        }
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Comp, { ...primitiveProps, ref: forwardedRef });
      });
      Node2.displayName = `Primitive.${node}`;
      return { ...primitive, [node]: Node2 };
    }, {});
    function dispatchDiscreteCustomEvent(target, event) {
      if (target) ReactDOM.flushSync(() => target.dispatchEvent(event));
    }
    __name12(dispatchDiscreteCustomEvent, "dispatchDiscreteCustomEvent");

    // node_modules/.pnpm/@radix-ui+react-switch@1.4.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-switch/dist/index.mjs
    var import_jsx_runtime3 = require("react/jsx-runtime");
    var __defProp14 = Object.defineProperty;
    var __name13 = (target, value) => __defProp14(target, "name", { value, configurable: true });
    var SWITCH_NAME = "Switch";
    var [createSwitchContext, createSwitchScope] = createContextScope(SWITCH_NAME);
    var [SwitchProviderImpl, useSwitchContext] = createSwitchContext(SWITCH_NAME);
    function SwitchProvider(props) {
      const {
        __scopeSwitch,
        checked: checkedProp,
        children,
        defaultChecked,
        disabled,
        form,
        name,
        onCheckedChange,
        required,
        value = "on",
        // @ts-expect-error
        internal_do_not_use_render
      } = props;
      const [checked, setChecked] = useControllableState({
        prop: checkedProp,
        defaultProp: defaultChecked ?? false,
        onChange: onCheckedChange,
        caller: SWITCH_NAME
      });
      const [control, setControl] = React11.useState(null);
      const [bubbleInput, setBubbleInput] = React11.useState(null);
      const [userClick, setUserClick] = React11.useState(null);
      const isHydrated = useIsHydrated2();
      const isFormControl = control ? !!form || !!control.closest("form") : (
        // We set this to true by default so that events bubble to forms without JS (SSR)
        !isHydrated
      );
      const context = {
        checked,
        setChecked,
        disabled,
        control,
        setControl,
        name,
        form,
        value,
        userClick,
        onUserClick: setUserClick,
        required,
        defaultChecked,
        isFormControl,
        bubbleInput,
        setBubbleInput
      };
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SwitchProviderImpl, { scope: __scopeSwitch, ...context, children: isFunction3(internal_do_not_use_render) ? internal_do_not_use_render(context) : children });
    }
    __name13(SwitchProvider, "SwitchProvider");
    var TRIGGER_NAME = "SwitchTrigger";
    var SwitchTrigger = /* @__PURE__ */ React11.forwardRef(
      /* @__PURE__ */ __name13(function SwitchTrigger2({ __scopeSwitch, onClick, ...switchProps }, forwardedRef) {
        const {
          control,
          form,
          value,
          disabled,
          checked,
          required,
          setControl,
          setChecked,
          onUserClick,
          isFormControl,
          bubbleInput
        } = useSwitchContext(TRIGGER_NAME, __scopeSwitch);
        const composedRefs = useComposedRefs(forwardedRef, setControl);
        const initialCheckedStateRef = React11.useRef(checked);
        React11.useEffect(() => {
          const associatedForm = form ? control?.ownerDocument.getElementById(form) : control?.form;
          if (associatedForm instanceof HTMLFormElement) {
            const reset = /* @__PURE__ */ __name13(() => setChecked(initialCheckedStateRef.current), "reset");
            associatedForm.addEventListener("reset", reset);
            return () => associatedForm.removeEventListener("reset", reset);
          }
        }, [control, form, setChecked]);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Primitive.button,
          {
            type: "button",
            role: "switch",
            "aria-checked": checked,
            "aria-required": required,
            "data-state": getState(checked),
            "data-disabled": disabled ? "" : void 0,
            disabled,
            value,
            ...switchProps,
            ref: composedRefs,
            onClick: composeEventHandlers(onClick, (event) => {
              const hasConsumerStoppedPropagation = event.isPropagationStopped();
              onUserClick({ requestedChecked: !checked, hasConsumerStoppedPropagation });
              setChecked((prevChecked) => !prevChecked);
              if (bubbleInput && isFormControl) {
                if (!hasConsumerStoppedPropagation) {
                  event.stopPropagation();
                }
              }
            })
          }
        );
      }, "SwitchTrigger")
    );
    var Switch = /* @__PURE__ */ React11.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name13(function Switch2(props, forwardedRef) {
        const {
          __scopeSwitch,
          name,
          checked,
          defaultChecked,
          required,
          disabled,
          value,
          onCheckedChange,
          form,
          ...switchProps
        } = props;
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          SwitchProvider,
          {
            __scopeSwitch,
            checked,
            defaultChecked,
            disabled,
            required,
            onCheckedChange,
            name,
            form,
            value,
            internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                SwitchTrigger,
                {
                  ...switchProps,
                  ref: forwardedRef,
                  __scopeSwitch
                }
              ),
              isFormControl && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                SwitchBubbleInput,
                {
                  __scopeSwitch
                }
              )
            ] })
          }
        );
      }, "Switch")
    );
    var THUMB_NAME = "SwitchThumb";
    var SwitchThumb = /* @__PURE__ */ React11.forwardRef(
      /* @__PURE__ */ __name13(function SwitchThumb2(props, forwardedRef) {
        const { __scopeSwitch, ...thumbProps } = props;
        const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...thumbProps,
            ref: forwardedRef
          }
        );
      }, "SwitchThumb")
    );
    var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
    var SwitchBubbleInput = /* @__PURE__ */ React11.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name13(function SwitchBubbleInput2({ __scopeSwitch, onClick, ...props }, forwardedRef) {
        const {
          control,
          userClick,
          checked,
          defaultChecked,
          required,
          disabled,
          name,
          value,
          form,
          bubbleInput,
          setBubbleInput
        } = useSwitchContext(BUBBLE_INPUT_NAME, __scopeSwitch);
        const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
        const controlSize = useSize(control);
        const shouldStopClickPropagationRef = React11.useRef(false);
        const prevCheckedRef = React11.useRef(checked);
        const handledUserClickRef = React11.useRef(userClick);
        const pendingUserClickRef = React11.useRef(null);
        React11.useEffect(() => {
          const input = bubbleInput;
          if (!input) return;
          const inputProto = window.HTMLInputElement.prototype;
          const descriptor = Object.getOwnPropertyDescriptor(
            inputProto,
            "checked"
          );
          const setChecked = descriptor.set;
          if (!setChecked) {
            return;
          }
          const checkedChanged = prevCheckedRef.current !== checked;
          prevCheckedRef.current = checked;
          const isNewUserClick = userClick !== null && userClick !== handledUserClickRef.current;
          handledUserClickRef.current = userClick;
          if (isNewUserClick) {
            pendingUserClickRef.current = checkedChanged ? null : userClick;
            if (checkedChanged) {
              setChecked.call(input, checked);
            }
            input.dispatchEvent(
              new Event("click", { bubbles: !userClick.hasConsumerStoppedPropagation })
            );
          } else if (checkedChanged) {
            const pendingUserClick = pendingUserClickRef.current;
            pendingUserClickRef.current = null;
            const isPendingUserChange = pendingUserClick?.requestedChecked === checked;
            shouldStopClickPropagationRef.current = true;
            setChecked.call(input, checked);
            input.dispatchEvent(
              new Event("click", {
                bubbles: !(isPendingUserChange && pendingUserClick.hasConsumerStoppedPropagation)
              })
            );
            shouldStopClickPropagationRef.current = false;
          }
        }, [bubbleInput, checked, userClick]);
        const defaultCheckedRef = React11.useRef(checked);
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Primitive.input,
          {
            type: "checkbox",
            "aria-hidden": true,
            defaultChecked: defaultChecked ?? defaultCheckedRef.current,
            required,
            disabled,
            name,
            value,
            form,
            ...props,
            tabIndex: -1,
            ref: composedRefs,
            onClick: composeEventHandlers(onClick, (event) => {
              if (shouldStopClickPropagationRef.current) {
                event.stopPropagation();
              }
            }),
            style: {
              ...props.style,
              ...controlSize,
              position: "absolute",
              pointerEvents: "none",
              opacity: 0,
              margin: 0,
              // We transform because the input is absolutely positioned but we have
              // rendered it **after** the button. This pulls it back to sit on top
              // of the button.
              transform: "translateX(-100%)"
            }
          }
        );
      }, "SwitchBubbleInput")
    );
    function isFunction3(value) {
      return typeof value === "function";
    }
    __name13(isFunction3, "isFunction");
    function getState(checked) {
      return checked ? "checked" : "unchecked";
    }
    __name13(getState, "getState");

    // node_modules/.pnpm/@radix-ui+react-radio-group@1.5.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-radio-group/dist/index.mjs
    var React26 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+react-roving-focus@1.2.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-roving-focus/dist/index.mjs
    var React16 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+react-collection@1.2.4_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-collection/dist/index.mjs
    var React12 = __toESM(require("react"), 1);
    var import_jsx_runtime4 = require("react/jsx-runtime");
    var React24 = __toESM(require("react"), 1);
    var import_jsx_runtime5 = require("react/jsx-runtime");
    var __defProp15 = Object.defineProperty;
    var __name14 = (target, value) => __defProp15(target, "name", { value, configurable: true });
    // @__NO_SIDE_EFFECTS__
    function createCollection(name) {
      const PROVIDER_NAME = name + "CollectionProvider";
      const [createCollectionContext, createCollectionScope2] = createContextScope(PROVIDER_NAME);
      const [CollectionProviderImpl, useCollectionContext] = createCollectionContext(
        PROVIDER_NAME,
        { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
      );
      const CollectionProvider = /* @__PURE__ */ __name14((props) => {
        const { scope, children } = props;
        const ref = React12.useRef(null);
        const itemMap = React12.useRef(/* @__PURE__ */ new Map()).current;
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionProviderImpl, { scope, itemMap, collectionRef: ref, children });
      }, "CollectionProvider");
      CollectionProvider.displayName = PROVIDER_NAME;
      const COLLECTION_SLOT_NAME = name + "CollectionSlot";
      const CollectionSlotImpl = createSlot(COLLECTION_SLOT_NAME);
      const CollectionSlot = React12.forwardRef(
        (props, forwardedRef) => {
          const { scope, children } = props;
          const context = useCollectionContext(COLLECTION_SLOT_NAME, scope);
          const composedRefs = useComposedRefs(forwardedRef, context.collectionRef);
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
        }
      );
      CollectionSlot.displayName = COLLECTION_SLOT_NAME;
      const ITEM_SLOT_NAME = name + "CollectionItemSlot";
      const ITEM_DATA_ATTR = "data-radix-collection-item";
      const CollectionItemSlotImpl = createSlot(ITEM_SLOT_NAME);
      const CollectionItemSlot = React12.forwardRef(
        (props, forwardedRef) => {
          const { scope, children, ...itemData } = props;
          const ref = React12.useRef(null);
          const composedRefs = useComposedRefs(forwardedRef, ref);
          const context = useCollectionContext(ITEM_SLOT_NAME, scope);
          React12.useEffect(() => {
            context.itemMap.set(ref, { ref, ...itemData });
            return () => void context.itemMap.delete(ref);
          });
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
        }
      );
      CollectionItemSlot.displayName = ITEM_SLOT_NAME;
      function useCollection2(scope) {
        const context = useCollectionContext(name + "CollectionConsumer", scope);
        const getItems = React12.useCallback(() => {
          const collectionNode = context.collectionRef.current;
          if (!collectionNode) return [];
          const orderedNodes = Array.from(collectionNode.querySelectorAll(`[${ITEM_DATA_ATTR}]`));
          const items = Array.from(context.itemMap.values());
          const orderedItems = items.sort(
            (a, b) => orderedNodes.indexOf(a.ref.current) - orderedNodes.indexOf(b.ref.current)
          );
          return orderedItems;
        }, [context.collectionRef, context.itemMap]);
        return getItems;
      }
      __name14(useCollection2, "useCollection");
      return [
        { Provider: CollectionProvider, Slot: CollectionSlot, ItemSlot: CollectionItemSlot },
        useCollection2,
        createCollectionScope2
      ];
    }
    __name14(createCollection, "createCollection");
    var __instantiated = /* @__PURE__ */ new WeakMap();
    var OrderedDict = class _OrderedDict extends Map {
      static {
        __name14(this, "OrderedDict");
      }
      #keys;
      constructor(entries) {
        super(entries);
        this.#keys = [...super.keys()];
        __instantiated.set(this, true);
      }
      set(key, value) {
        if (__instantiated.get(this) && !this.has(key)) {
          this.#keys.push(key);
        }
        super.set(key, value);
        return this;
      }
      /**
       * Sets a key-value pair so that it ends up at the given index.
       * - Existing keys are moved
       * - Negative indices count from the end of the resulting dictionary, so
       *   inserting at -1 makes the item the last one, -2 the second to last, etc.
       * - Out-of-range indices are clamped
       */
      insert(index, key, value) {
        const has = this.has(key);
        const finalSize = has ? this.size : this.size + 1;
        const relativeIndex = toSafeInteger(index);
        const targetIndex = relativeIndex >= 0 ? Math.min(relativeIndex, finalSize - 1) : Math.max(finalSize + relativeIndex, 0);
        if (has ? this.#keys.indexOf(key) === targetIndex : targetIndex === this.size) {
          this.set(key, value);
          return this;
        }
        const keys = this.#keys.filter((existingKey) => existingKey !== key);
        keys.splice(targetIndex, 0, key);
        const entries = keys.map((entryKey) => [
          entryKey,
          entryKey === key ? value : this.get(entryKey)
        ]);
        this.clear();
        for (const [entryKey, entryValue] of entries) {
          this.set(entryKey, entryValue);
        }
        return this;
      }
      with(index, key, value) {
        const copy = new _OrderedDict(this);
        copy.insert(index, key, value);
        return copy;
      }
      before(key) {
        const index = this.#keys.indexOf(key) - 1;
        if (index < 0) {
          return void 0;
        }
        return this.entryAt(index);
      }
      /**
       * Sets a new key-value pair at the position before the given key.
       */
      setBefore(key, newKey, value) {
        const index = this.#keys.indexOf(key);
        if (index === -1) {
          return this;
        }
        const currentIndex = this.#keys.indexOf(newKey);
        const targetIndex = currentIndex !== -1 && currentIndex < index ? index - 1 : index;
        return this.insert(targetIndex, newKey, value);
      }
      after(key) {
        let index = this.#keys.indexOf(key);
        index = index === -1 || index === this.size - 1 ? -1 : index + 1;
        if (index === -1) {
          return void 0;
        }
        return this.entryAt(index);
      }
      /**
       * Sets a new key-value pair at the position after the given key.
       */
      setAfter(key, newKey, value) {
        const index = this.#keys.indexOf(key);
        if (index === -1) {
          return this;
        }
        const currentIndex = this.#keys.indexOf(newKey);
        const targetIndex = currentIndex !== -1 && currentIndex <= index ? index : index + 1;
        return this.insert(targetIndex, newKey, value);
      }
      first() {
        return this.entryAt(0);
      }
      last() {
        return this.entryAt(-1);
      }
      clear() {
        this.#keys = [];
        return super.clear();
      }
      delete(key) {
        const deleted = super.delete(key);
        if (deleted) {
          this.#keys.splice(this.#keys.indexOf(key), 1);
        }
        return deleted;
      }
      deleteAt(index) {
        const key = this.keyAt(index);
        if (key !== void 0) {
          return this.delete(key);
        }
        return false;
      }
      at(index) {
        const key = at(this.#keys, index);
        if (key !== void 0) {
          return this.get(key);
        }
      }
      entryAt(index) {
        const key = at(this.#keys, index);
        if (key !== void 0) {
          return [key, this.get(key)];
        }
      }
      indexOf(key) {
        return this.#keys.indexOf(key);
      }
      keyAt(index) {
        return at(this.#keys, index);
      }
      from(key, offset) {
        const index = this.indexOf(key);
        if (index === -1) {
          return void 0;
        }
        let dest = index + offset;
        if (dest < 0) dest = 0;
        if (dest >= this.size) dest = this.size - 1;
        return this.at(dest);
      }
      keyFrom(key, offset) {
        const index = this.indexOf(key);
        if (index === -1) {
          return void 0;
        }
        let dest = index + offset;
        if (dest < 0) dest = 0;
        if (dest >= this.size) dest = this.size - 1;
        return this.keyAt(dest);
      }
      find(predicate, thisArg) {
        let index = 0;
        for (const entry of this) {
          if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
            return entry;
          }
          index++;
        }
        return void 0;
      }
      findIndex(predicate, thisArg) {
        let index = 0;
        for (const entry of this) {
          if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
            return index;
          }
          index++;
        }
        return -1;
      }
      filter(predicate, thisArg) {
        const entries = [];
        let index = 0;
        for (const entry of this) {
          if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
            entries.push(entry);
          }
          index++;
        }
        return new _OrderedDict(entries);
      }
      map(callbackfn, thisArg) {
        const entries = [];
        let index = 0;
        for (const entry of this) {
          entries.push([entry[0], Reflect.apply(callbackfn, thisArg, [entry, index, this])]);
          index++;
        }
        return new _OrderedDict(entries);
      }
      reduce(...args) {
        const [callbackfn, initialValue] = args;
        const hasInitialValue = args.length > 1;
        if (!hasInitialValue && this.size === 0) {
          throw new TypeError("Reduce of empty OrderedDict with no initial value");
        }
        let index = 0;
        let accumulator = initialValue;
        for (const entry of this) {
          if (index === 0 && !hasInitialValue) {
            accumulator = entry;
          } else {
            accumulator = Reflect.apply(callbackfn, this, [accumulator, entry, index, this]);
          }
          index++;
        }
        return accumulator;
      }
      reduceRight(...args) {
        const [callbackfn, initialValue] = args;
        const hasInitialValue = args.length > 1;
        if (!hasInitialValue && this.size === 0) {
          throw new TypeError("Reduce of empty OrderedDict with no initial value");
        }
        let accumulator = initialValue;
        for (let index = this.size - 1; index >= 0; index--) {
          const entry = this.entryAt(index);
          if (index === this.size - 1 && !hasInitialValue) {
            accumulator = entry;
          } else {
            accumulator = Reflect.apply(callbackfn, this, [accumulator, entry, index, this]);
          }
        }
        return accumulator;
      }
      /**
       * Sorts the dictionary in place. This method mutates the dictionary and
       * returns a reference to the same object
       *
       * @param compareFn Function used to determine the order of the elements. It
       * is expected to return a negative value if the first argument is less than
       * the second argument, zero if they're equal, and a positive value otherwise.
       */
      sort(compareFn) {
        if (typeof compareFn !== "function") {
          throw new TypeError(`OrderedDict.sort requires a compare function`);
        }
        const entries = [...this.entries()].sort(compareFn);
        this.clear();
        for (const [key, value] of entries) {
          this.set(key, value);
        }
        return this;
      }
      /**
       * Returns a copy of the dictionary with its elements sorted.
       *
       * @param compareFn Function used to determine the order of the elements. It
       * is expected to return a negative value if the first argument is less than
       * the second argument, zero if they're equal, and a positive value otherwise.
       */
      toSorted(compareFn) {
        if (typeof compareFn !== "function") {
          throw new TypeError(`OrderedDict.toSorted requires a compare function`);
        }
        const entries = [...this.entries()].sort(compareFn);
        return new _OrderedDict(entries);
      }
      toReversed() {
        const reversed = new _OrderedDict();
        for (let index = this.size - 1; index >= 0; index--) {
          const key = this.keyAt(index);
          const element = this.get(key);
          reversed.set(key, element);
        }
        return reversed;
      }
      toSpliced(...args) {
        const entries = [...this.entries()];
        entries.splice(...args);
        return new _OrderedDict(entries);
      }
      slice(start, end) {
        const result = new _OrderedDict();
        for (const key of this.#keys.slice(start, end)) {
          result.set(key, this.get(key));
        }
        return result;
      }
      every(predicate, thisArg) {
        let index = 0;
        for (const entry of this) {
          if (!Reflect.apply(predicate, thisArg, [entry, index, this])) {
            return false;
          }
          index++;
        }
        return true;
      }
      some(predicate, thisArg) {
        let index = 0;
        for (const entry of this) {
          if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
            return true;
          }
          index++;
        }
        return false;
      }
    };
    function at(array, index) {
      if ("at" in Array.prototype) {
        return Array.prototype.at.call(array, index);
      }
      const actualIndex = toSafeIndex(array, index);
      return actualIndex === -1 ? void 0 : array[actualIndex];
    }
    __name14(at, "at");
    function toSafeIndex(array, index) {
      const length = array.length;
      const relativeIndex = toSafeInteger(index);
      const actualIndex = relativeIndex >= 0 ? relativeIndex : length + relativeIndex;
      return actualIndex < 0 || actualIndex >= length ? -1 : actualIndex;
    }
    __name14(toSafeIndex, "toSafeIndex");
    function toSafeInteger(number2) {
      return number2 !== number2 || number2 === 0 ? 0 : Math.trunc(number2);
    }
    __name14(toSafeInteger, "toSafeInteger");
    // @__NO_SIDE_EFFECTS__
    function createCollection2(name) {
      const PROVIDER_NAME = name + "CollectionProvider";
      const [createCollectionContext, createCollectionScope2] = createContextScope(PROVIDER_NAME);
      const [CollectionStableContextProvider, useStableCollectionContext] = createCollectionContext(PROVIDER_NAME);
      CollectionStableContextProvider.displayName = name + "CollectionStableContextProvider";
      const [CollectionStatefulContextProvider, useStatefulCollectionContext] = createCollectionContext(PROVIDER_NAME);
      CollectionStatefulContextProvider.displayName = name + "CollectionStatefulContextProvider";
      const CollectionProvider = /* @__PURE__ */ __name14(({ state, ...props }) => {
        return state ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollectionProviderImpl, { ...props, state }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollectionInit, { ...props });
      }, "CollectionProvider");
      CollectionProvider.displayName = PROVIDER_NAME;
      const CollectionInit = /* @__PURE__ */ __name14((props) => {
        const state = useInitCollection();
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollectionProviderImpl, { ...props, state });
      }, "CollectionInit");
      CollectionInit.displayName = name + "CollectionInit";
      const CollectionProviderImpl = /* @__PURE__ */ __name14((props) => {
        const { scope, children, state } = props;
        const ref = React24.useRef(null);
        const [collectionElement, setCollectionElement] = React24.useState(
          null
        );
        const composeRefs3 = useComposedRefs(ref, setCollectionElement);
        const [collection, setCollection] = state;
        const registryRef = React24.useRef(
          new OrderedDict()
        );
        const getCollection = React24.useCallback(() => {
          const registry = registryRef.current;
          if (!isInDocumentOrder(registry)) {
            registry.sort(sortByDocumentPosition);
          }
          return registry;
        }, []);
        React24.useEffect(() => {
          if (!collectionElement) {
            return;
          }
          const observer2 = getChildListObserver(() => {
            setCollection((map) => {
              const sorted = map.toSorted(sortByDocumentPosition);
              const orderChanged = sorted.some(([key], index) => map.keyAt(index) !== key);
              return orderChanged ? sorted : map;
            });
          });
          observer2.observe(collectionElement, {
            childList: true,
            subtree: true
          });
          return () => {
            observer2.disconnect();
          };
        }, [collectionElement, setCollection]);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          CollectionStableContextProvider,
          {
            scope,
            collectionElementRef: composeRefs3,
            collectionElementRefObject: ref,
            getCollection,
            setCollection,
            registryRef,
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              CollectionStatefulContextProvider,
              {
                scope,
                collectionElement,
                collection,
                children
              }
            )
          }
        );
      }, "CollectionProviderImpl");
      CollectionProviderImpl.displayName = name + "CollectionProviderImpl";
      const COLLECTION_SLOT_NAME = name + "CollectionSlot";
      const CollectionSlotImpl = createSlot(COLLECTION_SLOT_NAME);
      const CollectionSlot = React24.forwardRef(
        (props, forwardedRef) => {
          const { scope, children } = props;
          const context = useStableCollectionContext(COLLECTION_SLOT_NAME, scope);
          const composedRefs = useComposedRefs(forwardedRef, context.collectionElementRef);
          return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
        }
      );
      CollectionSlot.displayName = COLLECTION_SLOT_NAME;
      const ITEM_SLOT_NAME = name + "CollectionItemSlot";
      const ITEM_DATA_ATTR = "data-radix-collection-item";
      const CollectionItemSlotImpl = createSlot(ITEM_SLOT_NAME);
      const CollectionItemSlot = React24.forwardRef(
        (props, forwardedRef) => {
          const { scope, children, ...itemData } = props;
          const ref = React24.useRef(null);
          const context = useStableCollectionContext(ITEM_SLOT_NAME, scope);
          const { setCollection, registryRef } = context;
          const itemDataRef = React24.useRef(itemData);
          if (!shallowEqual(itemDataRef.current, itemData)) {
            itemDataRef.current = itemData;
          }
          const memoizedItemData = itemDataRef.current;
          const registerElement = React24.useCallback(
            (node) => {
              const registry = registryRef.current;
              if (node) {
                registry.set(node, {
                  ...itemDataRef.current,
                  element: node
                });
              } else if (ref.current) {
                registry.delete(ref.current);
              }
            },
            [registryRef]
          );
          const composedRefs = useComposedRefs(forwardedRef, registerElement, ref);
          useLayoutEffect2(() => {
            const node = ref.current;
            const registry = registryRef.current;
            if (node && registry.has(node)) {
              registry.set(node, { ...memoizedItemData, element: node });
            }
          }, [memoizedItemData, registryRef]);
          const registeredRef = React24.useRef(null);
          React24.useEffect(() => {
            const element = ref.current;
            const registered = registeredRef.current;
            if ((registered?.element ?? null) === element && (!element || registered?.itemData === memoizedItemData)) {
              return;
            }
            registeredRef.current = element ? { element, itemData: memoizedItemData } : null;
            setCollection((map) => {
              const next = new OrderedDict(map);
              if (registered && registered.element !== element) {
                next.delete(registered.element);
              }
              if (element) {
                next.set(element, { ...memoizedItemData, element });
              }
              return next.sort(sortByDocumentPosition);
            });
          });
          React24.useEffect(() => {
            return () => {
              const registered = registeredRef.current;
              registeredRef.current = null;
              if (!registered) {
                return;
              }
              setCollection((map) => {
                if (!map.has(registered.element)) {
                  return map;
                }
                const next = new OrderedDict(map);
                next.delete(registered.element);
                return next;
              });
            };
          }, [setCollection]);
          return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
        }
      );
      CollectionItemSlot.displayName = ITEM_SLOT_NAME;
      function useInitCollection() {
        return React24.useState(new OrderedDict());
      }
      __name14(useInitCollection, "useInitCollection");
      function useCollection2(scope) {
        const { collection } = useStatefulCollectionContext(name + "CollectionConsumer", scope);
        return collection;
      }
      __name14(useCollection2, "useCollection");
      function useGetCollection(scope) {
        const { getCollection } = useStableCollectionContext(name + "CollectionConsumer", scope);
        return getCollection;
      }
      __name14(useGetCollection, "useGetCollection");
      const functions = {
        createCollectionScope: createCollectionScope2,
        useCollection: useCollection2,
        useGetCollection,
        useInitCollection
      };
      return [
        { Provider: CollectionProvider, Slot: CollectionSlot, ItemSlot: CollectionItemSlot },
        functions
      ];
    }
    __name14(createCollection2, "createCollection");
    function shallowEqual(a, b) {
      if (a === b) return true;
      if (typeof a !== "object" || typeof b !== "object") return false;
      if (a == null || b == null) return false;
      const keysA = Object.keys(a);
      const keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;
      for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
        if (a[key] !== b[key]) return false;
      }
      return true;
    }
    __name14(shallowEqual, "shallowEqual");
    function isElementPreceding(a, b) {
      return !!(b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING);
    }
    __name14(isElementPreceding, "isElementPreceding");
    function isInDocumentOrder(dict) {
      let previous;
      for (const element of dict.keys()) {
        if (previous) {
          const position = previous.compareDocumentPosition(element);
          if (!(position & Node.DOCUMENT_POSITION_DISCONNECTED) && position & Node.DOCUMENT_POSITION_PRECEDING) {
            return false;
          }
        }
        previous = element;
      }
      return true;
    }
    __name14(isInDocumentOrder, "isInDocumentOrder");
    function sortByDocumentPosition(a, b) {
      return !a[1].element || !b[1].element ? 0 : isElementPreceding(a[1].element, b[1].element) ? -1 : 1;
    }
    __name14(sortByDocumentPosition, "sortByDocumentPosition");
    function getChildListObserver(callback) {
      const observer2 = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
          if (mutation.type === "childList") {
            callback();
            return;
          }
        }
      });
      return observer2;
    }
    __name14(getChildListObserver, "getChildListObserver");

    // node_modules/.pnpm/@radix-ui+react-id@1.1.7_react@19.3.1/node_modules/@radix-ui/react-id/dist/index.mjs
    var React13 = __toESM(require("react"), 1);
    var __defProp16 = Object.defineProperty;
    var __name15 = (target, value) => __defProp16(target, "name", { value, configurable: true });
    var useReactId = React13[" useId ".trim().toString()];
    var count = 0;
    function useIdModern(deterministicId) {
      const id3 = useReactId();
      return deterministicId || `radix-${id3}`;
    }
    __name15(useIdModern, "useIdModern");
    function useIdLegacy(deterministicId) {
      const [id3, setId] = React13.useState(void 0);
      useLayoutEffect2(() => {
        if (!deterministicId) setId((reactId) => reactId ?? String(count++));
      }, [deterministicId]);
      return deterministicId || (id3 ? `radix-${id3}` : "");
    }
    __name15(useIdLegacy, "useIdLegacy");
    var useId = typeof useReactId === "function" ? useIdModern : useIdLegacy;

    // node_modules/.pnpm/@radix-ui+react-use-callback-ref@1.1.7_react@19.3.1/node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
    var React14 = __toESM(require("react"), 1);
    var __defProp17 = Object.defineProperty;
    var __name16 = (target, value) => __defProp17(target, "name", { value, configurable: true });
    var useReactInsertionEffect2 = React14[" useInsertionEffect ".trim().toString()];
    function useCallbackRef(callback) {
      const callbackRef = React14.useRef(callback);
      if (typeof useReactInsertionEffect2 === "function") {
        useReactInsertionEffect2(() => {
          callbackRef.current = callback;
        });
      } else {
        useLayoutEffect2(() => {
          callbackRef.current = callback;
        });
      }
      return React14.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
    }
    __name16(useCallbackRef, "useCallbackRef");

    // node_modules/.pnpm/@radix-ui+react-direction@1.2.2_react@19.3.1/node_modules/@radix-ui/react-direction/dist/index.mjs
    var React15 = __toESM(require("react"), 1);
    var import_jsx_runtime6 = require("react/jsx-runtime");
    var __defProp18 = Object.defineProperty;
    var __name17 = (target, value) => __defProp18(target, "name", { value, configurable: true });
    var Direction = {
      LTR: "ltr",
      RTL: "rtl"
    };
    var DirectionContext = React15.createContext(void 0);
    function useDirection(localDir) {
      const globalDir = React15.useContext(DirectionContext);
      return localDir || globalDir || Direction.LTR;
    }
    __name17(useDirection, "useDirection");

    // node_modules/.pnpm/@radix-ui+react-roving-focus@1.2.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-roving-focus/dist/index.mjs
    var import_jsx_runtime7 = require("react/jsx-runtime");
    var __defProp19 = Object.defineProperty;
    var __name18 = (target, value) => __defProp19(target, "name", { value, configurable: true });
    var ENTRY_FOCUS = "rovingFocusGroup.onEntryFocus";
    var EVENT_OPTIONS = { bubbles: false, cancelable: true };
    var GROUP_NAME = "RovingFocusGroup";
    var [Collection, useCollection, createCollectionScope] = createCollection(GROUP_NAME);
    var [createRovingFocusGroupContext, createRovingFocusGroupScope] = createContextScope(
      GROUP_NAME,
      [createCollectionScope]
    );
    var Orientation = {
      Vertical: "vertical",
      Horizontal: "horizontal"
    };
    var Direction2 = {
      LTR: "ltr",
      RTL: "rtl"
    };
    var [RovingFocusProvider, useRovingFocusContext] = createRovingFocusGroupContext(GROUP_NAME);
    var RovingFocusGroup = /* @__PURE__ */ React16.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name18(function RovingFocusGroup2(props, forwardedRef) {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Collection.Provider, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Collection.Slot, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RovingFocusGroupImpl, { ...props, ref: forwardedRef }) }) });
      }, "RovingFocusGroup")
    );
    var RovingFocusGroupImpl = /* @__PURE__ */ React16.forwardRef(/* @__PURE__ */ __name18(function RovingFocusGroupImpl2(props, forwardedRef) {
      const {
        __scopeRovingFocusGroup,
        orientation,
        loop = false,
        dir,
        currentTabStopId: currentTabStopIdProp,
        defaultCurrentTabStopId,
        onCurrentTabStopIdChange,
        onEntryFocus,
        preventScrollOnEntryFocus = false,
        ...groupProps
      } = props;
      const ref = React16.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref);
      const direction = useDirection(dir);
      const [currentTabStopId, setCurrentTabStopId] = useControllableState({
        prop: currentTabStopIdProp,
        defaultProp: defaultCurrentTabStopId ?? null,
        onChange: onCurrentTabStopIdChange,
        caller: GROUP_NAME
      });
      const [isTabbingBackOut, setIsTabbingBackOut] = React16.useState(false);
      const handleEntryFocus = useCallbackRef(onEntryFocus);
      const getItems = useCollection(__scopeRovingFocusGroup);
      const isClickFocusRef = React16.useRef(false);
      const [focusableItemsCount, setFocusableItemsCount] = React16.useState(0);
      React16.useEffect(() => {
        const node = ref.current;
        if (node) {
          node.addEventListener(ENTRY_FOCUS, handleEntryFocus);
          return () => node.removeEventListener(ENTRY_FOCUS, handleEntryFocus);
        }
      }, [handleEntryFocus]);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        RovingFocusProvider,
        {
          scope: __scopeRovingFocusGroup,
          orientation,
          dir: direction,
          loop,
          currentTabStopId,
          onItemFocus: React16.useCallback(
            (tabStopId) => setCurrentTabStopId(tabStopId),
            [setCurrentTabStopId]
          ),
          onItemShiftTab: React16.useCallback(() => setIsTabbingBackOut(true), []),
          onFocusableItemAdd: React16.useCallback(
            () => setFocusableItemsCount((prevCount) => prevCount + 1),
            []
          ),
          onFocusableItemRemove: React16.useCallback(
            () => setFocusableItemsCount((prevCount) => prevCount - 1),
            []
          ),
          children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            Primitive.div,
            {
              tabIndex: isTabbingBackOut || focusableItemsCount === 0 ? -1 : 0,
              "data-orientation": orientation,
              ...groupProps,
              ref: composedRefs,
              style: { outline: "none", ...props.style },
              onMouseDown: composeEventHandlers(props.onMouseDown, () => {
                isClickFocusRef.current = true;
              }),
              onFocus: composeEventHandlers(props.onFocus, (event) => {
                const isKeyboardFocus = !isClickFocusRef.current;
                if (event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut) {
                  const entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
                  event.currentTarget.dispatchEvent(entryFocusEvent);
                  if (!entryFocusEvent.defaultPrevented) {
                    const items = getItems().filter((item) => item.focusable);
                    const activeItem = items.find((item) => item.active);
                    const currentItem = items.find((item) => item.id === currentTabStopId);
                    const candidateItems = [activeItem, currentItem, ...items].filter(
                      Boolean
                    );
                    const candidateNodes = candidateItems.map((item) => item.ref.current);
                    focusFirst(candidateNodes, preventScrollOnEntryFocus);
                  }
                }
                isClickFocusRef.current = false;
              }),
              onBlur: composeEventHandlers(props.onBlur, () => setIsTabbingBackOut(false))
            }
          )
        }
      );
    }, "RovingFocusGroupImpl"));
    var ITEM_NAME = "RovingFocusGroupItem";
    var RovingFocusGroupItem = /* @__PURE__ */ React16.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name18(function RovingFocusGroupItem2(props, forwardedRef) {
        const {
          __scopeRovingFocusGroup,
          focusable = true,
          active: active2 = false,
          tabStopId,
          children,
          ...itemProps
        } = props;
        const autoId = useId();
        const id3 = tabStopId || autoId;
        const context = useRovingFocusContext(ITEM_NAME, __scopeRovingFocusGroup);
        const isCurrentTabStop = context.currentTabStopId === id3;
        const getItems = useCollection(__scopeRovingFocusGroup);
        const { onFocusableItemAdd, onFocusableItemRemove, currentTabStopId } = context;
        const isHydrated = useIsHydrated2();
        useLayoutEffect2(() => {
          if (!isHydrated || !focusable) {
            return;
          }
          onFocusableItemAdd();
          return () => onFocusableItemRemove();
        }, [isHydrated, focusable, onFocusableItemAdd, onFocusableItemRemove]);
        React16.useEffect(() => {
          if (isHydrated || !focusable) {
            return;
          }
          onFocusableItemAdd();
          return () => onFocusableItemRemove();
        }, [isHydrated, focusable, onFocusableItemAdd, onFocusableItemRemove]);
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          Collection.ItemSlot,
          {
            scope: __scopeRovingFocusGroup,
            id: id3,
            focusable,
            active: active2,
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              Primitive.span,
              {
                tabIndex: isCurrentTabStop ? 0 : -1,
                "data-orientation": context.orientation,
                ...itemProps,
                ref: forwardedRef,
                onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
                  if (!focusable) event.preventDefault();
                  else context.onItemFocus(id3);
                }),
                onFocus: composeEventHandlers(props.onFocus, () => context.onItemFocus(id3)),
                onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
                  if (event.key === "Tab" && event.shiftKey) {
                    context.onItemShiftTab();
                    return;
                  }
                  if (event.target !== event.currentTarget) return;
                  const focusIntent = getFocusIntent(event, context.orientation, context.dir);
                  if (focusIntent !== void 0) {
                    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                    event.preventDefault();
                    const items = getItems().filter((item) => item.focusable);
                    let candidateNodes = items.map((item) => item.ref.current);
                    if (focusIntent === "last") candidateNodes.reverse();
                    else if (focusIntent === "prev" || focusIntent === "next") {
                      if (focusIntent === "prev") candidateNodes.reverse();
                      const currentIndex = candidateNodes.indexOf(event.currentTarget);
                      candidateNodes = context.loop ? wrapArray(candidateNodes, currentIndex + 1) : candidateNodes.slice(currentIndex + 1);
                    }
                    setTimeout(() => focusFirst(candidateNodes));
                  }
                }),
                children: typeof children === "function" ? children({ isCurrentTabStop, hasTabStop: currentTabStopId != null }) : children
              }
            )
          }
        );
      }, "RovingFocusGroupItem")
    );
    var MAP_KEY_TO_FOCUS_INTENT = {
      ArrowLeft: "prev",
      ArrowUp: "prev",
      ArrowRight: "next",
      ArrowDown: "next",
      PageUp: "first",
      Home: "first",
      PageDown: "last",
      End: "last"
    };
    function getDirectionAwareKey(key, dir) {
      if (dir !== Direction2.RTL) return key;
      return key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
    }
    __name18(getDirectionAwareKey, "getDirectionAwareKey");
    function getFocusIntent(event, orientation, dir) {
      const key = getDirectionAwareKey(event.key, dir);
      if (orientation === Orientation.Vertical && ["ArrowLeft", "ArrowRight"].includes(key)) {
        return void 0;
      }
      if (orientation === Orientation.Horizontal && ["ArrowUp", "ArrowDown"].includes(key)) {
        return void 0;
      }
      return MAP_KEY_TO_FOCUS_INTENT[key];
    }
    __name18(getFocusIntent, "getFocusIntent");
    function focusFirst(candidates, preventScroll = false) {
      const PREVIOUSLY_FOCUSED_ELEMENT = document.activeElement;
      for (const candidate of candidates) {
        if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
        candidate.focus({ preventScroll });
        if (document.activeElement !== PREVIOUSLY_FOCUSED_ELEMENT) return;
      }
    }
    __name18(focusFirst, "focusFirst");
    function wrapArray(array, startIndex) {
      return array.map((_, index) => array[(startIndex + index) % array.length]);
    }
    __name18(wrapArray, "wrapArray");

    // node_modules/.pnpm/@radix-ui+react-radio-group@1.5.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-radio-group/dist/index.mjs
    var React18 = __toESM(require("react"), 1);

    // node_modules/.pnpm/@radix-ui+react-presence@1.1.15_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-presence/dist/index.mjs
    var React25 = __toESM(require("react"), 1);
    var React17 = __toESM(require("react"), 1);
    var __defProp20 = Object.defineProperty;
    var __name19 = (target, value) => __defProp20(target, "name", { value, configurable: true });
    function useStateMachine(initialState, machine) {
      const [state, setState] = React17.useState(initialState);
      const stateRef = React17.useRef(state);
      const send = React17.useCallback(
        (event) => {
          const transitions = machine[stateRef.current];
          const nextState = transitions[event];
          if (nextState !== void 0) {
            stateRef.current = nextState;
            setState(nextState);
          }
        },
        [machine]
      );
      return [state, send];
    }
    __name19(useStateMachine, "useStateMachine");
    var Presence = /* @__PURE__ */ __name19((props) => {
      const { present, children } = props;
      const presence = usePresence(present);
      const child = typeof children === "function" ? children({ present: presence.isPresent }) : React25.Children.only(children);
      const ref = useStableComposedRefs(presence.ref, getElementRef2(child));
      const forceMount = typeof children === "function";
      return forceMount || presence.isPresent ? React25.cloneElement(child, { ref }) : null;
    }, "Presence");
    var PRESENCE_MACHINE = {
      mounted: {
        UNMOUNT: "unmounted",
        ANIMATION_OUT: "unmountSuspended"
      },
      unmountSuspended: {
        MOUNT: "mounted",
        ANIMATION_END: "unmounted"
      },
      unmounted: {
        MOUNT: "mounted"
      }
    };
    function usePresence(present) {
      const [node, setNode] = React25.useState();
      const stylesRef = React25.useRef(null);
      const prevPresentRef = React25.useRef(present);
      const prevAnimationNameRef = React25.useRef("none");
      const mountAnimationNameRef = React25.useRef(void 0);
      const initialState = present ? "mounted" : "unmounted";
      const [state, send] = useStateMachine(initialState, PRESENCE_MACHINE);
      React25.useEffect(() => {
        if (state === "mounted") {
          prevAnimationNameRef.current = mountAnimationNameRef.current ?? getAnimationName(stylesRef.current);
          mountAnimationNameRef.current = void 0;
        } else {
          prevAnimationNameRef.current = "none";
        }
      }, [state]);
      useLayoutEffect2(() => {
        const styles = stylesRef.current;
        const wasPresent = prevPresentRef.current;
        const hasPresentChanged = wasPresent !== present;
        if (hasPresentChanged) {
          const prevAnimationName = prevAnimationNameRef.current;
          const currentAnimationName = getAnimationName(styles);
          if (present) {
            mountAnimationNameRef.current = currentAnimationName;
            send("MOUNT");
          } else if (currentAnimationName === "none" || styles?.display === "none") {
            send("UNMOUNT");
          } else {
            const isAnimating = prevAnimationName !== currentAnimationName;
            if (wasPresent && isAnimating) {
              send("ANIMATION_OUT");
            } else {
              send("UNMOUNT");
            }
          }
          prevPresentRef.current = present;
        }
      }, [present, send]);
      useLayoutEffect2(() => {
        if (node) {
          let timeoutId;
          const ownerWindow = node.ownerDocument.defaultView ?? window;
          const handleAnimationEnd = /* @__PURE__ */ __name19((event) => {
            const currentAnimationName = getAnimationName(stylesRef.current);
            const isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName));
            if (event.target === node && isCurrentAnimation) {
              send("ANIMATION_END");
              if (!prevPresentRef.current) {
                const currentFillMode = node.style.animationFillMode;
                node.style.animationFillMode = "forwards";
                timeoutId = ownerWindow.setTimeout(() => {
                  if (node.style.animationFillMode === "forwards") {
                    node.style.animationFillMode = currentFillMode;
                  }
                });
              }
            }
          }, "handleAnimationEnd");
          const handleAnimationStart = /* @__PURE__ */ __name19((event) => {
            if (event.target === node) {
              prevAnimationNameRef.current = getAnimationName(stylesRef.current);
            }
          }, "handleAnimationStart");
          node.addEventListener("animationstart", handleAnimationStart);
          node.addEventListener("animationcancel", handleAnimationEnd);
          node.addEventListener("animationend", handleAnimationEnd);
          return () => {
            ownerWindow.clearTimeout(timeoutId);
            node.removeEventListener("animationstart", handleAnimationStart);
            node.removeEventListener("animationcancel", handleAnimationEnd);
            node.removeEventListener("animationend", handleAnimationEnd);
          };
        } else {
          send("ANIMATION_END");
        }
      }, [node, send]);
      return {
        isPresent: ["mounted", "unmountSuspended"].includes(state),
        ref: React25.useCallback((node2) => {
          if (node2) {
            const styles = getComputedStyle(node2);
            stylesRef.current = styles;
            mountAnimationNameRef.current = getAnimationName(styles);
          } else {
            stylesRef.current = null;
          }
          setNode(node2);
        }, [])
      };
    }
    __name19(usePresence, "usePresence");
    function setRef2(ref, value) {
      if (typeof ref === "function") {
        return ref(value);
      } else if (ref !== null && ref !== void 0) {
        ref.current = value;
      }
    }
    __name19(setRef2, "setRef");
    function useStableComposedRefs(...refs) {
      const refsRef = React25.useRef(refs);
      refsRef.current = refs;
      const attachedRefsRef = React25.useRef([]);
      return React25.useCallback((node) => {
        if (node === null) {
          const attachedRefs = attachedRefsRef.current;
          attachedRefsRef.current = [];
          for (const ref of attachedRefs) {
            setRef2(ref, null);
          }
          return;
        }
        const currentRefs = refsRef.current;
        attachedRefsRef.current = currentRefs;
        let hasCleanup = false;
        const cleanups = currentRefs.map((ref) => {
          const cleanup = setRef2(ref, node);
          if (!hasCleanup && typeof cleanup === "function") {
            hasCleanup = true;
          }
          return cleanup;
        });
        if (hasCleanup) {
          return () => {
            attachedRefsRef.current = [];
            for (let i = 0; i < cleanups.length; i++) {
              const cleanup = cleanups[i];
              if (typeof cleanup === "function") {
                cleanup();
              } else {
                setRef2(currentRefs[i], null);
              }
            }
          };
        }
      }, []);
    }
    __name19(useStableComposedRefs, "useStableComposedRefs");
    function getAnimationName(styles) {
      return styles?.animationName || "none";
    }
    __name19(getAnimationName, "getAnimationName");
    function getElementRef2(element) {
      let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
      let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
      if (mayWarn) {
        return element.ref;
      }
      getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
      mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
      if (mayWarn) {
        return element.props.ref;
      }
      return element.props.ref || element.ref;
    }
    __name19(getElementRef2, "getElementRef");

    // node_modules/.pnpm/@radix-ui+react-radio-group@1.5.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-radio-group/dist/index.mjs
    var import_jsx_runtime8 = require("react/jsx-runtime");
    var import_jsx_runtime9 = require("react/jsx-runtime");
    var __defProp21 = Object.defineProperty;
    var __name20 = (target, value) => __defProp21(target, "name", { value, configurable: true });
    var RADIO_NAME = "Radio";
    var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
    var [RadioProviderImpl, useRadioContext] = createRadioContext(RADIO_NAME);
    function RadioProvider(props) {
      const {
        __scopeRadio,
        checked = false,
        children,
        disabled,
        form,
        name,
        onCheck,
        required,
        value = "on",
        // @ts-expect-error
        internal_do_not_use_render
      } = props;
      const [control, setControl] = React18.useState(null);
      const [bubbleInput, setBubbleInput] = React18.useState(null);
      const [userClick, setUserClick] = React18.useState(null);
      const isHydrated = useIsHydrated2();
      const isFormControl = control ? !!form || !!control.closest("form") : (
        // We set this to true by default so that events bubble to forms without JS (SSR)
        !isHydrated
      );
      const context = {
        checked,
        disabled,
        required,
        name,
        form,
        value,
        control,
        setControl,
        userClick,
        onUserClick: setUserClick,
        isFormControl,
        bubbleInput,
        setBubbleInput,
        onCheck: /* @__PURE__ */ __name20(() => onCheck?.(), "onCheck")
      };
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RadioProviderImpl, { scope: __scopeRadio, ...context, children: isFunction4(internal_do_not_use_render) ? internal_do_not_use_render(context) : children });
    }
    __name20(RadioProvider, "RadioProvider");
    var TRIGGER_NAME2 = "RadioTrigger";
    var RadioTrigger = /* @__PURE__ */ React18.forwardRef(
      /* @__PURE__ */ __name20(function RadioTrigger2({ __scopeRadio, onClick, ...radioProps }, forwardedRef) {
        const {
          checked,
          disabled,
          value,
          setControl,
          onCheck,
          onUserClick,
          isFormControl,
          bubbleInput
        } = useRadioContext(TRIGGER_NAME2, __scopeRadio);
        const composedRefs = useComposedRefs(forwardedRef, setControl);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Primitive.button,
          {
            type: "button",
            role: "radio",
            "aria-checked": checked,
            "data-state": getState2(checked),
            "data-disabled": disabled ? "" : void 0,
            disabled,
            value,
            ...radioProps,
            ref: composedRefs,
            onClick: composeEventHandlers(onClick, (event) => {
              const hasConsumerStoppedPropagation = event.isPropagationStopped();
              if (!checked) {
                onUserClick({ hasConsumerStoppedPropagation });
                onCheck();
              }
              if (bubbleInput && isFormControl) {
                if (!hasConsumerStoppedPropagation) {
                  event.stopPropagation();
                }
              }
            })
          }
        );
      }, "RadioTrigger")
    );
    var INDICATOR_NAME = "RadioIndicator";
    var RadioIndicator = /* @__PURE__ */ React18.forwardRef(
      /* @__PURE__ */ __name20(function RadioIndicator2(props, forwardedRef) {
        const { __scopeRadio, forceMount, ...indicatorProps } = props;
        const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Presence, { present: forceMount || context.checked, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Primitive.span,
          {
            "data-state": getState2(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef
          }
        ) });
      }, "RadioIndicator")
    );
    var BUBBLE_INPUT_NAME2 = "RadioBubbleInput";
    var RadioBubbleInput = /* @__PURE__ */ React18.forwardRef(
      /* @__PURE__ */ __name20(function RadioBubbleInput2({ __scopeRadio, onClick, ...props }, forwardedRef) {
        const {
          control,
          checked,
          required,
          disabled,
          name,
          value,
          form,
          bubbleInput,
          setBubbleInput,
          userClick
        } = useRadioContext(BUBBLE_INPUT_NAME2, __scopeRadio);
        const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
        const controlSize = useSize(control);
        const shouldStopClickPropagationRef = React18.useRef(false);
        const prevCheckedRef = React18.useRef(checked);
        const handledUserClickRef = React18.useRef(userClick);
        const pendingUserClickRef = React18.useRef(null);
        React18.useEffect(() => {
          const input = bubbleInput;
          if (!input) return;
          const inputProto = window.HTMLInputElement.prototype;
          const descriptor = Object.getOwnPropertyDescriptor(
            inputProto,
            "checked"
          );
          const setChecked = descriptor.set;
          if (!setChecked) return;
          const checkedChanged = prevCheckedRef.current !== checked;
          prevCheckedRef.current = checked;
          const isNewUserClick = userClick !== null && userClick !== handledUserClickRef.current;
          handledUserClickRef.current = userClick;
          if (isNewUserClick) {
            pendingUserClickRef.current = checkedChanged ? null : userClick;
            if (checkedChanged) {
              setChecked.call(input, checked);
            }
            input.dispatchEvent(
              new Event("click", { bubbles: !userClick.hasConsumerStoppedPropagation })
            );
          } else if (checkedChanged) {
            const pendingUserClick = pendingUserClickRef.current;
            pendingUserClickRef.current = null;
            const isPendingUserChange = checked && pendingUserClick !== null;
            shouldStopClickPropagationRef.current = true;
            setChecked.call(input, checked);
            input.dispatchEvent(
              new Event("click", {
                bubbles: !(isPendingUserChange && pendingUserClick.hasConsumerStoppedPropagation)
              })
            );
            shouldStopClickPropagationRef.current = false;
          }
        }, [bubbleInput, checked, userClick]);
        const defaultCheckedRef = React18.useRef(checked);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          Primitive.input,
          {
            type: "radio",
            "aria-hidden": true,
            defaultChecked: defaultCheckedRef.current,
            required,
            disabled,
            name,
            value,
            form,
            ...props,
            tabIndex: -1,
            ref: composedRefs,
            onClick: composeEventHandlers(onClick, (event) => {
              if (shouldStopClickPropagationRef.current) {
                event.stopPropagation();
              }
            }),
            style: {
              ...props.style,
              ...controlSize,
              position: "absolute",
              pointerEvents: "none",
              opacity: 0,
              margin: 0,
              // We transform because the input is absolutely positioned but we have
              // rendered it **after** the button. This pulls it back to sit on top
              // of the button.
              transform: "translateX(-100%)"
            }
          }
        );
      }, "RadioBubbleInput")
    );
    function isFunction4(value) {
      return typeof value === "function";
    }
    __name20(isFunction4, "isFunction");
    function getState2(checked) {
      return checked ? "checked" : "unchecked";
    }
    __name20(getState2, "getState");
    var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    var RADIO_GROUP_NAME = "RadioGroup";
    var [createRadioGroupContext, createRadioGroupScope] = createContextScope(RADIO_GROUP_NAME, [
      createRovingFocusGroupScope,
      createRadioScope
    ]);
    var useRovingFocusGroupScope = createRovingFocusGroupScope();
    var useRadioScope = createRadioScope();
    var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
    var RadioGroup = /* @__PURE__ */ React26.forwardRef(
      /* @__PURE__ */ __name20(function RadioGroup2(props, forwardedRef) {
        const {
          __scopeRadioGroup,
          name,
          form,
          defaultValue,
          value: valueProp,
          required = false,
          disabled = false,
          orientation,
          dir,
          loop = true,
          onValueChange,
          ...groupProps
        } = props;
        const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
        const direction = useDirection(dir);
        const [value, setValue] = useControllableState({
          prop: valueProp,
          defaultProp: defaultValue ?? null,
          onChange: onValueChange,
          caller: RADIO_GROUP_NAME
        });
        const [control, setControl] = React26.useState(null);
        const composedRefs = useComposedRefs(forwardedRef, setControl);
        const initialValueRef = React26.useRef(value);
        React26.useEffect(() => {
          const associatedForm = form ? control?.ownerDocument.getElementById(form) : control?.closest("form");
          if (associatedForm instanceof HTMLFormElement) {
            const reset = /* @__PURE__ */ __name20(() => setValue(initialValueRef.current), "reset");
            associatedForm.addEventListener("reset", reset);
            return () => associatedForm.removeEventListener("reset", reset);
          }
        }, [control, form, setValue]);
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          RadioGroupProvider,
          {
            scope: __scopeRadioGroup,
            name,
            form,
            required,
            disabled,
            value,
            onValueChange: setValue,
            orientation,
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(RovingFocusGroup, { asChild: true, ...rovingFocusGroupScope, dir: direction, loop, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Primitive.div,
              {
                role: "radiogroup",
                "aria-required": required,
                "aria-orientation": orientation,
                "data-orientation": orientation,
                "aria-disabled": disabled || void 0,
                "data-disabled": disabled ? "" : void 0,
                dir: direction,
                ...groupProps,
                ref: composedRefs
              }
            ) })
          }
        );
      }, "RadioGroup")
    );
    var ITEM_PROVIDER_NAME = "RadioGroupItemProvider";
    var ITEM_TRIGGER_NAME = "RadioGroupItemTrigger";
    function RadioGroupItemProvider(props) {
      const {
        __scopeRadioGroup,
        value,
        disabled,
        children,
        // @ts-expect-error
        internal_do_not_use_render
      } = props;
      const context = useRadioGroupContext(ITEM_PROVIDER_NAME, __scopeRadioGroup);
      const radioScope = useRadioScope(__scopeRadioGroup);
      const isDisabled = context.disabled || disabled;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        RadioProvider,
        {
          ...radioScope,
          checked: context.value === value,
          disabled: isDisabled,
          required: context.required,
          name: context.name,
          form: context.form,
          value,
          onCheck: () => context.onValueChange(value),
          internal_do_not_use_render,
          children
        }
      );
    }
    __name20(RadioGroupItemProvider, "RadioGroupItemProvider");
    var RadioGroupItemTrigger = /* @__PURE__ */ React26.forwardRef(/* @__PURE__ */ __name20(function RadioGroupItemTrigger2(props, forwardedRef) {
      const { __scopeRadioGroup, ...triggerProps } = props;
      const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
      const radioScope = useRadioScope(__scopeRadioGroup);
      const { orientation } = useRadioGroupContext(ITEM_TRIGGER_NAME, __scopeRadioGroup);
      const { checked, disabled } = useRadioContext(ITEM_TRIGGER_NAME, radioScope.__scopeRadio);
      const ref = React26.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref);
      const isArrowKeyPressedRef = React26.useRef(false);
      React26.useEffect(() => {
        const handleKeyDown = /* @__PURE__ */ __name20((event) => {
          if (ARROW_KEYS.includes(event.key)) {
            isArrowKeyPressedRef.current = true;
          }
        }, "handleKeyDown");
        const handleKeyUp = /* @__PURE__ */ __name20(() => isArrowKeyPressedRef.current = false, "handleKeyUp");
        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("keyup", handleKeyUp);
        return () => {
          document.removeEventListener("keydown", handleKeyDown);
          document.removeEventListener("keyup", handleKeyUp);
        };
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        RovingFocusGroupItem,
        {
          asChild: true,
          ...rovingFocusGroupScope,
          focusable: !disabled,
          active: checked,
          children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            RadioTrigger,
            {
              ...radioScope,
              "data-orientation": orientation,
              ...triggerProps,
              ref: composedRefs,
              onKeyDown: composeEventHandlers(triggerProps.onKeyDown, (event) => {
                if (event.key === "Enter") event.preventDefault();
              }),
              onFocus: composeEventHandlers(triggerProps.onFocus, () => {
                if (isArrowKeyPressedRef.current) {
                  ref.current?.click();
                }
              })
            }
          )
        }
      );
    }, "RadioGroupItemTrigger"));
    var RadioGroupItem = /* @__PURE__ */ React26.forwardRef(
      /* @__PURE__ */ __name20(function RadioGroupItem2(props, forwardedRef) {
        const { __scopeRadioGroup, value, disabled, ...itemProps } = props;
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          RadioGroupItemProvider,
          {
            __scopeRadioGroup,
            value,
            disabled,
            internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                RadioGroupItemTrigger,
                {
                  ...itemProps,
                  ref: forwardedRef,
                  __scopeRadioGroup
                }
              ),
              isFormControl && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                RadioGroupItemBubbleInput,
                {
                  __scopeRadioGroup
                }
              )
            ] })
          }
        );
      }, "RadioGroupItem")
    );
    var RadioGroupItemBubbleInput = /* @__PURE__ */ React26.forwardRef(/* @__PURE__ */ __name20(function RadioGroupItemBubbleInput2(props, forwardedRef) {
      const { __scopeRadioGroup, ...bubbleProps } = props;
      const radioScope = useRadioScope(__scopeRadioGroup);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(RadioBubbleInput, { ...radioScope, ...bubbleProps, ref: forwardedRef });
    }, "RadioGroupItemBubbleInput"));
    var RadioGroupIndicator = /* @__PURE__ */ React26.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name20(function RadioGroupIndicator2(props, forwardedRef) {
        const { __scopeRadioGroup, ...indicatorProps } = props;
        const radioScope = useRadioScope(__scopeRadioGroup);
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(RadioIndicator, { ...radioScope, ...indicatorProps, ref: forwardedRef });
      }, "RadioGroupIndicator")
    );

    // node_modules/.pnpm/@radix-ui+react-collapsible@1.2.6_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@radix-ui/react-collapsible/dist/index.mjs
    var React19 = __toESM(require("react"), 1);
    var import_jsx_runtime10 = require("react/jsx-runtime");
    var __defProp22 = Object.defineProperty;
    var __name21 = (target, value) => __defProp22(target, "name", { value, configurable: true });
    var COLLAPSIBLE_NAME = "Collapsible";
    var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
    var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
    var Collapsible = /* @__PURE__ */ React19.forwardRef(
      /* @__PURE__ */ __name21(function Collapsible2(props, forwardedRef) {
        const {
          __scopeCollapsible,
          open: openProp,
          defaultOpen,
          disabled,
          onOpenChange,
          ...collapsibleProps
        } = props;
        const [open, setOpen] = useControllableState({
          prop: openProp,
          defaultProp: defaultOpen ?? false,
          onChange: onOpenChange,
          caller: COLLAPSIBLE_NAME
        });
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          CollapsibleProvider,
          {
            scope: __scopeCollapsible,
            disabled,
            contentId: useId(),
            open,
            onOpenToggle: React19.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
            children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              Primitive.div,
              {
                "data-state": getState3(open),
                "data-disabled": disabled ? "" : void 0,
                ...collapsibleProps,
                ref: forwardedRef
              }
            )
          }
        );
      }, "Collapsible")
    );
    var TRIGGER_NAME3 = "CollapsibleTrigger";
    var CollapsibleTrigger = /* @__PURE__ */ React19.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name21(function CollapsibleTrigger2(props, forwardedRef) {
        const { __scopeCollapsible, ...triggerProps } = props;
        const context = useCollapsibleContext(TRIGGER_NAME3, __scopeCollapsible);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          Primitive.button,
          {
            type: "button",
            "aria-controls": context.open ? context.contentId : void 0,
            "aria-expanded": context.open || false,
            "data-state": getState3(context.open),
            "data-disabled": context.disabled ? "" : void 0,
            disabled: context.disabled,
            ...triggerProps,
            ref: forwardedRef,
            onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
          }
        );
      }, "CollapsibleTrigger")
    );
    var CONTENT_NAME = "CollapsibleContent";
    var CollapsibleContent = /* @__PURE__ */ React19.forwardRef(
      // blank line to reduce diff noise
      /* @__PURE__ */ __name21(function CollapsibleContent2(props, forwardedRef) {
        const { forceMount, ...contentProps } = props;
        const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
      }, "CollapsibleContent")
    );
    var CollapsibleContentImpl = /* @__PURE__ */ React19.forwardRef(/* @__PURE__ */ __name21(function CollapsibleContentImpl2(props, forwardedRef) {
      const { __scopeCollapsible, present, children, ...contentProps } = props;
      const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
      const [isPresent, setIsPresent] = React19.useState(present);
      const ref = React19.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref);
      const heightRef = React19.useRef(void 0);
      const height = heightRef.current;
      const widthRef = React19.useRef(void 0);
      const width = widthRef.current;
      const isOpen = context.open || isPresent;
      const isMountAnimationPreventedRef = React19.useRef(isOpen);
      const originalStylesRef = React19.useRef(void 0);
      React19.useEffect(() => {
        const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
        return () => cancelAnimationFrame(rAF);
      }, []);
      useLayoutEffect2(() => {
        const node = ref.current;
        if (node) {
          originalStylesRef.current = originalStylesRef.current || {
            transitionDuration: node.style.transitionDuration,
            animationName: node.style.animationName
          };
          node.style.transitionDuration = "0s";
          node.style.animationName = "none";
          const rect = node.getBoundingClientRect();
          heightRef.current = rect.height;
          widthRef.current = rect.width;
          if (!isMountAnimationPreventedRef.current) {
            node.style.transitionDuration = originalStylesRef.current.transitionDuration;
            node.style.animationName = originalStylesRef.current.animationName;
          }
          setIsPresent(present);
        }
      }, [context.open, present]);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        Primitive.div,
        {
          "data-state": getState3(context.open),
          "data-disabled": context.disabled ? "" : void 0,
          id: context.contentId,
          hidden: !isOpen,
          ...contentProps,
          ref: composedRefs,
          style: {
            [`--radix-collapsible-content-height`]: height !== void 0 ? `${height}px` : void 0,
            [`--radix-collapsible-content-width`]: width !== void 0 ? `${width}px` : void 0,
            ...props.style
          },
          children: isOpen && children
        }
      );
    }, "CollapsibleContentImpl"));
    function getState3(open) {
      return open ? "open" : "closed";
    }
    __name21(getState3, "getState");

    // src/client/beui/components/motion/button/base.tsx
    var import_react33 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
    var import_jsx_runtime13 = require("react/jsx-runtime");
    var import_react13 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/LayoutGroupContext.mjs
    var import_react4 = require("react");
    var LayoutGroupContext = /* @__PURE__ */ (0, import_react4.createContext)({});

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/use-constant.mjs
    var import_react5 = require("react");
    function useConstant(init) {
      const ref = (0, import_react5.useRef)(null);
      if (ref.current === null) {
        ref.current = init();
      }
      return ref.current;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
    var import_react6 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/is-browser.mjs
    var isBrowser = typeof window !== "undefined";

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
    var useIsomorphicLayoutEffect = isBrowser ? import_react6.useLayoutEffect : import_react6.useEffect;

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
    var import_jsx_runtime12 = require("react/jsx-runtime");
    var React27 = __toESM(require("react"), 1);
    var import_react10 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/PresenceContext.mjs
    var import_react7 = require("react");
    var PresenceContext = /* @__PURE__ */ (0, import_react7.createContext)(null);

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
    var import_jsx_runtime11 = require("react/jsx-runtime");

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/array.mjs
    function addUniqueItem(arr, item) {
      if (arr.indexOf(item) === -1)
        arr.push(item);
    }
    function removeItem(arr, item) {
      const index = arr.indexOf(item);
      if (index > -1)
        arr.splice(index, 1);
    }

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/clamp.mjs
    var clamp = (min, max, v) => {
      if (v > max)
        return max;
      if (v < min)
        return min;
      return v;
    };

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/global-config.mjs
    var MotionGlobalConfig = {};

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/is-numerical-string.mjs
    var isNumericalString = (v) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(v);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/is-object.mjs
    var isObject = (value) => typeof value === "object" && value !== null;

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/is-zero-value-string.mjs
    var isZeroValueString = (v) => /^0[^.\s]+$/u.test(v);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/memo.mjs
    // @__NO_SIDE_EFFECTS__
    function memo(callback) {
      let result;
      return () => {
        if (result === void 0)
          result = callback();
        return result;
      };
    }

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/noop.mjs
    var noop = /* @__NO_SIDE_EFFECTS__ */ (any) => any;

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/pipe.mjs
    var pipe = (...transformers) => transformers.reduce((a, b) => (v) => b(a(v)));

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/progress.mjs
    var progress = /* @__NO_SIDE_EFFECTS__ */ (from, to, value) => {
      const range = to - from;
      return range ? (value - from) / range : 1;
    };

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/subscription-manager.mjs
    var SubscriptionManager = class {
      constructor() {
        this.subscriptions = [];
      }
      add(handler) {
        addUniqueItem(this.subscriptions, handler);
        return () => this.remove(handler);
      }
      remove(handler) {
        removeItem(this.subscriptions, handler);
      }
      notify(a, b, c) {
        const numSubscriptions = this.subscriptions.length;
        if (!numSubscriptions)
          return;
        if (numSubscriptions === 1) {
          this.subscriptions[0](a, b, c);
        } else {
          for (let i = 0; i < numSubscriptions; i++) {
            const handler = this.subscriptions[i];
            handler && handler(a, b, c);
          }
        }
      }
      getSize() {
        return this.subscriptions.length;
      }
      clear() {
        this.subscriptions.length = 0;
      }
    };

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/time-conversion.mjs
    var secondsToMilliseconds = /* @__NO_SIDE_EFFECTS__ */ (seconds) => seconds * 1e3;
    var millisecondsToSeconds = /* @__NO_SIDE_EFFECTS__ */ (milliseconds) => milliseconds / 1e3;

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/velocity-per-second.mjs
    var velocityPerSecond = /* @__NO_SIDE_EFFECTS__ */ (velocity, frameDuration) => frameDuration ? velocity * (1e3 / frameDuration) : 0;

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/wrap.mjs
    var wrap = (min, max, v) => {
      const rangeSize = max - min;
      return ((v - min) % rangeSize + rangeSize) % rangeSize + min;
    };

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
    var calcBezier = (t, a1, a2) => t * (3 * (1 - t) * ((1 - t) * a1 + t * a2) + t * t);
    // @__NO_SIDE_EFFECTS__
    function cubicBezier(mX1, mY1, mX2, mY2) {
      if (mX1 === mY1 && mX2 === mY2)
        return noop;
      return (x) => {
        let lowerBound = 0;
        let upperBound = 1;
        let t = x;
        for (let i = 0; ; i++) {
          if (!(t >= lowerBound && t <= upperBound)) {
            t = (lowerBound + upperBound) / 2;
          }
          const currentX = calcBezier(t, mX1, mX2) - x;
          if (currentX * currentX < 1e-28 || i === 40)
            break;
          currentX > 0 ? upperBound = t : lowerBound = t;
          t -= currentX * 1e-7 / (calcBezier(t + 1e-7, mX1, mX2) - x - currentX);
        }
        return calcBezier(t, mY1, mY2);
      };
    }

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
    var mirrorEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => p <= 0.5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
    var reverseEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => 1 - easing(1 - p);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/back.mjs
    var backOut = /* @__PURE__ */ cubicBezier(0.33, 1.53, 0.69, 0.99);
    var backIn = /* @__PURE__ */ reverseEasing(backOut);
    var backInOut = /* @__PURE__ */ mirrorEasing(backIn);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/anticipate.mjs
    var anticipate = (p) => p >= 1 ? 1 : (p *= 2) < 1 ? 0.5 * backIn(p) : 0.5 * (2 - Math.pow(2, -10 * (p - 1)));

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/circ.mjs
    var circIn = (p) => 1 - Math.sin(Math.acos(p));
    var circOut = /* @__PURE__ */ reverseEasing(circIn);
    var circInOut = /* @__PURE__ */ mirrorEasing(circIn);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/ease.mjs
    var easeIn = /* @__PURE__ */ cubicBezier(0.42, 0, 1, 1);
    var easeOut = /* @__PURE__ */ cubicBezier(0, 0, 0.58, 1);
    var easeInOut = /* @__PURE__ */ cubicBezier(0.42, 0, 0.58, 1);

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
    var isEasingArray = /* @__NO_SIDE_EFFECTS__ */ (ease2) => {
      return Array.isArray(ease2) && typeof ease2[0] !== "number";
    };

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/get-easing-for-segment.mjs
    // @__NO_SIDE_EFFECTS__
    function getEasingForSegment(easing, i) {
      return isEasingArray(easing) ? easing[wrap(0, easing.length, i)] : easing;
    }

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
    var isBezierDefinition = /* @__NO_SIDE_EFFECTS__ */ (easing) => Array.isArray(easing) && typeof easing[0] === "number";

    // node_modules/.pnpm/motion-utils@14.7.0/node_modules/motion-utils/dist/es/easing/utils/map.mjs
    var easingLookup = {
      linear: noop,
      easeIn,
      easeInOut,
      easeOut,
      circIn,
      circInOut,
      circOut,
      backIn,
      backInOut,
      backOut,
      anticipate
    };
    var isValidEasing = (easing) => {
      return typeof easing === "string";
    };
    var easingDefinitionToFunction = (definition) => {
      if (isBezierDefinition(definition)) {
        typeof process !== "undefined" && false;
        const [x1, y1, x2, y2] = definition;
        return cubicBezier(x1, y1, x2, y2);
      } else if (isValidEasing(definition)) {
        typeof process !== "undefined" && false;
        return easingLookup[definition];
      }
      return definition;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
    var frameData = {
      delta: 0,
      timestamp: 0,
      isProcessing: false
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
    var now;
    function clearTime() {
      now = void 0;
    }
    var time = {
      now: () => {
        if (now === void 0) {
          time.set(frameData.isProcessing || MotionGlobalConfig.useManualTiming ? frameData.timestamp : performance.now());
        }
        return now;
      },
      set: (newTime) => {
        now = newTime;
        queueMicrotask(clearTime);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
    var sanitize = (v) => Math.round(v * 1e5) / 1e5;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs
    var checkStringStartsWith = (token) => (key) => typeof key === "string" && key.startsWith(token);
    var isCSSVariableName = /* @__PURE__ */ checkStringStartsWith("--");
    var startsAsVariableToken = /* @__PURE__ */ checkStringStartsWith("var(--");
    var isCSSVariableToken = (value) => {
      const startsWithToken = startsAsVariableToken(value);
      if (!startsWithToken)
        return false;
      return singleCssVariableRegex.test(value.split("/*")[0].trim());
    };
    var singleCssVariableRegex = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    function containsCSSVariable(value) {
      if (typeof value !== "string")
        return false;
      return value.split("/*")[0].includes("var(--");
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
    var number = {
      test: (v) => typeof v === "number",
      parse: parseFloat,
      transform: (v) => v
    };
    var alpha = {
      ...number,
      transform: (v) => clamp(0, 1, v)
    };
    var scale = {
      ...number,
      default: 1
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
    var floatRegex = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
    function isNullish(v) {
      return v == null;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
    var singleColorRegex = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/utils.mjs
    var isColorString = (type, testProp) => (v) => {
      return Boolean(typeof v === "string" && singleColorRegex.test(v) && v.startsWith(type) || testProp && !isNullish(v) && Object.prototype.hasOwnProperty.call(v, testProp));
    };
    var splitColor = (aName, bName, cName) => (v) => {
      if (typeof v !== "string")
        return v;
      const [a, b, c, alpha2] = v.match(floatRegex);
      return {
        [aName]: parseFloat(a),
        [bName]: parseFloat(b),
        [cName]: parseFloat(c),
        alpha: alpha2 !== void 0 ? parseFloat(alpha2) : 1
      };
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/rgba.mjs
    var clampRgbUnit = (v) => clamp(0, 255, v);
    var rgbUnit = {
      ...number,
      transform: (v) => Math.round(clampRgbUnit(v))
    };
    var rgba = {
      test: /* @__PURE__ */ isColorString("rgb", "red"),
      parse: /* @__PURE__ */ splitColor("red", "green", "blue"),
      transform: ({ red, green, blue, alpha: alpha$1 = 1 }) => "rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + sanitize(alpha.transform(alpha$1)) + ")"
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/hex.mjs
    var channel = (v, i, size) => {
      const c = v.substring(1 + i * size, 1 + (i + 1) * size);
      return size > 1 ? c : c + c;
    };
    function parseHex(v) {
      const size = v.length > 5 ? 2 : 1;
      const alpha2 = channel(v, 3, size);
      return {
        red: parseInt(channel(v, 0, size), 16),
        green: parseInt(channel(v, 1, size), 16),
        blue: parseInt(channel(v, 2, size), 16),
        alpha: alpha2 ? parseInt(alpha2, 16) / 255 : 1
      };
    }
    var hex = {
      test: /* @__PURE__ */ isColorString("#"),
      parse: parseHex,
      transform: rgba.transform
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
    var createUnitType = /* @__NO_SIDE_EFFECTS__ */ (unit) => ({
      test: (v) => typeof v === "string" && v.endsWith(unit) && v.split(" ").length === 1,
      parse: parseFloat,
      transform: (v) => `${v}${unit}`
    });
    var degrees = /* @__PURE__ */ createUnitType("deg");
    var percent = /* @__PURE__ */ createUnitType("%");
    var px = /* @__PURE__ */ createUnitType("px");
    var vh = /* @__PURE__ */ createUnitType("vh");
    var vw = /* @__PURE__ */ createUnitType("vw");
    var progressPercentage = /* @__PURE__ */ (() => ({
      ...percent,
      parse: (v) => percent.parse(v) / 100,
      transform: (v) => percent.transform(v * 100)
    }))();

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
    var hsla = {
      test: /* @__PURE__ */ isColorString("hsl", "hue"),
      parse: /* @__PURE__ */ splitColor("hue", "saturation", "lightness"),
      transform: ({ hue, saturation, lightness, alpha: alpha$1 = 1 }) => {
        return "hsla(" + Math.round(hue) + ", " + percent.transform(sanitize(saturation)) + ", " + percent.transform(sanitize(lightness)) + ", " + sanitize(alpha.transform(alpha$1)) + ")";
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/index.mjs
    var color = {
      test: (v) => rgba.test(v) || hex.test(v) || hsla.test(v),
      parse: (v) => {
        if (rgba.test(v)) {
          return rgba.parse(v);
        } else if (hsla.test(v)) {
          return hsla.parse(v);
        } else {
          return hex.parse(v);
        }
      },
      transform: (v) => {
        return typeof v === "string" ? v : v.hasOwnProperty("red") ? rgba.transform(v) : hsla.transform(v);
      },
      getAnimatableNone: (v) => {
        const parsed = color.parse(v);
        parsed.alpha = 0;
        return color.transform(parsed);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/color-regex.mjs
    var colorRegex = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/complex/index.mjs
    var hasFloat = /* @__PURE__ */ new RegExp(floatRegex.source);
    var hasColor = /* @__PURE__ */ new RegExp(colorRegex.source, "i");
    function test(v) {
      return isNaN(v) && typeof v === "string" && (hasFloat.test(v) || hasColor.test(v));
    }
    var NUMBER_TOKEN = "number";
    var COLOR_TOKEN = "color";
    var VAR_TOKEN = "var";
    var VAR_FUNCTION_TOKEN = "var(";
    var SPLIT_TOKEN = "${}";
    var complexRegex = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
    function hasComplexValues(value) {
      const asString = value.toString();
      return hasFloat.test(asString) || hasColor.test(asString);
    }
    function analyseComplexValue(value) {
      const originalValue = value.toString();
      const values = [];
      const indexes = {
        color: [],
        number: [],
        var: []
      };
      const types = [];
      let i = 0;
      const tokenised = originalValue.replace(complexRegex, (parsedValue) => {
        if (color.test(parsedValue)) {
          indexes.color.push(i);
          types.push(COLOR_TOKEN);
          values.push(color.parse(parsedValue));
        } else if (parsedValue.startsWith(VAR_FUNCTION_TOKEN)) {
          indexes.var.push(i);
          types.push(VAR_TOKEN);
          values.push(parsedValue);
        } else {
          indexes.number.push(i);
          types.push(NUMBER_TOKEN);
          values.push(parseFloat(parsedValue));
        }
        ++i;
        return SPLIT_TOKEN;
      });
      const split = tokenised.split(SPLIT_TOKEN);
      return { values, split, indexes, types };
    }
    function parseComplexValue(v) {
      return analyseComplexValue(v).values;
    }
    function buildTransformer({ split, types }) {
      const numSections = split.length;
      return (v) => {
        let output = "";
        for (let i = 0; i < numSections; i++) {
          output += split[i];
          if (v[i] !== void 0) {
            const type = types[i];
            if (type === NUMBER_TOKEN) {
              output += sanitize(v[i]);
            } else if (type === COLOR_TOKEN) {
              output += color.transform(v[i]);
            } else {
              output += v[i];
            }
          }
        }
        return output;
      };
    }
    function createTransformer(source) {
      return buildTransformer(analyseComplexValue(source));
    }
    var convertNumbersToZero = (v) => typeof v === "number" ? 0 : color.test(v) ? color.getAnimatableNone(v) : v;
    var convertToZero = (value, splitBefore) => {
      if (typeof value === "number") {
        return splitBefore?.trim().endsWith("/") ? value : 0;
      }
      return convertNumbersToZero(value);
    };
    function getAnimatableNone(v) {
      const info = analyseComplexValue(v);
      const transformer = buildTransformer(info);
      return transformer(info.values.map((value, i) => convertToZero(value, info.split[i])));
    }
    var complex = {
      test,
      parse: parseComplexValue,
      createTransformer,
      getAnimatableNone
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
    function hueToRgb(p, q, t) {
      if (t < 0)
        t += 1;
      if (t > 1)
        t -= 1;
      if (t < 1 / 6)
        return p + (q - p) * 6 * t;
      if (t < 1 / 2)
        return q;
      if (t < 2 / 3)
        return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    function hslaToRgba({ hue, saturation, lightness, alpha: alpha2 }) {
      hue /= 360;
      saturation /= 100;
      lightness /= 100;
      let red = 0;
      let green = 0;
      let blue = 0;
      if (!saturation) {
        red = green = blue = lightness;
      } else {
        const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
        const p = 2 * lightness - q;
        red = hueToRgb(p, q, hue + 1 / 3);
        green = hueToRgb(p, q, hue);
        blue = hueToRgb(p, q, hue - 1 / 3);
      }
      return {
        red: Math.round(red * 255),
        green: Math.round(green * 255),
        blue: Math.round(blue * 255),
        alpha: alpha2
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
    function mixImmediate(a, b) {
      return (p) => p > 0 ? b : a;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/number.mjs
    var mixNumber = (from, to, progress2) => {
      return from + (to - from) * progress2;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/color.mjs
    var mixLinearColor = (from, to, v) => {
      const fromExpo = from * from;
      const expo = v * (to * to - fromExpo) + fromExpo;
      return expo < 0 ? 0 : Math.sqrt(expo);
    };
    var colorTypes = [hex, rgba, hsla];
    var getColorType = (v) => colorTypes.find((type) => type.test(v));
    function asRGBA(color2) {
      const type = getColorType(color2);
      if (!type) {
        return false;
      }
      let model = type.parse(color2);
      if (type === hsla) {
        model = hslaToRgba(model);
      }
      return model;
    }
    var mixColor = (from, to) => {
      const fromRGBA = asRGBA(from);
      const toRGBA = asRGBA(to);
      if (!fromRGBA || !toRGBA) {
        return mixImmediate(from, to);
      }
      const blended = { ...fromRGBA };
      return (v) => {
        blended.red = mixLinearColor(fromRGBA.red, toRGBA.red, v);
        blended.green = mixLinearColor(fromRGBA.green, toRGBA.green, v);
        blended.blue = mixLinearColor(fromRGBA.blue, toRGBA.blue, v);
        blended.alpha = mixNumber(fromRGBA.alpha, toRGBA.alpha, v);
        return rgba.transform(blended);
      };
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
    var invisibleValues = /* @__PURE__ */ new Set(["none", "hidden"]);
    function mixVisibility(origin, target) {
      if (invisibleValues.has(origin)) {
        return (p) => p <= 0 ? origin : target;
      } else {
        return (p) => p >= 1 ? target : origin;
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/complex.mjs
    function mixNumber2(a, b) {
      return (p) => mixNumber(a, b, p);
    }
    function getMixer(a) {
      if (typeof a === "number") {
        return mixNumber2;
      } else if (typeof a === "string") {
        return isCSSVariableToken(a) ? mixImmediate : color.test(a) ? mixColor : mixComplex;
      } else if (Array.isArray(a)) {
        return mixArray;
      } else if (typeof a === "object") {
        return color.test(a) ? mixColor : mixObject;
      }
      return mixImmediate;
    }
    function mixArray(a, b) {
      const output = [...a];
      const numValues = output.length;
      const blendValue = a.map((v, i) => getMixer(v)(v, b[i]));
      return (p) => {
        for (let i = 0; i < numValues; i++) {
          output[i] = blendValue[i](p);
        }
        return output;
      };
    }
    function mixObject(a, b) {
      const output = { ...a, ...b };
      const blendValue = {};
      for (const key in output) {
        if (a[key] !== void 0 && b[key] !== void 0) {
          blendValue[key] = getMixer(a[key])(a[key], b[key]);
        }
      }
      return (v) => {
        for (const key in blendValue) {
          output[key] = blendValue[key](v);
        }
        return output;
      };
    }
    function matchOrder(origin, target) {
      const orderedOrigin = [];
      const pointers = { color: 0, var: 0, number: 0 };
      for (let i = 0; i < target.values.length; i++) {
        const type = target.types[i];
        const originIndex = origin.indexes[type][pointers[type]];
        const originValue = origin.values[originIndex] ?? 0;
        orderedOrigin[i] = originValue;
        pointers[type]++;
      }
      return orderedOrigin;
    }
    var mixComplex = (origin, target) => {
      const originStats = analyseComplexValue(origin);
      const targetStats = analyseComplexValue(target);
      const canInterpolate = originStats.indexes.var.length === targetStats.indexes.var.length && originStats.indexes.color.length === targetStats.indexes.color.length && originStats.indexes.number.length >= targetStats.indexes.number.length;
      if (canInterpolate) {
        if (invisibleValues.has(origin) && !targetStats.values.length || invisibleValues.has(target) && !originStats.values.length) {
          return mixVisibility(origin, target);
        }
        return pipe(mixArray(matchOrder(originStats, targetStats), targetStats.values), buildTransformer(targetStats));
      } else {
        return mixImmediate(origin, target);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/mix/index.mjs
    var unitValue = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
    function mixUnit(from, to) {
      const a = unitValue.exec(from);
      if (!a)
        return;
      const b = unitValue.exec(to);
      if (!b || a[2] !== b[2])
        return;
      const unit = a[2];
      const origin = parseFloat(a[1]);
      const target = parseFloat(b[1]);
      return (p) => sanitize(mixNumber(origin, target, p)) + unit;
    }
    function mix(from, to, p) {
      if (typeof from === "number" && typeof to === "number" && typeof p === "number") {
        return mixNumber(from, to, p);
      }
      if (typeof from === "string" && typeof to === "string") {
        const mixer2 = mixUnit(from, to);
        if (mixer2)
          return mixer2;
      }
      const mixer = getMixer(from);
      return mixer(from, to);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/order.mjs
    var stepsOrder = [
      "setup",
      // Compute
      "read",
      // Read
      "resolveKeyframes",
      // Write/Read/Write/Read
      "preUpdate",
      // Compute
      "update",
      // Compute
      "preRender",
      // Compute
      "render",
      // Write
      "postRender"
      // Compute
    ];

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/render-step.mjs
    function createRenderStep(runNextFrame) {
      let thisFrame = /* @__PURE__ */ new Set();
      let nextFrame = /* @__PURE__ */ new Set();
      let isProcessing = false;
      let flushNextFrame = false;
      let running;
      const toKeepAlive = /* @__PURE__ */ new Set();
      let latestFrameData = {
        delta: 0,
        timestamp: 0,
        isProcessing: false
      };
      function triggerCallback(callback) {
        if (toKeepAlive.has(callback)) {
          nextFrame.add(callback);
          runNextFrame();
        }
        (running = callback)(latestFrameData);
      }
      const step = {
        /**
         * Schedule a process to run on the next frame.
         */
        schedule: (callback, keepAlive = false, immediate = false) => {
          const addToCurrentFrame = immediate && isProcessing;
          const queue = addToCurrentFrame ? thisFrame : nextFrame;
          if (keepAlive)
            toKeepAlive.add(callback);
          addToCurrentFrame && callback !== running && queue.delete(callback);
          queue.add(callback);
          return callback;
        },
        /**
         * Cancel the provided callback from running on the next frame.
         */
        cancel: (callback) => {
          nextFrame.delete(callback);
          toKeepAlive.delete(callback);
        },
        /**
         * Execute all schedule callbacks.
         */
        process: (frameData2) => {
          latestFrameData = frameData2;
          if (isProcessing) {
            flushNextFrame = true;
            return;
          }
          isProcessing = true;
          const prevFrame = thisFrame;
          thisFrame = nextFrame;
          nextFrame = prevFrame;
          thisFrame.forEach(triggerCallback);
          thisFrame.clear();
          running = void 0;
          isProcessing = false;
          if (flushNextFrame) {
            flushNextFrame = false;
            step.process(frameData2);
          }
        }
      };
      return step;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/batcher.mjs
    var maxElapsed = 40;
    function createRenderBatcher(scheduleNextBatch, allowKeepAlive, state = {
      delta: 0,
      timestamp: 0,
      isProcessing: false
    }) {
      let runNextFrame = false;
      let useDefaultElapsed = true;
      const flagRunNextFrame = () => runNextFrame = true;
      const steps = stepsOrder.reduce((acc, key) => {
        acc[key] = createRenderStep(flagRunNextFrame);
        return acc;
      }, {});
      const { setup, read: read2, resolveKeyframes, preUpdate, update, preRender, render, postRender } = steps;
      const processBatch = () => {
        const useManualTiming = MotionGlobalConfig.useManualTiming;
        const timestamp = useManualTiming ? state.timestamp : performance.now();
        runNextFrame = false;
        if (!useManualTiming) {
          state.delta = useDefaultElapsed ? 1e3 / 60 : Math.max(Math.min(timestamp - state.timestamp, maxElapsed), 1);
        }
        state.timestamp = timestamp;
        state.isProcessing = true;
        setup.process(state);
        read2.process(state);
        resolveKeyframes.process(state);
        preUpdate.process(state);
        update.process(state);
        preRender.process(state);
        render.process(state);
        postRender.process(state);
        state.isProcessing = false;
        if (runNextFrame && allowKeepAlive) {
          useDefaultElapsed = false;
          scheduleNextBatch(processBatch);
        }
      };
      const wake = () => {
        runNextFrame = true;
        useDefaultElapsed = true;
        if (!state.isProcessing) {
          scheduleNextBatch(processBatch);
        }
      };
      const schedule = stepsOrder.reduce((acc, key) => {
        const step = steps[key];
        acc[key] = (process2, keepAlive = false, immediate = false) => {
          if (!runNextFrame)
            wake();
          return step.schedule(process2, keepAlive, immediate);
        };
        return acc;
      }, {});
      const cancel = (process2) => {
        for (let i = 0; i < stepsOrder.length; i++) {
          steps[stepsOrder[i]].cancel(process2);
        }
      };
      return { schedule, cancel, state, steps };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/frame.mjs
    var { schedule: frame, cancel: cancelFrame, steps: frameSteps } = /* @__PURE__ */ createRenderBatcher(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : noop, true, frameData);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
    var frameloopDriver = (update) => {
      const passTimestamp = ({ timestamp }) => update(timestamp);
      return {
        start: (keepAlive = true) => frame.update(passTimestamp, keepAlive),
        stop: () => cancelFrame(passTimestamp),
        /**
         * If we're processing this frame we can use the
         * framelocked timestamp to keep things in sync.
         */
        now: () => frameData.isProcessing ? frameData.timestamp : time.now()
      };
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
    var generateLinearEasing = (easing, duration, resolution = 10) => {
      let points = "";
      const numPoints = Math.max(Math.round(duration / resolution), 2);
      for (let i = 0; i < numPoints; i++) {
        points += Math.round(easing(i / (numPoints - 1)) * 1e4) / 1e4 + ", ";
      }
      return `linear(${points.substring(0, points.length - 2)})`;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
    var maxGeneratorDuration = 2e4;
    function calcGeneratorDuration(generator, timeStep = 50, maxDuration2 = maxGeneratorDuration, keyframes2) {
      let duration = 0;
      let state = generator.next(duration);
      keyframes2?.push(state.value);
      while (!state.done && duration < maxDuration2) {
        duration += timeStep;
        state = generator.next(duration);
        keyframes2?.push(state.value);
      }
      return duration >= maxDuration2 ? Infinity : duration;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
    function createGeneratorEasing(options, scale2 = 100, createGenerator) {
      const { keyframes: k, velocity: v } = options;
      const delta = k && k[k.length - 1] - k[0];
      const generator = createGenerator({
        ...options,
        velocity: v && delta ? v * scale2 / delta : v,
        keyframes: [0, scale2]
      });
      const duration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
      return {
        type: "keyframes",
        ease: (progress2) => {
          return generator.next(duration * progress2).value / scale2;
        },
        duration: millisecondsToSeconds(duration)
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/spring.mjs
    var defaultStiffness = 100;
    var defaultDamping = 10;
    var defaultMass = 1;
    var defaultDuration = 800;
    var defaultBounce = 0.3;
    var defaultVisualDuration = 0.3;
    var restSpeedGranular = 0.01;
    var restSpeedDefault = 2;
    var restDeltaGranular = 5e-3;
    var restDeltaDefault = 0.5;
    var minDuration = 0.01;
    var maxDuration = 10;
    var minDamping = 0.05;
    var bounceToDampingRatio = (bounce) => bounce < 0 ? 1 / Math.max(1 + bounce, minDamping) : Math.max(1 - bounce, minDamping);
    function overdampedFreqScale(dampingRatio, criticalFreqTime) {
      if (!(dampingRatio > 1))
        return 1;
      const root = Math.sqrt(dampingRatio * dampingRatio - 1);
      const slow = dampingRatio - root;
      const fast = dampingRatio + root;
      const target = 2 * root * Math.exp(-criticalFreqTime) * (1 + criticalFreqTime);
      return approximateRoot((freqTime) => fast * Math.exp(-slow * freqTime) - slow * Math.exp(-fast * freqTime) - target, (freqTime) => Math.exp(-fast * freqTime) - Math.exp(-slow * freqTime), criticalFreqTime) / criticalFreqTime;
    }
    function calcAngularFreq(undampedFreq, dampingRatio) {
      return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
    }
    var rootIterations = 12;
    function approximateRoot(envelope, derivative, initialGuess) {
      let result = initialGuess;
      for (let i = 1; i < rootIterations; i++) {
        result = result - envelope(result) / derivative(result);
      }
      return result;
    }
    var safeMin = 1e-3;
    function findSpring({ duration = defaultDuration, bounce = defaultBounce }) {
      let envelope;
      let derivative;
      const dampingRatio = bounceToDampingRatio(bounce);
      duration = clamp(minDuration, maxDuration, millisecondsToSeconds(duration));
      if (dampingRatio < 1) {
        envelope = (undampedFreq2) => {
          const exponentialDecay = undampedFreq2 * dampingRatio;
          const delta = exponentialDecay * duration;
          const b = calcAngularFreq(undampedFreq2, dampingRatio);
          const c = Math.exp(-delta);
          return safeMin - exponentialDecay / b * c;
        };
        derivative = (undampedFreq2) => {
          const exponentialDecay = undampedFreq2 * dampingRatio;
          const delta = exponentialDecay * duration;
          const e = dampingRatio * dampingRatio * undampedFreq2 * undampedFreq2 * duration;
          const f = Math.exp(-delta);
          const g = calcAngularFreq(undampedFreq2 * undampedFreq2, dampingRatio);
          const factor = -envelope(undampedFreq2) + safeMin > 0 ? -1 : 1;
          return factor * -e * f / g;
        };
      } else {
        envelope = (undampedFreq2) => {
          const a = Math.exp(-undampedFreq2 * duration);
          const b = undampedFreq2 * duration + 1;
          return -safeMin + a * b;
        };
        derivative = (undampedFreq2) => {
          const a = Math.exp(-undampedFreq2 * duration);
          const b = -undampedFreq2 * (duration * duration);
          return a * b;
        };
      }
      const initialGuess = 5 / duration;
      const criticalFreq = approximateRoot(envelope, derivative, initialGuess);
      const undampedFreq = criticalFreq * overdampedFreqScale(dampingRatio, criticalFreq * duration);
      const stiffness = undampedFreq * undampedFreq;
      return {
        stiffness,
        damping: dampingRatio * 2 * Math.sqrt(stiffness),
        duration: secondsToMilliseconds(duration)
      };
    }
    var isValidPhysics = (value, canBeZero) => (canBeZero ? value >= 0 : value > 0) && value < Infinity;
    function resolvePhysics(value, canBeZero) {
      if (isValidPhysics(value, canBeZero))
        return value;
      if (false) {
        warning2(value === void 0 || value === "auto", "Spring stiffness and mass must be positive, damping 0 or greater", "spring-invalid-physics");
      }
      return void 0;
    }
    function getSpringOptions(options) {
      const validStiffness = resolvePhysics(options.stiffness);
      const validDamping = resolvePhysics(options.damping, true);
      const validMass = resolvePhysics(options.mass);
      const springOptions = {
        ...options,
        stiffness: validStiffness ?? defaultStiffness,
        damping: validDamping ?? defaultDamping,
        mass: validMass ?? defaultMass,
        isResolvedFromDuration: false,
        // stiffness/damping/mass overrides duration/bounce
        isTimeDefined: (validStiffness ?? validDamping ?? validMass) === void 0 && (options.duration !== void 0 || options.bounce !== void 0)
      };
      if (springOptions.isTimeDefined) {
        if (options.visualDuration) {
          const dampingRatio = bounceToDampingRatio(options.bounce || 0);
          const root = 2 * Math.PI / (options.visualDuration * 1.2) * overdampedFreqScale(dampingRatio, 2 * Math.PI / 1.2);
          springOptions.stiffness = root * root;
          springOptions.damping = 2 * dampingRatio * Math.sqrt(springOptions.stiffness);
        } else {
          Object.assign(springOptions, findSpring(springOptions));
          springOptions.isResolvedFromDuration = true;
        }
        if (!isValidPhysics(springOptions.stiffness) || !isValidPhysics(springOptions.damping, true)) {
          springOptions.stiffness = defaultStiffness;
          springOptions.damping = defaultDamping;
        }
      }
      return springOptions;
    }
    function springGenerator(optionsOrVisualDuration = defaultVisualDuration, bounce = defaultBounce) {
      const options = typeof optionsOrVisualDuration !== "object" ? {
        visualDuration: optionsOrVisualDuration,
        keyframes: [0, 1],
        bounce
      } : optionsOrVisualDuration;
      const origin = options.keyframes[0];
      const target = options.keyframes[options.keyframes.length - 1];
      const state = { done: false, value: origin };
      const { stiffness, damping, mass, duration, isResolvedFromDuration, isTimeDefined } = getSpringOptions({ ...options });
      const inheritVelocity = (velocity) => isResolvedFromDuration ? 0 : -millisecondsToSeconds(velocity);
      const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
      const undampedAngularFreq = millisecondsToSeconds(Math.sqrt(stiffness / mass));
      const decay = dampingRatio * undampedAngularFreq;
      const s = {
        target,
        delta: target - origin,
        velocity: inheritVelocity(options.velocity) || 0,
        restSpeed: 0,
        restDelta: 0
      };
      const setRestThresholds = () => {
        const isGranularScale = Math.abs(s.delta) < 5;
        s.restSpeed = options.restSpeed || (isGranularScale ? restSpeedGranular : restSpeedDefault);
        s.restDelta = options.restDelta || (isGranularScale ? restDeltaGranular : restDeltaDefault);
      };
      setRestThresholds();
      let resolveSpring;
      let resolveVelocity;
      let update;
      if (dampingRatio < 1) {
        const angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
        const c = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
        update = () => {
          c.A = (s.velocity + decay * s.delta) / angularFreq;
          c.sinC = decay * c.A + s.delta * angularFreq;
          c.cosC = decay * s.delta - c.A * angularFreq;
        };
        const sample = (t) => {
          if (t !== c.t) {
            c.t = t;
            c.env = Math.exp(-decay * t);
            c.sin = Math.sin(angularFreq * t);
            c.cos = Math.cos(angularFreq * t);
          }
        };
        resolveSpring = (t) => {
          sample(t);
          return s.target - c.env * (c.A * c.sin + s.delta * c.cos);
        };
        resolveVelocity = (t) => {
          sample(t);
          return c.env * (c.sinC * c.sin + c.cosC * c.cos);
        };
      } else if (dampingRatio === 1) {
        resolveSpring = (t) => s.target - Math.exp(-undampedAngularFreq * t) * (s.delta + (s.velocity + undampedAngularFreq * s.delta) * t);
        const c = { C: 0 };
        update = () => {
          c.C = s.velocity + undampedAngularFreq * s.delta;
        };
        resolveVelocity = (t) => Math.exp(-undampedAngularFreq * t) * (undampedAngularFreq * c.C * t - s.velocity);
      } else {
        const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
        const slow = decay - dampedAngularFreq;
        const fast = decay + dampedAngularFreq;
        const limit = dampedAngularFreq < 1 || isTimeDefined ? Infinity : 300 / dampedAngularFreq;
        const decayAt = (rate, t) => Math.exp(t > limit ? (decay - rate) * limit - decay * t : -rate * t);
        const c = { S: 0, F: 0 };
        update = () => {
          const P = (s.velocity + decay * s.delta) / dampedAngularFreq;
          c.S = (s.delta + P) / 2;
          c.F = (s.delta - P) / 2;
        };
        resolveSpring = (t) => s.target - c.S * decayAt(slow, t) - c.F * decayAt(fast, t);
        resolveVelocity = (t) => slow * c.S * decayAt(slow, t) + fast * c.F * decayAt(fast, t);
      }
      update();
      const calculatedDuration = isResolvedFromDuration ? duration || null : null;
      const generator = {
        calculatedDuration,
        /**
         * Aim the spring at a new target from its current position and
         * velocity, reusing the resolved physics and closures.
         */
        retarget: (keyframes2, newVelocity) => {
          s.target = keyframes2[keyframes2.length - 1];
          s.delta = s.target - keyframes2[0];
          s.velocity = inheritVelocity(newVelocity);
          if (!(options.restSpeed && options.restDelta))
            setRestThresholds();
          generator.calculatedDuration = calculatedDuration;
          state.done = false;
          update();
        },
        velocity: (t) => secondsToMilliseconds(resolveVelocity(t)),
        next: (t) => {
          const current = resolveSpring(t);
          if (!isResolvedFromDuration) {
            const currentVelocity = secondsToMilliseconds(resolveVelocity(t));
            state.done = Math.abs(currentVelocity) <= s.restSpeed && Math.abs(s.target - current) <= s.restDelta;
          } else {
            state.done = t >= duration;
          }
          state.value = state.done ? s.target : current;
          return state;
        },
        toString: () => {
          const easingDuration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
          const easing = generateLinearEasing((progress2) => generator.next(easingDuration * progress2).value, easingDuration, 30);
          return easingDuration + "ms " + easing;
        }
      };
      return generator;
    }
    var spring = /* @__PURE__ */ Object.assign(springGenerator, {
      applyToOptions: (options) => {
        const generatorOptions = createGeneratorEasing(options, 100, springGenerator);
        options.ease = generatorOptions.ease;
        options.duration = secondsToMilliseconds(generatorOptions.duration);
        options.type = "keyframes";
        return options;
      }
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
    function inertia({ keyframes: keyframes2, velocity = 0, power = 0.8, timeConstant = 325, bounceDamping = 10, bounceStiffness = 500, modifyTarget, min, max, restDelta = 0.5, restSpeed }) {
      const origin = keyframes2[0];
      const state = {
        done: false,
        value: origin
      };
      const isOutOfBounds = (v) => v < min || v > max;
      const nearestBoundary = (v) => {
        if (min === void 0)
          return max;
        if (max === void 0)
          return min;
        return Math.abs(min - v) < Math.abs(max - v) ? min : max;
      };
      let amplitude = power * velocity;
      const ideal = origin + amplitude;
      const target = modifyTarget ? modifyTarget(ideal) : ideal;
      if (target !== ideal)
        amplitude = target - origin;
      const calcDelta = (t) => -amplitude * Math.exp(-t / timeConstant);
      const applyFriction = (t) => {
        const delta = calcDelta(t);
        state.done = Math.abs(delta) <= restDelta;
        state.value = state.done ? target : t ? target + delta : origin;
      };
      let timeReachedBoundary;
      let spring$1;
      const checkCatchBoundary = (t) => {
        if (!isOutOfBounds(state.value))
          return;
        timeReachedBoundary = t;
        spring$1 = spring({
          keyframes: [state.value, nearestBoundary(state.value)],
          /**
           * The friction curve is target + calcDelta(t), so its exact
           * derivative is -calcDelta(t) / timeConstant in units/ms,
           * converted here to the units/second expected by spring.
           */
          velocity: -calcDelta(t) / timeConstant * 1e3,
          damping: bounceDamping,
          stiffness: bounceStiffness,
          restDelta,
          restSpeed
        });
      };
      checkCatchBoundary(0);
      return {
        calculatedDuration: null,
        next: (t) => {
          let hasUpdatedFrame = false;
          if (!spring$1 && timeReachedBoundary === void 0) {
            hasUpdatedFrame = true;
            applyFriction(t);
            checkCatchBoundary(t);
          }
          if (timeReachedBoundary !== void 0 && t >= timeReachedBoundary) {
            return spring$1.next(t - timeReachedBoundary);
          } else {
            !hasUpdatedFrame && applyFriction(t);
            return state;
          }
        }
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/interpolate.mjs
    function createMixers(output, ease2, customMixer) {
      const mixers = [];
      const mixerFactory = MotionGlobalConfig.mix || mix;
      const numMixers = output.length - 1;
      for (let i = 0; i < numMixers; i++) {
        let mixer = customMixer?.(output[i], output[i + 1]) || mixerFactory(output[i], output[i + 1]);
        if (ease2) {
          const easingFunction = Array.isArray(ease2) ? ease2[i] || noop : ease2;
          mixer = pipe(easingFunction, mixer);
        }
        mixers.push(mixer);
      }
      return mixers;
    }
    function interpolate(input, output, { clamp: isClamp = true, ease: ease2, mixer } = {}) {
      const inputLength = input.length;
      if (inputLength === 1)
        return () => output[0];
      if (inputLength === 2 && output[0] === output[1])
        return () => output[1];
      const isZeroDeltaRange = input[0] === input[1];
      if (input[0] > input[inputLength - 1]) {
        input = [...input].reverse();
        output = [...output].reverse();
      }
      const mixers = createMixers(output, ease2, mixer);
      const numMixers = mixers.length;
      const interpolator = (v) => {
        if (isZeroDeltaRange && v < input[0])
          return output[0];
        let i = 0;
        if (numMixers > 1) {
          for (; i < input.length - 2; i++) {
            if (v < input[i + 1])
              break;
          }
        }
        const progressInRange = progress(input[i], input[i + 1], v);
        return mixers[i](progressInRange);
      };
      return isClamp ? (v) => interpolator(clamp(input[0], input[inputLength - 1], v)) : interpolator;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
    function fillOffset(offset, remaining) {
      const min = offset[offset.length - 1];
      for (let i = 1; i <= remaining; i++) {
        const offsetProgress = progress(0, remaining, i);
        offset.push(mixNumber(min, 1, offsetProgress));
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
    function defaultOffset(arr) {
      const offset = [0];
      fillOffset(offset, arr.length - 1);
      return offset;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
    function convertOffsetToTimes(offset, duration) {
      return offset.map((o) => o * duration);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
    function defaultEasing(values, easing) {
      return values.map(() => easing || easeInOut).splice(0, values.length - 1);
    }
    function keyframes({ duration = 300, keyframes: keyframeValues, times, ease: ease2 = "easeInOut", mixer: transitionMixer }) {
      const customMixer = typeof keyframeValues[0] === "number" ? void 0 : transitionMixer;
      const easingFunctions = isEasingArray(ease2) ? ease2.map(easingDefinitionToFunction) : easingDefinitionToFunction(ease2) || easeInOut;
      const state = {
        done: false,
        value: keyframeValues[0]
      };
      let span = -1;
      if (!customMixer) {
        for (let i = 1; i < keyframeValues.length; i++) {
          if (keyframeValues[i] !== keyframeValues[i - 1]) {
            if (span >= 0) {
              span = -2;
              break;
            }
            span = i - 1;
          }
        }
      }
      if (span >= 0) {
        const offsets = times && times.length === keyframeValues.length ? times : defaultOffset(keyframeValues);
        const from = offsets[span] * duration;
        const to = offsets[span + 1] * duration;
        const origin = keyframeValues[span];
        const target = keyframeValues[span + 1];
        const ease3 = Array.isArray(easingFunctions) ? easingFunctions[span] : easingFunctions;
        const mixer = (MotionGlobalConfig.mix || mix)(origin, target);
        const last = keyframeValues.length - 2;
        return {
          calculatedDuration: duration,
          next: (t) => {
            state.value = span && t < from ? mixer(0) : span < last && (t >= to || !duration) ? typeof target === "number" ? target : mixer(1) : mixer(ease3(t >= to || !duration ? 1 : t <= from ? 0 : (t - from) / (to - from)));
            state.done = t >= duration;
            return state;
          }
        };
      }
      const absoluteTimes = convertOffsetToTimes(
        // Only use the provided offsets if they're the correct length
        // TODO Maybe we should warn here if there's a length mismatch
        times && times.length === keyframeValues.length ? times : defaultOffset(keyframeValues),
        duration
      );
      const mapTimeToKeyframe = interpolate(absoluteTimes, keyframeValues, {
        ease: Array.isArray(easingFunctions) ? easingFunctions : defaultEasing(keyframeValues, easingFunctions),
        mixer: customMixer
      });
      return {
        calculatedDuration: duration,
        next: (t) => {
          state.value = mapTimeToKeyframe(t);
          state.done = t >= duration;
          return state;
        }
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
    var velocitySampleDuration = 5;
    function getGeneratorVelocity(resolveValue, t, current) {
      const prevT = Math.max(t - velocitySampleDuration, 0);
      return velocityPerSecond(current - resolveValue(prevT), t - prevT);
    }
    function calcGeneratorVelocity(generator, t, initialVelocity = 0) {
      if (t <= 0)
        return initialVelocity;
      return generator.velocity ? generator.velocity(t) : getGeneratorVelocity((s) => generator.next(s).value, t, generator.next(t).value);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
    function getFinalKeyframe(keyframes2, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
      let first;
      let last;
      let numResolved = 0;
      for (let i = 0; i < keyframes2.length; i++) {
        const keyframe = keyframes2[i];
        if (keyframe !== null) {
          if (!numResolved++)
            first = keyframe;
          last = keyframe;
        }
      }
      const useFirstKeyframe = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1;
      const index = useFirstKeyframe ? 0 : numResolved - 1;
      return !index || finalKeyframe === void 0 ? index ? last : first : finalKeyframe;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
    var transitionTypeMap = {
      decay: inertia,
      inertia,
      tween: keyframes,
      keyframes,
      spring
    };
    function replaceTransitionType(transition2) {
      if (typeof transition2.type === "string") {
        transition2.type = transitionTypeMap[transition2.type];
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-start-time.mjs
    var MAX_START_DELAY = 40;
    var resolveStartTime = (startTime, now2) => now2 - startTime > MAX_START_DELAY && !MotionGlobalConfig.useManualTiming ? now2 : startTime;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
    function baseRecord(kind, animation) {
      return {
        kind,
        animation,
        timestamp: time.now(),
        frameTimestamp: frameData.timestamp,
        frameIsProcessing: frameData.isProcessing
      };
    }
    function notifyAnimationStart(animation, options, transition2) {
      const notify = globalThis.__MOTION_INSPECT__;
      if (!notify)
        return;
      try {
        notify({
          ...baseRecord("animation-start", animation),
          options: transition2 ? { ...options, ...transition2 } : options
        });
      } catch {
      }
    }
    function notifyLayoutAnimationStart(animation, node) {
      const notify = globalThis.__MOTION_INSPECT__;
      if (!notify)
        return;
      try {
        notify({
          ...baseRecord("layout-animation-start", animation),
          node
        });
      } catch {
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
    var WithPromise = class {
      constructor() {
        this.isResolved = false;
      }
      get finished() {
        if (!this._finished) {
          this._finished = this.isResolved ? Promise.resolve() : new Promise((resolve) => {
            this._resolve = resolve;
          });
        }
        return this._finished;
      }
      updateFinished() {
        this._finished = this._resolve = void 0;
        this.isResolved = false;
      }
      notifyFinished() {
        this.isResolved = true;
        this._resolve?.();
      }
      /**
       * Allows the animation to be awaited.
       *
       * @deprecated Use `finished` instead.
       */
      then(onResolve, onReject) {
        return this.finished.then(onResolve, onReject);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/JSAnimation.mjs
    var percentToProgress = (percent2) => percent2 / 100;
    var round = (value) => Math.round(value * 1e4) / 1e4;
    var JSAnimation = class extends WithPromise {
      constructor(options) {
        super();
        this.state = "idle";
        this.startTime = null;
        this.isStopped = false;
        this.currentTime = 0;
        this.holdTime = null;
        this.playbackSpeed = 1;
        this.delayState = {
          done: false,
          value: void 0
        };
        this.stop = () => {
          const { motionValue: motionValue2 } = this.options;
          const now2 = time.now();
          if (motionValue2 && motionValue2.updatedAt !== now2) {
            this.tick(motionValue2.updatedAt = now2);
          }
          this.isStopped = true;
          if (this.state === "idle")
            return;
          this.teardown();
          this.options.onStop?.();
        };
        this.options = options;
        this.initAnimation();
        this.play();
        if (options.autoplay === false)
          this.pause();
        notifyAnimationStart(this, this.options);
      }
      initAnimation() {
        const { options } = this;
        replaceTransitionType(options);
        const { type = keyframes, repeat = 0, repeatDelay = 0, repeatType, velocity = 0 } = options;
        let { keyframes: keyframes$1 } = options;
        const generatorFactory = type || keyframes;
        if (false) {
          invariant(keyframes$1.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${keyframes$1}`, "spring-two-frames");
        }
        this.mixKeyframes = void 0;
        if (generatorFactory !== keyframes && typeof keyframes$1[0] !== "number") {
          this.mixKeyframes = pipe(percentToProgress, options.mixer?.(keyframes$1[0], keyframes$1[1]) || mix(keyframes$1[0], keyframes$1[1]));
          keyframes$1 = [0, 100];
        }
        const generator = generatorFactory(keyframes$1 === options.keyframes ? options : { ...options, keyframes: keyframes$1 });
        if (repeatType === "mirror") {
          this.mirroredGenerator = generatorFactory({
            ...options,
            keyframes: [...keyframes$1].reverse(),
            velocity: -velocity
          });
        }
        if (generator.calculatedDuration === null) {
          generator.calculatedDuration = calcGeneratorDuration(generator);
        }
        const { calculatedDuration } = generator;
        this.calculatedDuration = calculatedDuration;
        this.resolvedDuration = calculatedDuration + repeatDelay;
        this.totalDuration = this.resolvedDuration * (repeat + 1) - repeatDelay;
        this.generator = generator;
      }
      updateTime(timestamp) {
        this.currentTime = this.holdTime ?? Math.round(timestamp - this.startTime) * this.playbackSpeed;
      }
      tick(timestamp, sample = false) {
        const { generator, totalDuration, calculatedDuration } = this;
        if (this.startTime === null)
          return generator.next(0);
        const { delay: delay2 = 0, keyframes: keyframes2, type, onUpdate, finalKeyframe } = this.options;
        if (this.startTime === this.pendingStartTime) {
          this.startTime = resolveStartTime(this.startTime, timestamp);
        }
        this.pendingStartTime = void 0;
        if (this.speed > 0) {
          this.startTime = Math.min(this.startTime, timestamp);
        } else if (this.speed < 0) {
          this.startTime = Math.min(timestamp - totalDuration / this.speed, this.startTime);
        }
        if (sample) {
          this.currentTime = timestamp;
        } else {
          this.updateTime(timestamp);
        }
        const timeWithoutDelay = this.currentTime - delay2 * (this.playbackSpeed >= 0 ? 1 : -1);
        const isInDelayPhase = this.playbackSpeed >= 0 ? timeWithoutDelay < 0 : timeWithoutDelay > totalDuration;
        this.currentTime = Math.max(timeWithoutDelay, 0);
        if (this.state === "finished" && this.holdTime === null) {
          this.currentTime = totalDuration;
        }
        const state = this.generate(this.currentTime, isInDelayPhase);
        let { done } = state;
        if (!isInDelayPhase) {
          done = this.playbackSpeed >= 0 ? calculatedDuration < Infinity ? this.currentTime >= totalDuration : done : this.currentTime <= 0;
        }
        const isAnimationFinished = this.holdTime === null && (this.state === "finished" || this.state === "running" && done);
        if (isAnimationFinished && type !== inertia) {
          state.value = getFinalKeyframe(keyframes2, this.options, finalKeyframe, this.speed);
        }
        if (onUpdate) {
          onUpdate(state.value);
        }
        if (isAnimationFinished) {
          this.finish();
        }
        return state;
      }
      /**
       * This animation's time, including delay, at a timestamp.
       */
      at(timestamp) {
        return this.holdTime ?? round((timestamp - this.startTime) * this.playbackSpeed);
      }
      /**
       * The value at a timestamp, without changing this animation's state.
       * If resolved, it ends at the last resolved keyframe, which is in the
       * same unit as the others, rather than at finalKeyframe.
       */
      sampleAt(timestamp, resolved) {
        const { options, totalDuration } = this;
        const t = this.at(timestamp) - (options.delay || 0);
        return t >= totalDuration && options.type !== inertia ? getFinalKeyframe(options.keyframes, options, resolved ? void 0 : options.finalKeyframe) : this.generate(Math.max(t, 0), t < 0).value;
      }
      /**
       * The generator's state `currentTime` ms after the delay, without
       * changing the animation's own state.
       */
      generate(currentTime, isInDelayPhase) {
        const { generator, totalDuration, mixKeyframes, mirroredGenerator, resolvedDuration } = this;
        const { keyframes: keyframes2, repeat, repeatType, repeatDelay } = this.options;
        let elapsed = currentTime;
        let frameGenerator = generator;
        if (repeat) {
          const progress2 = Math.min(currentTime, totalDuration) / resolvedDuration;
          let currentIteration = Math.floor(progress2);
          let iterationProgress = progress2 % 1;
          if (!iterationProgress && progress2 >= 1) {
            iterationProgress = 1;
          }
          iterationProgress === 1 && currentIteration--;
          currentIteration = Math.min(currentIteration, repeat + 1);
          const isOddIteration = Boolean(currentIteration % 2);
          if (isOddIteration) {
            if (repeatType === "reverse") {
              iterationProgress = 1 - iterationProgress;
              if (repeatDelay) {
                iterationProgress -= repeatDelay / resolvedDuration;
              }
            } else if (repeatType === "mirror") {
              frameGenerator = mirroredGenerator;
            }
          }
          elapsed = clamp(0, 1, iterationProgress) * resolvedDuration;
        }
        let state;
        if (isInDelayPhase) {
          this.delayState.value = keyframes2[0];
          state = this.delayState;
        } else {
          state = frameGenerator.next(elapsed);
        }
        if (mixKeyframes && !isInDelayPhase) {
          state.value = mixKeyframes(state.value);
        }
        return state;
      }
      get duration() {
        return millisecondsToSeconds(this.calculatedDuration);
      }
      get iterationDuration() {
        return this.duration + millisecondsToSeconds(this.options.delay ?? 0);
      }
      get time() {
        return millisecondsToSeconds(this.currentTime);
      }
      set time(newTime) {
        if (this.state === "finished")
          this.updateFinished();
        newTime = secondsToMilliseconds(newTime);
        this.currentTime = newTime;
        if (this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0) {
          this.holdTime = newTime;
        } else if (this.driver) {
          this.startTime = this.driver.now() - newTime / this.playbackSpeed;
        }
        if (this.driver) {
          this.driver.start(false);
        } else {
          this.startTime = 0;
          this.state = "paused";
          this.holdTime = newTime;
          this.tick(newTime);
        }
      }
      /**
       * Returns the generator's velocity at the current time in units/second.
       * Uses the analytical derivative when available (springs), avoiding
       * the MotionValue's frame-dependent velocity estimation.
       */
      getGeneratorVelocity() {
        return calcGeneratorVelocity(this.generator, this.currentTime, this.options.velocity);
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(newSpeed) {
        const hasChanged = this.playbackSpeed !== newSpeed;
        if (hasChanged && this.driver) {
          this.updateTime(time.now());
        }
        this.playbackSpeed = newSpeed;
        if (hasChanged && this.driver) {
          this.time = millisecondsToSeconds(this.currentTime);
        }
      }
      play() {
        if (this.isStopped)
          return;
        const { driver = frameloopDriver, startTime } = this.options;
        if (!this.driver) {
          this.driver = driver((timestamp) => this.tick(timestamp));
        }
        this.options.onPlay?.();
        const now2 = this.driver.now();
        if (this.state === "finished") {
          this.updateFinished();
          this.startTime = now2;
        } else if (this.holdTime !== null) {
          this.startTime = now2 - this.holdTime / (this.playbackSpeed || 1);
        } else if (!this.startTime) {
          this.startTime = startTime ?? (this.pendingStartTime = now2);
        }
        if (this.state === "finished" && this.speed < 0) {
          this.startTime += this.calculatedDuration;
        }
        this.holdTime = null;
        this.state = "running";
        this.driver.start();
      }
      pause() {
        this.state = "paused";
        this.updateTime(time.now());
        this.holdTime = this.currentTime;
      }
      complete() {
        if (this.state !== "running") {
          this.play();
        }
        this.state = "finished";
        this.holdTime = null;
      }
      finish() {
        this.notifyFinished();
        this.teardown();
        this.state = "finished";
        this.options.onComplete?.();
      }
      cancel() {
        this.holdTime = null;
        this.startTime = 0;
        this.tick(0);
        this.teardown();
        this.options.onCancel?.();
      }
      teardown() {
        this.state = "idle";
        this.driver?.stop();
        this.driver = void 0;
        this.startTime = this.holdTime = null;
      }
      sample(sampleTime) {
        this.startTime = 0;
        return this.tick(sampleTime, true);
      }
      attachTimeline(timeline) {
        if (this.options.allowFlatten) {
          this.options.type = "keyframes";
          this.options.ease = "linear";
          this.initAnimation();
        }
        this.driver?.stop();
        return timeline.observe(this);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
    var maxDefaults = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
    function applyDefaultFilter(v) {
      const [name, value] = v.slice(0, -1).split("(");
      if (name === "drop-shadow")
        return v;
      const [number2] = value.match(floatRegex) || [];
      if (!number2)
        return v;
      const unit = value.replace(number2, "");
      let defaultValue = maxDefaults.has(name) ? 1 : 0;
      if (number2 !== value)
        defaultValue *= 100;
      return name + "(" + defaultValue + unit + ")";
    }
    var functionRegex = /\b([a-z-]*)\(.*?\)/gu;
    var filter = {
      ...complex,
      getAnimatableNone: (v) => {
        const functions = v.match(functionRegex);
        return functions ? functions.map(applyDefaultFilter).join(" ") : v;
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
    var mask = {
      ...complex,
      getAnimatableNone: (v) => {
        const parsed = complex.parse(v);
        const transformer = complex.createTransformer(v);
        return transformer(parsed.map((v2) => typeof v2 === "number" ? 0 : typeof v2 === "object" ? { ...v2, alpha: 1 } : v2));
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/int.mjs
    var int = {
      ...number,
      transform: Math.round
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/maps/transform.mjs
    var transformValueTypes = {
      rotate: degrees,
      /**
       * Internal channel for `transition.path` orientToPath. Composed onto
       * `rotate` at the transform-build sites so the user's `rotate` is
       * never read or overwritten. Not part of `transformPropOrder`.
       */
      pathRotation: degrees,
      rotateX: degrees,
      rotateY: degrees,
      rotateZ: degrees,
      scale,
      scaleX: scale,
      scaleY: scale,
      scaleZ: scale,
      skew: degrees,
      skewX: degrees,
      skewY: degrees,
      distance: px,
      translateX: px,
      translateY: px,
      translateZ: px,
      x: px,
      y: px,
      z: px,
      perspective: px,
      transformPerspective: px,
      opacity: alpha,
      originX: progressPercentage,
      originY: progressPercentage,
      originZ: px
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/maps/number.mjs
    var numberValueTypes = {
      // Border props
      borderWidth: px,
      borderTopWidth: px,
      borderRightWidth: px,
      borderBottomWidth: px,
      borderLeftWidth: px,
      borderRadius: px,
      borderTopLeftRadius: px,
      borderTopRightRadius: px,
      borderBottomRightRadius: px,
      borderBottomLeftRadius: px,
      // Positioning props
      width: px,
      maxWidth: px,
      height: px,
      maxHeight: px,
      top: px,
      right: px,
      bottom: px,
      left: px,
      inset: px,
      insetBlock: px,
      insetBlockStart: px,
      insetBlockEnd: px,
      insetInline: px,
      insetInlineStart: px,
      insetInlineEnd: px,
      // Spacing props
      padding: px,
      paddingTop: px,
      paddingRight: px,
      paddingBottom: px,
      paddingLeft: px,
      paddingBlock: px,
      paddingBlockStart: px,
      paddingBlockEnd: px,
      paddingInline: px,
      paddingInlineStart: px,
      paddingInlineEnd: px,
      margin: px,
      marginTop: px,
      marginRight: px,
      marginBottom: px,
      marginLeft: px,
      marginBlock: px,
      marginBlockStart: px,
      marginBlockEnd: px,
      marginInline: px,
      marginInlineStart: px,
      marginInlineEnd: px,
      // Typography
      fontSize: px,
      // Misc
      backgroundPositionX: px,
      backgroundPositionY: px,
      ...transformValueTypes,
      zIndex: int,
      // SVG
      fillOpacity: alpha,
      strokeOpacity: alpha,
      numOctaves: int
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/maps/defaults.mjs
    var defaultValueTypes = {
      ...numberValueTypes,
      // Color props
      color,
      backgroundColor: color,
      outlineColor: color,
      fill: color,
      stroke: color,
      // Border props
      borderColor: color,
      borderTopColor: color,
      borderRightColor: color,
      borderBottomColor: color,
      borderLeftColor: color,
      filter,
      WebkitFilter: filter,
      mask,
      WebkitMask: mask
    };
    var getDefaultValueType = (key) => defaultValueTypes[key];

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
    var customTypes = /* @__PURE__ */ new Set([filter, mask]);
    var lastKey;
    var lastValue;
    var lastNone;
    function getAnimatableNone2(key, value) {
      if (key === lastKey && value === lastValue)
        return lastNone;
      let defaultValueType = getDefaultValueType(key);
      if (!customTypes.has(defaultValueType))
        defaultValueType = complex;
      lastNone = defaultValueType.getAnimatableNone ? defaultValueType.getAnimatableNone(value) : void 0;
      lastKey = key;
      lastValue = value;
      return lastNone;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
    function fillWildcards(keyframes2) {
      for (let i = 1; i < keyframes2.length; i++) {
        keyframes2[i] ?? (keyframes2[i] = keyframes2[i - 1]);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
    var radToDeg = (rad) => rad * 180 / Math.PI;
    var rotate = (v) => {
      const angle = radToDeg(Math.atan2(v[1], v[0]));
      return rebaseAngle(angle);
    };
    var matrix2dParsers = {
      x: 4,
      y: 5,
      translateX: 4,
      translateY: 5,
      scaleX: 0,
      scaleY: 3,
      scaleZ: () => 1,
      scale: (v) => (Math.abs(v[0]) + Math.abs(v[3])) / 2,
      rotate,
      rotateZ: rotate,
      skewX: (v) => radToDeg(Math.atan(v[1])),
      skewY: (v) => radToDeg(Math.atan(v[2])),
      skew: (v) => (Math.abs(v[1]) + Math.abs(v[2])) / 2
    };
    var rebaseAngle = (angle) => {
      angle = angle % 360;
      if (angle < 0)
        angle += 360;
      return angle;
    };
    var rotateZ = rotate;
    var scaleX = (v) => Math.hypot(v[0], v[1]);
    var scaleY = (v) => Math.hypot(v[4], v[5]);
    var matrix3dParsers = {
      x: 12,
      y: 13,
      z: 14,
      translateX: 12,
      translateY: 13,
      translateZ: 14,
      scaleX,
      scaleY,
      scaleZ: (v) => Math.hypot(v[8], v[9], v[10]),
      scale: (v) => (scaleX(v) + scaleY(v)) / 2,
      rotateX: (v) => rebaseAngle(radToDeg(Math.atan2(v[6], v[5]))),
      rotateY: (v) => rebaseAngle(radToDeg(Math.atan2(-v[2], v[0]))),
      rotateZ,
      rotate: rotateZ,
      skewX: (v) => radToDeg(Math.atan(v[4])),
      skewY: (v) => radToDeg(Math.atan(v[1])),
      skew: (v) => (Math.abs(v[1]) + Math.abs(v[4])) / 2
    };
    function defaultTransformValue(name) {
      return name.includes("scale") ? 1 : 0;
    }
    function parseValueFromTransform(transform2, name) {
      if (!transform2 || transform2 === "none") {
        return defaultTransformValue(name);
      }
      const match = transform2.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
      if (!match) {
        return defaultTransformValue(name);
      }
      const valueParser = (match[1] ? matrix3dParsers : matrix2dParsers)[name];
      const values = match[2].split(",").map((v) => parseFloat(v));
      return typeof valueParser === "function" ? valueParser(values) : values[valueParser];
    }
    var readTransformValue = (instance, name) => {
      const { transform: transform2 = "none" } = getComputedStyle(instance);
      return parseValueFromTransform(transform2, name);
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
    var transformPropOrder = [
      "transformPerspective",
      "x",
      "y",
      "z",
      "translateX",
      "translateY",
      "translateZ",
      "scale",
      "scaleX",
      "scaleY",
      "scaleZ",
      "rotate",
      "rotateX",
      "rotateY",
      "rotateZ",
      "skew",
      "skewX",
      "skewY"
    ];
    var transformProps = /* @__PURE__ */ (() => /* @__PURE__ */ new Set([...transformPropOrder, "pathRotation"]))();

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
    var isNumOrPxType = (v) => v === number || v === px;
    var transformKeys = /* @__PURE__ */ new Set(["x", "y", "z"]);
    var nonTranslationalTransformKeys = /* @__PURE__ */ transformPropOrder.filter((key) => !transformKeys.has(key));
    function removeNonTranslationalTransform(visualElement) {
      const removedTransforms = [];
      nonTranslationalTransformKeys.forEach((key) => {
        const value = visualElement.getValue(key);
        if (value !== void 0) {
          const current = value.get();
          const reset = key.startsWith("scale") ? 1 : 0;
          if (current === reset)
            return;
          removedTransforms.push([key, current]);
          value.set(reset);
        }
      });
      return removedTransforms;
    }
    var boxDependentValues = /* @__PURE__ */ new Set(["bottom", "right"]);
    function measureDimension(computed, measureBox, axis, paddingStart, paddingEnd, boxSizing) {
      const px2 = parseFloat(computed);
      if (!isNaN(px2))
        return px2;
      const { min, max } = measureBox()[axis];
      const size = max - min;
      return boxSizing === "border-box" ? size : size - parseFloat(paddingStart) - parseFloat(paddingEnd);
    }
    var transformX = ({ transform: transform2 }) => parseValueFromTransform(transform2, "x");
    var transformY = ({ transform: transform2 }) => parseValueFromTransform(transform2, "y");
    var positionalValues = {
      // Dimensions
      width: ({ width, paddingLeft = "0", paddingRight = "0", boxSizing }, measureBox) => measureDimension(width, measureBox, "x", paddingLeft, paddingRight, boxSizing),
      height: ({ height, paddingTop = "0", paddingBottom = "0", boxSizing }, measureBox) => measureDimension(height, measureBox, "y", paddingTop, paddingBottom, boxSizing),
      top: ({ top }) => parseFloat(top),
      left: ({ left }) => parseFloat(left),
      bottom: ({ top }, measureBox) => {
        const { y } = measureBox();
        return parseFloat(top) + (y.max - y.min);
      },
      right: ({ left }, measureBox) => {
        const { x } = measureBox();
        return parseFloat(left) + (x.max - x.min);
      },
      // Transform, including translate longform names
      x: transformX,
      y: transformY,
      translateX: transformX,
      translateY: transformY
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
    var toResolve = /* @__PURE__ */ new Set();
    var isScheduled = false;
    var anyNeedsMeasurement = false;
    var isForced = false;
    function measureAllKeyframes() {
      if (anyNeedsMeasurement) {
        const resolversToMeasure = [];
        const elementsToMeasure = /* @__PURE__ */ new Set();
        const elementsToUntransform = /* @__PURE__ */ new Set();
        toResolve.forEach((resolver) => {
          if (!resolver.needsMeasurement)
            return;
          resolversToMeasure.push(resolver);
          elementsToMeasure.add(resolver.element);
          if (boxDependentValues.has(resolver.name)) {
            elementsToUntransform.add(resolver.element);
          }
        });
        const transformsToRestore = /* @__PURE__ */ new Map();
        elementsToUntransform.forEach((element) => {
          const removedTransforms = removeNonTranslationalTransform(element);
          if (!removedTransforms.length)
            return;
          transformsToRestore.set(element, removedTransforms);
          element.render();
        });
        resolversToMeasure.forEach((resolver) => resolver.measureInitialState());
        elementsToMeasure.forEach((element) => {
          element.render();
          const restore = transformsToRestore.get(element);
          if (restore) {
            restore.forEach(([key, value]) => {
              element.getValue(key)?.set(value);
            });
          }
        });
        resolversToMeasure.forEach((resolver) => resolver.measureEndState());
        resolversToMeasure.forEach((resolver) => {
          if (resolver.suspendedScrollY !== void 0) {
            window.scrollTo(0, resolver.suspendedScrollY);
          }
        });
      }
      anyNeedsMeasurement = false;
      isScheduled = false;
      toResolve.forEach((resolver) => resolver.complete(isForced));
      toResolve.clear();
    }
    function readAllKeyframes() {
      toResolve.forEach((resolver) => {
        resolver.readKeyframes();
        if (resolver.needsMeasurement) {
          anyNeedsMeasurement = true;
        }
      });
    }
    function flushKeyframeResolvers() {
      isForced = true;
      readAllKeyframes();
      measureAllKeyframes();
      isForced = false;
    }
    function readOrigin(value, name, target) {
      if (typeof value === "string") {
        if (isNumericalString(value) || isZeroValueString(value)) {
          return parseFloat(value);
        } else if (!complex.test(value) && complex.test(target)) {
          return getAnimatableNone2(name, target);
        }
      }
      return value ?? void 0;
    }
    var KeyframeResolver = class {
      constructor(unresolvedKeyframes, onComplete, name, motionValue2, element, isAsync = false) {
        this.state = "pending";
        this.isAsync = false;
        this.needsMeasurement = false;
        this.unresolvedKeyframes = [...unresolvedKeyframes];
        this.onComplete = onComplete;
        this.name = name;
        this.motionValue = motionValue2;
        this.element = element;
        this.isAsync = isAsync;
      }
      scheduleResolve() {
        this.state = "scheduled";
        if (this.isAsync) {
          toResolve.add(this);
          if (!isScheduled) {
            isScheduled = true;
            frame.read(readAllKeyframes);
            frame.resolveKeyframes(measureAllKeyframes);
          }
        } else {
          this.readKeyframes();
          this.complete();
        }
      }
      readKeyframes() {
        const { unresolvedKeyframes, name, element, motionValue: motionValue2 } = this;
        if (unresolvedKeyframes[0] === null) {
          const currentValue = motionValue2?.get();
          const finalKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
          if (currentValue !== void 0) {
            unresolvedKeyframes[0] = currentValue;
          } else if (element && name) {
            const valueAsRead = readOrigin(element.readValue(name, finalKeyframe), name, finalKeyframe);
            if (valueAsRead !== void 0) {
              unresolvedKeyframes[0] = valueAsRead;
            }
          }
          if (unresolvedKeyframes[0] === void 0) {
            unresolvedKeyframes[0] = finalKeyframe;
          }
          if (motionValue2 && currentValue === void 0) {
            motionValue2.set(unresolvedKeyframes[0]);
          }
        }
        fillWildcards(unresolvedKeyframes);
      }
      setFinalKeyframe() {
      }
      measureInitialState() {
      }
      renderEndStyles() {
      }
      measureEndState() {
      }
      complete(isForcedComplete = false) {
        this.state = "complete";
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, isForcedComplete);
        toResolve.delete(this);
      }
      cancel() {
        if (this.state === "scheduled") {
          toResolve.delete(this);
          this.state = "pending";
        }
      }
      resume() {
        if (this.state === "pending")
          this.scheduleResolve();
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
    var isCSSVar = (name) => name.startsWith("--");

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/style-set.mjs
    function setStyle(element, name, value) {
      isCSSVar(name) ? element.style.setProperty(name, value) : element.style[name] = value;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/flags.mjs
    var supportsFlags = {};

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/memo.mjs
    function memoSupports(callback, supportsFlag) {
      const memoized = memo(callback);
      return () => supportsFlags[supportsFlag] ?? memoized();
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
    var supportsScrollTimeline = /* @__PURE__ */ memoSupports(() => window.ScrollTimeline !== void 0, "scrollTimeline");

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
    var supportsLinearEasing = /* @__PURE__ */ memoSupports(() => {
      try {
        document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
      } catch (e) {
        return false;
      }
      return true;
    }, "linearEasing");

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
    var cubicBezierAsString = ([a, b, c, d]) => `cubic-bezier(${a}, ${b}, ${c}, ${d})`;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
    var supportedWaapiEasing = {
      linear: "linear",
      ease: "ease",
      easeIn: "ease-in",
      easeOut: "ease-out",
      easeInOut: "ease-in-out",
      circIn: /* @__PURE__ */ cubicBezierAsString([0, 0.65, 0.55, 1]),
      circOut: /* @__PURE__ */ cubicBezierAsString([0.55, 0, 1, 0.45]),
      backIn: /* @__PURE__ */ cubicBezierAsString([0.31, 0.01, 0.66, -0.59]),
      backOut: /* @__PURE__ */ cubicBezierAsString([0.33, 1.53, 0.69, 0.99])
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
    function mapEasingToNativeEasing(easing, duration) {
      if (!easing) {
        return void 0;
      } else if (typeof easing === "function") {
        return supportsLinearEasing() ? generateLinearEasing(easing, duration) : "ease-out";
      } else if (isBezierDefinition(easing)) {
        return cubicBezierAsString(easing);
      } else if (Array.isArray(easing)) {
        return easing.map((segmentEasing) => mapEasingToNativeEasing(segmentEasing, duration) || supportedWaapiEasing.easeOut);
      } else {
        return supportedWaapiEasing[easing];
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
    function startWaapiAnimation(element, valueName, keyframes2, { delay: delay2 = 0, duration = 300, repeat = 0, repeatType = "loop", ease: ease2 = "easeOut", times } = {}, pseudoElement = void 0) {
      const keyframeOptions = {
        [valueName]: keyframes2
      };
      if (times)
        keyframeOptions.offset = times;
      const easing = mapEasingToNativeEasing(ease2, duration);
      if (Array.isArray(easing))
        keyframeOptions.easing = easing;
      const options = {
        delay: delay2,
        duration,
        easing: !Array.isArray(easing) ? easing : "linear",
        fill: "both",
        iterations: repeat + 1,
        direction: repeatType === "reverse" ? "alternate" : "normal"
      };
      if (pseudoElement)
        options.pseudoElement = pseudoElement;
      return element.animate(keyframeOptions, options);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
    function isGenerator(type) {
      return typeof type === "function" && "applyToOptions" in type;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
    function applyGeneratorOptions({ type, ...options }) {
      if (isGenerator(type) && supportsLinearEasing()) {
        return type.applyToOptions(options);
      } else {
        options.duration ?? (options.duration = 300);
        options.ease ?? (options.ease = "easeOut");
      }
      return options;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
    var NativeAnimation = class extends WithPromise {
      constructor(options) {
        super();
        this.finishedTime = null;
        this.isStopped = false;
        this.manualStartTime = null;
        if (!options)
          return;
        const { element, name, keyframes: keyframes2, pseudoElement, allowFlatten = false, finalKeyframe, onComplete } = options;
        this.isPseudoElement = Boolean(pseudoElement);
        this.allowFlatten = allowFlatten;
        this.options = options;
        typeof process !== "undefined" && false;
        const transition2 = applyGeneratorOptions(options);
        this.animation = startWaapiAnimation(element, name, keyframes2, transition2, pseudoElement);
        if (transition2.autoplay === false) {
          this.animation.pause();
        }
        this.animation.onfinish = this.onFinish = () => {
          this.animation.onfinish = null;
          this.finishedTime = this.time;
          if (!pseudoElement) {
            const keyframe = getFinalKeyframe(keyframes2, this.options, finalKeyframe, this.speed);
            this.updateMotionValue?.(keyframe);
            setStyle(element, name, keyframe);
            this.animation.cancel();
          }
          onComplete?.();
          this.notifyFinished();
        };
        notifyAnimationStart(this, options, transition2);
      }
      play() {
        if (this.isStopped)
          return;
        this.manualStartTime = null;
        this.animation.onfinish = this.onFinish;
        this.animation.play();
        if (this.state === "finished") {
          this.updateFinished();
        }
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        if (!this.isStopped)
          this.animation.onfinish = this.onFinish;
        this.animation.finish?.();
      }
      cancel() {
        this.animation.onfinish = null;
        try {
          this.animation.cancel();
        } catch (e) {
        }
      }
      stop() {
        if (this.isStopped)
          return;
        this.isStopped = true;
        if (this.state === "idle" || this.finishedTime !== null)
          return;
        if (this.updateMotionValue) {
          this.updateMotionValue();
        } else {
          this.commitStyles();
        }
        if (!this.isPseudoElement)
          this.cancel();
      }
      /**
       * WAAPI doesn't natively have any interruption capabilities.
       *
       * In this method, we commit styles back to the DOM before cancelling
       * the animation.
       *
       * This is designed to be overridden by NativeAnimationExtended, which
       * will create a renderless JS animation and sample it twice to calculate
       * its current value, "previous" value, and therefore allow
       * Motion to also correctly calculate velocity for any subsequent animation
       * while deferring the commit until the next animation frame.
       */
      commitStyles() {
        const element = this.options?.element;
        if (!this.isPseudoElement && element?.isConnected) {
          this.animation.commitStyles?.();
        }
      }
      get duration() {
        const duration = this.animation.effect?.getComputedTiming?.().duration || 0;
        return millisecondsToSeconds(Number(duration));
      }
      get iterationDuration() {
        const { delay: delay2 = 0 } = this.options || {};
        return this.duration + millisecondsToSeconds(delay2);
      }
      get time() {
        return millisecondsToSeconds(Number(this.animation.currentTime) || 0);
      }
      set time(newTime) {
        const wasFinished = this.finishedTime !== null;
        this.manualStartTime = null;
        this.finishedTime = null;
        this.animation.currentTime = secondsToMilliseconds(newTime);
        if (wasFinished) {
          this.animation.pause();
          this.updateFinished();
        }
      }
      /**
       * The playback speed of the animation.
       * 1 = normal speed, 2 = double speed, 0.5 = half speed.
       */
      get speed() {
        return this.animation.playbackRate;
      }
      set speed(newSpeed) {
        if (newSpeed < 0)
          this.finishedTime = null;
        this.animation.playbackRate = newSpeed;
      }
      get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState;
      }
      get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime);
      }
      set startTime(newStartTime) {
        this.manualStartTime = this.animation.startTime = newStartTime;
      }
      /**
       * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
       */
      attachTimeline({ timeline, onAttach, observe }) {
        if (this.allowFlatten) {
          this.animation.effect?.updateTiming({ easing: "linear" });
        }
        this.animation.onfinish = this.onFinish = null;
        if (timeline && supportsScrollTimeline()) {
          this.animation.timeline = timeline;
          onAttach?.(this.animation);
          return noop;
        } else {
          return observe(this);
        }
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/unsupported-easing.mjs
    var unsupportedEasingFunctions = {
      anticipate,
      backInOut,
      circInOut
    };
    function isUnsupportedEase(key) {
      return key in unsupportedEasingFunctions;
    }
    function replaceStringEasing(transition2) {
      if (typeof transition2.ease === "string" && isUnsupportedEase(transition2.ease)) {
        transition2.ease = unsupportedEasingFunctions[transition2.ease];
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/NativeAnimationExtended.mjs
    var sampleDelta = 10;
    var NativeAnimationExtended = class extends NativeAnimation {
      constructor(options) {
        replaceStringEasing(options);
        replaceTransitionType(options);
        super(options);
        if (options.startTime !== void 0 && options.autoplay !== false) {
          this.startTime = options.startTime;
        }
        this.options = options;
      }
      /**
       * The animation's time now, in ms. Wall-clock rather than WAAPI's
       * currentTime while running, as under CPU load currentTime may not
       * reflect the actual elapsed time, causing incorrect sampling and
       * visual jumps.
       */
      elapsed() {
        return this.state === "running" ? (time.now() - this.startTime) * this.speed : this.time * 1e3;
      }
      /**
       * The value at a time, from a renderless JS animation.
       */
      sample(sampleTime) {
        if (!this.sampler) {
          const { motionValue: motionValue2, onUpdate, onComplete, onPlay, onStop, element, ...options } = this.options;
          this.sampler = new JSAnimation({ ...options, autoplay: false });
          this.sampler.stop();
        }
        return this.sampler.sample(Math.max(0, sampleTime)).value;
      }
      /**
       * The value now, as WAAPI doesn't set the motion value while it runs.
       */
      liveValue() {
        const { state } = this;
        if (state === "running" || state === "paused") {
          return this.sample(this.elapsed());
        }
      }
      /**
       * WAAPI doesn't natively have any interruption capabilities.
       *
       * Rather than read committed styles back out of the DOM, we can
       * sample a renderless JS animation twice to calculate its current
       * value, "previous" value, and therefore allow Motion to calculate
       * velocity for any subsequent animation.
       */
      updateMotionValue(value) {
        const { motionValue: motionValue2, element, name } = this.options;
        if (!motionValue2)
          return;
        if (value !== void 0) {
          motionValue2.set(value);
          return;
        }
        const { speed } = this;
        const sampleTime = this.elapsed();
        const delta = this.state === "running" && speed ? clamp(0, sampleDelta, sampleTime) : 0;
        const current = this.sample(sampleTime);
        if (element && name)
          setStyle(element, name, current);
        motionValue2.setWithVelocity(this.sample(sampleTime - delta * Math.sign(speed)), current, delta / Math.abs(speed || 1));
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
    var isAnimatable = (value, name) => {
      if (name === "zIndex")
        return false;
      if (typeof value === "number" || Array.isArray(value))
        return true;
      if (typeof value === "string" && // It's animatable if we have a string
      (complex.test(value) || value === "0") && // And it contains numbers and/or colors
      !value.startsWith("url(")) {
        return true;
      }
      return false;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
    function hasKeyframesChanged(keyframes2) {
      const current = keyframes2[0];
      if (keyframes2.length === 1)
        return true;
      for (let i = 0; i < keyframes2.length; i++) {
        if (keyframes2[i] !== current)
          return true;
      }
    }
    function canAnimate(keyframes2, name, type, velocity) {
      const originKeyframe = keyframes2[0];
      if (originKeyframe === null) {
        return false;
      }
      if (name === "display" || name === "visibility")
        return true;
      const targetKeyframe = keyframes2[keyframes2.length - 1];
      const isOriginAnimatable = isAnimatable(originKeyframe, name);
      const isTargetAnimatable = isAnimatable(targetKeyframe, name);
      if (!isOriginAnimatable || !isTargetAnimatable) {
        isOriginAnimatable !== isTargetAnimatable && false;
        return false;
      }
      return hasKeyframesChanged(keyframes2) || (type === "spring" || isGenerator(type)) && velocity;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
    function makeAnimationInstant(options) {
      options.duration = 0;
      options.type = "keyframes";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
    var acceleratedValues = /* @__PURE__ */ new Set([
      "opacity",
      "clipPath",
      "filter",
      "transform"
    ]);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
    var browserColorFunctions = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
    function hasBrowserOnlyColors(keyframes2) {
      for (let i = 0; i < keyframes2.length; i++) {
        if (typeof keyframes2[i] === "string" && browserColorFunctions.test(keyframes2[i])) {
          return true;
        }
      }
      return false;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/utils/needs-mixer.mjs
    var needsMixer = ({ mixer, keyframes: keyframes2 }) => mixer && typeof keyframes2[0] !== "number" && keyframes2.some((keyframe, i) => i && mixer(keyframes2[i - 1], keyframe));

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
    var colorProperties = /* @__PURE__ */ new Set([
      "color",
      "backgroundColor",
      "outlineColor",
      "fill",
      "stroke",
      "borderColor",
      "borderTopColor",
      "borderRightColor",
      "borderBottomColor",
      "borderLeftColor"
    ]);
    var supportsWaapi = () => !MotionGlobalConfig.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
    function supportsBrowserAnimation(options) {
      const { motionValue: motionValue2, name, repeatDelay, repeatType, damping, type, keyframes: keyframes2 } = options;
      if (!name || !(acceleratedValues.has(name) || colorProperties.has(name))) {
        return false;
      }
      const subject = motionValue2?.owner?.current;
      if (!(subject instanceof HTMLElement) && !(subject instanceof SVGElement)) {
        return false;
      }
      const { onUpdate, transformTemplate } = motionValue2.owner.getProps();
      return supportsWaapi() && /**
       * Force WAAPI for color properties with browser-only color formats
       * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
       */
      (acceleratedValues.has(name) || colorProperties.has(name) && hasBrowserOnlyColors(keyframes2)) && (name !== "transform" || !transformTemplate) && /**
       * If we're outputting values to onUpdate then we can't use WAAPI as there's
       * no way to read the value from WAAPI every frame.
       */
      !onUpdate && !repeatDelay && repeatType !== "mirror" && damping !== 0 && type !== "inertia" && !needsMixer(options);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
    var getValueAsType = (value, type) => {
      return type && typeof value === "number" ? type.transform(value) : value;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
    var translateAlias = {
      x: "translateX",
      y: "translateY",
      z: "translateZ",
      transformPerspective: "perspective"
    };
    var numTransforms = transformPropOrder.length;
    var openers = {};
    var transformFunction = (key, value, valueAsType = getValueAsType(value, transformValueTypes[key])) => (openers[key] || (openers[key] = (translateAlias[key] || key) + "(")) + valueAsType + ")";
    var isDefaultTransform = (key, value) => (typeof value === "number" ? value : parseFloat(value)) === (key.startsWith("scale") ? 1 : 0);
    function buildTransform(latestValues, transform2, transformTemplate) {
      let transformString = "";
      for (let i = 0; i < numTransforms; i++) {
        const key = transformPropOrder[i];
        const value = latestValues[key];
        if (value === void 0)
          continue;
        const valueAsType = transformTemplate && (transform2[key] = getValueAsType(value, numberValueTypes[key]));
        if (!isDefaultTransform(key, value)) {
          transformString += transformFunction(key, value, valueAsType || void 0) + " ";
        }
      }
      const pathRotation = latestValues.pathRotation;
      if (pathRotation) {
        transformString += transformFunction("rotate", pathRotation);
      }
      transformString = transformString.trim();
      return transformTemplate ? transformTemplate(transform2, transformString) : transformString || "none";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/transforms/groups.mjs
    var transformGroups = /* @__PURE__ */ new WeakMap();

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/waapi/transforms/TransformAnimation.mjs
    var maxSamples = 200;
    var easingTolerance = 1e-3;
    var sampleTolerance = 0.1;
    var scaleTolerance = 1e-3;
    var churnWindow = 100;
    var buildAhead = 100;
    var nativeEasings = /* @__PURE__ */ new Set(["linear", "easeIn", "easeOut", "easeInOut"]);
    var isNativeEasing = (ease2) => nativeEasings.has(ease2);
    var traced = /* @__PURE__ */ new WeakMap();
    var trace = (ease2, samples) => {
      let last = traced.get(ease2);
      if (last?.[0] !== samples) {
        last = [
          samples,
          "linear(" + defaultOffset(Array(samples + 1)).map((p) => round(ease2(p)) + " " + round(p * 100) + "%") + ")"
        ];
        traced.set(ease2, last);
      }
      return last[1];
    };
    var countSamples = (from, to) => Math.min(maxSamples, Math.max(2, Math.ceil((to - from) / sampleDelta)));
    var isNear = (a, b) => Math.abs(a - b) <= easingTolerance;
    var byTime = (a, b) => a - b;
    var spread = (from, to, n) => defaultOffset(Array(n + 1)).map((p) => mixNumber(from, to, p));
    var getOwner = (options) => options.motionValue.owner;
    var getGroup = (element) => transformGroups.get(element);
    var hasEnded = ({ state }) => state === "idle" || state === "finished";
    var read = (owner, key) => owner.latestValues ? owner.latestValues[key] : owner.getValue(key)?.get();
    var canGroupTransform = ({ name, motionValue: motionValue2 }) => name && transformPropOrder.includes(name) && motionValue2?.owner?.current instanceof HTMLElement && supportsWaapi() && supportsLinearEasing();
    function canAccelerateTransform(options) {
      const owner = getOwner(options);
      const { onUpdate, transformTemplate } = owner.getProps();
      return (
        /**
         * A handoff from an optimised appear animation is already running
         * on its own WAAPI animation. onUpdate needs every value, every
         * frame.
         */
        !options.isHandoff && !onUpdate && !options.hasOnUpdate && /**
         * transformTemplate could output anything.
         */
        !transformTemplate && options.type !== "inertia" && /**
         * A literal transform, or pathRotation, replaces or adds to the
         * transform we'd build. styleEffect builds its own as "none".
         */
        (read(owner, "transform") || "none") === "none" && !read(owner, "pathRotation") && /**
         * Layout animations write transform every frame.
         */
        !owner.projection?.isProjecting() && /**
         * A mixer that blends these values makes them every frame. It's
         * asked last, as it's user code.
         */
        !needsMixer(options)
      );
    }
    var TransformDriver = class {
      constructor(element, update, makeDriver, animation) {
        this.element = element;
        this.update = update;
        this.makeDriver = makeDriver;
        this.animation = animation;
      }
      get js() {
        return this.driver || (this.driver = this.makeDriver(this.update));
      }
      now() {
        return this.driver || this.makeDriver !== frameloopDriver ? this.js.now() : frameData.isProcessing ? frameData.timestamp : time.now();
      }
      /**
       * keepAlive is false when seeking. Seeking the WAAPI animation is
       * free, but if a seek needs a rebuild and keeps happening, the group
       * moves to the main thread.
       */
      start(keepAlive = true) {
        const group = getGroup(this.element);
        !group || group.isJS ? this.js.start(keepAlive) : group.schedule(false, !keepAlive);
      }
      stopJS() {
        this.driver?.stop();
      }
      stop() {
        this.stopJS();
        const group = getGroup(this.element);
        group && !group.isFinishing && group.release(this.animation);
      }
    };
    var setTime;
    var TransformAnimation = class extends JSAnimation {
      constructor(options) {
        const element = getOwner(options).current;
        const { driver = frameloopDriver } = options;
        let animation;
        const canAccelerate = canAccelerateTransform(options);
        options.driver = (update) => new TransformDriver(element, update, driver, animation);
        super(options);
        animation = this;
        const firstDriver = this.driver;
        firstDriver && (firstDriver.animation = this);
        this.canAccelerate = canAccelerate;
        const { stop } = this;
        this.stop = () => {
          this.isAccelerated() && this.sync();
          stop();
        };
      }
      /**
       * Each keyframe's offset, made once for the keyframes rather than on
       * every build.
       */
      offsets() {
        const { keyframes: keyframes2, times } = this.options;
        if (times)
          return times;
        if (this.offsetsOf !== keyframes2) {
          this.offsetsOf = keyframes2;
          this.cachedOffsets = defaultOffset(keyframes2);
        }
        return this.cachedOffsets;
      }
      get group() {
        return getGroup(getOwner(this.options).current);
      }
      get js() {
        return this.driver?.js;
      }
      stopJS() {
        this.driver?.stopJS();
      }
      get name() {
        return this.options.name;
      }
      /**
       * When this stops moving, or, if it repeats forever, when it starts
       * repeating, and how long each repeat takes. Held (paused, or at
       * speed 0) animations never stop moving.
       */
      timing() {
        const { startTime, speed, totalDuration } = this;
        const { delay: delay2 = 0, repeatType } = this.options;
        return this.holdTime !== null ? [Infinity, 0] : totalDuration === Infinity ? [
          startTime + delay2 / speed,
          this.resolvedDuration * (repeatType === "loop" ? 1 : 2) / speed || 1
        ] : [startTime + (delay2 + totalDuration) / speed, 0];
      }
      /**
       * Whether this is running, or paused, on the compositor.
       */
      isAccelerated() {
        const { group, state } = this;
        return group?.tracks.has(this) && !group.isJS && this.canAccelerate && (state === "running" || state === "paused");
      }
      /**
       * The value now, while this runs on the compositor and so doesn't
       * set its motion value every frame.
       */
      liveValue() {
        return this.isAccelerated() ? this.sampleAt(time.now()) : void 0;
      }
      /**
       * If this moves between two keyframes only, holding still either side
       * of them, as each value of a sequence segment does, when it starts
       * and stops moving, and its easing: as a string if WAAPI runs it
       * exactly, otherwise its function, to trace.
       */
      tween() {
        const { keyframes: keyframes$1, type, repeat, delay: delay2 = 0 } = this.options;
        let span = -1;
        if (repeat || type !== keyframes || this.holdTime !== null) {
          return;
        }
        for (let i = 1; i < keyframes$1.length; i++) {
          if (keyframes$1[i] !== keyframes$1[i - 1]) {
            if (span >= 0)
              return;
            span = i - 1;
          }
        }
        let { ease: ease2 } = this.options;
        if (isEasingArray(ease2))
          ease2 = ease2[span];
        const offsets = this.offsets();
        const at2 = (i) => this.startTime + (delay2 + offsets[i] * this.totalDuration) / this.speed;
        if (span >= 0) {
          const easing = isBezierDefinition(ease2) ? cubicBezierAsString(ease2) : isNativeEasing(ease2) ? supportedWaapiEasing[ease2] : easingDefinitionToFunction(ease2);
          return [
            at2(span),
            at2(span + 1),
            typeof easing === "string" || isNear(easing(0), 0) && isNear(easing(1), 1) ? easing : void 0
          ];
        }
      }
      /**
       * The timestamps between two timestamps where this reaches a
       * keyframe or starts a repeat, where it can turn or jump.
       */
      boundaries(from, to) {
        const { startTime, speed, resolvedDuration, options } = this;
        const { delay: delay2 = 0, repeat = 0, repeatDelay = 0, repeatType, type } = options;
        const offsets = (type || keyframes) === keyframes ? this.offsets() : [0, 1];
        const start = startTime + delay2 / speed;
        const result = [];
        if (this.holdTime !== null || !(resolvedDuration > 0))
          return result;
        for (let i = Math.max(0, Math.floor((from - start) * speed / resolvedDuration)); i <= repeat; i++) {
          const iterationStart = start + i * resolvedDuration / speed;
          if (iterationStart > to)
            break;
          for (const offset of offsets) {
            const t = iterationStart + (i % 2 && repeatType && repeatType !== "loop" ? 1 - offset : offset) * (resolvedDuration - repeatDelay) / speed;
            t > from && t < to && result.push(t);
          }
        }
        return result;
      }
      /**
       * The value at a timestamp, as a number.
       */
      numberAt(timestamp) {
        return parseFloat(this.sampleAt(timestamp, true));
      }
      /**
       * Write the current value, and velocity, to the motion value.
       */
      sync() {
        const now2 = time.now();
        const value = this.sampleAt(now2, true);
        this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(now2 - sampleDelta, true) : value, value, sampleDelta);
      }
      play() {
        if (this.isStopped)
          return;
        (this.group || createGroup(getOwner(this.options))).tracks.add(this);
        super.play();
      }
      pause() {
        super.pause();
        this.isAccelerated() && this.group.schedule(false);
      }
      /**
       * JSAnimation finishes on its next tick, which only happens once the
       * group is on the main thread, so finish now. That includes an
       * animation that can't be accelerated but reached its end before the
       * group could move there.
       */
      complete() {
        super.complete();
        const { group } = this;
        group && !group.isJS && this.tick(time.now());
      }
      /**
       * Without a tick to rebase it, a held time still includes the delay,
       * so take it off here, as a JS animation does on its next tick.
       */
      get time() {
        if (this.isAccelerated()) {
          return millisecondsToSeconds(clamp(0, this.totalDuration, this.at(time.now()) - (this.options.delay || 0)));
        }
        return super.time;
      }
      /**
       * Calls JSAnimation's setter directly, as `super.time =` is a slow
       * path in V8 and this runs for every animation of a seeked sequence.
       */
      set time(newTime) {
        (setTime ?? (setTime = Object.getOwnPropertyDescriptor(JSAnimation.prototype, "time").set)).call(this, newTime);
      }
      /**
       * Scroll timelines set time every frame, so run these on the main
       * thread.
       */
      attachTimeline(timeline) {
        this.canAccelerate = false;
        this.group?.demote(true);
        return super.attachTimeline(timeline);
      }
    };
    var builds;
    var buildSoon = (build) => {
      builds || queueMicrotask(() => {
        const queue = builds;
        builds = void 0;
        queue.forEach((build2) => build2());
      });
      (builds || (builds = [])).push(build);
    };
    function createGroup(owner) {
      const element = owner.current;
      const tracks = /* @__PURE__ */ new Set();
      const byKey = /* @__PURE__ */ new Map();
      let statics = {};
      let keys = [];
      let built = /* @__PURE__ */ new Map();
      let segments = [];
      let needsBuild = false;
      let isScheduled2 = false;
      let isEnded = false;
      let hasChurned = false;
      let lastChurn = -Infinity;
      let wake;
      let wakeAt = Infinity;
      let buildAt;
      const has = (key) => {
        for (const track of tracks)
          if (track.name === key)
            return true;
      };
      const valuesAt = (timestamp, settled) => {
        const values = {};
        for (const key of timestamp === void 0 ? transformPropOrder : keys) {
          const track = byKey.get(key);
          const value = timestamp === void 0 ? read(owner, key) : track ? track.sampleAt(settled > timestamp && !track.timing()[1] ? settled : timestamp) : statics[key];
          if (value !== void 0)
            values[key] = value;
        }
        return values;
      };
      const toTransform = (values, isStyle) => {
        let transform2 = "";
        for (const key in values) {
          const value = values[key];
          if (!isStyle || !isDefaultTransform(key, value)) {
            transform2 += transformFunction(key, value) + " ";
          }
        }
        return (isStyle ? transform2.trim() : transform2) || "none";
      };
      const compose = (timestamp, settled) => toTransform(valuesAt(timestamp, settled));
      const commit = (values = valuesAt()) => {
        element.style.transform = toTransform(values, true);
      };
      const cancel = (animation) => {
        animation.onfinish = animation.oncancel = null;
        animation.cancel();
      };
      const stop = (shouldCommit = true) => {
        clearTimeout(wake);
        wakeAt = Infinity;
        buildAt = void 0;
        shouldCommit && commit();
        segments.forEach(({ animation }) => cancel(animation));
        segments = [];
      };
      const create = (keyframes2, options) => new Animation(new KeyframeEffect(element, keyframes2, options));
      const add = (animation, offset, end2 = Infinity) => {
        const segment = { animation, offset, end: end2 };
        animation.startTime = time.now() + offset;
        if (end2 < Infinity) {
          animation.onfinish = () => {
            segment.isDone = true;
            if (segments.some((s) => s.end === Infinity)) {
              cancel(animation);
              segments = segments.filter((s) => s !== segment);
            }
            group.schedule(false);
          };
        }
        animation.oncancel = () => segments.includes(segment) && group.demote();
        segments.push(segment);
      };
      const jumpAt = (value, a, b) => {
        const change = (x, y) => Math.abs(value(y) - value(x));
        const size = change(a, b);
        while (b - a > 0.01) {
          const mid = (a + b) / 2;
          change(a, mid) > change(mid, b) ? b = mid : a = mid;
        }
        return change(a, b) > size / 2 ? [a, b] : [];
      };
      const getEasing = (moving, from, to, bounds) => {
        const samples = countSamples(from, to);
        if (bounds.length * 4 > samples)
          return;
        let quick;
        for (const track of moving) {
          const first = track.numberAt(from);
          const p = (track.numberAt((from + to) / 2) - first) / (track.numberAt(to) - first);
          if (p !== p)
            continue;
          if (quick === void 0)
            quick = p;
          else if (!isNear(p, quick))
            return;
        }
        const at2 = spread(from, to, samples).concat(bounds).sort(byTime);
        const position = (t) => progress(from, to, t);
        let shared;
        let progressAt;
        for (const track of moving) {
          const first = track.numberAt(from);
          const changes = at2.map((t) => track.numberAt(t) - first);
          const end2 = changes[changes.length - 1];
          const range = changes.some((change) => Math.abs(change) * easingTolerance > Math.abs(end2)) ? 0 : end2;
          const progress2 = changes.map((change) => range ? change / range : change);
          if (range && !shared) {
            shared = progress2;
            progressAt = (t) => (track.numberAt(t) - first) / range;
          } else if (progress2.some((p, i) => !isNear(p, range && shared[i]))) {
            return;
          }
        }
        if (!shared || shared.every((p, i) => isNear(p, position(at2[i])))) {
          return "linear";
        }
        const points = [];
        const point = (t, p = progressAt(t)) => points.push(round(p) + " " + round(position(t) * 100) + "%");
        shared.forEach((p, i) => {
          i && Math.abs(p - shared[i - 1]) > 0.2 && jumpAt(progressAt, at2[i - 1], at2[i]).forEach((t) => point(t));
          point(at2[i], p);
        });
        return "linear(" + points + ")";
      };
      const sample = (moving, from, to, bounds) => {
        const times = [from];
        const curved = [];
        let curveFrom = to;
        let curveTo = from;
        for (const track of moving) {
          const tween = track.tween();
          if (tween?.[2] !== "linear") {
            const [trackEnd, cycle] = track.timing();
            const [a, b] = tween || [from, cycle ? to : trackEnd];
            curveFrom = Math.min(curveFrom, a);
            curveTo = Math.max(curveTo, b);
            curved.push(track);
          }
        }
        curveFrom = Math.max(from, curveFrom);
        curveTo = Math.min(to, curveTo);
        const isStraight = (a, b) => curved.every((track) => !(Math.abs(track.numberAt((a + b) / 2) - (track.numberAt(a) + track.numberAt(b)) / 2) > (track.name.startsWith("scale") ? scaleTolerance : sampleTolerance)));
        const split = (a, b, depth) => {
          if (b - a < 1 || isStraight(a, b)) {
            times.push(b);
          } else if (depth < 4) {
            split(a, (a + b) / 2, depth + 1);
            split((a + b) / 2, b, depth + 1);
          } else {
            for (const track of moving) {
              times.push(...jumpAt((t) => track.numberAt(t), a, b));
            }
            times.push(b);
          }
        };
        const ends = curveTo > curveFrom ? spread(curveFrom, curveTo, Math.ceil((curveTo - curveFrom) / 100)) : [];
        ends.push(to);
        for (const t of bounds)
          ends.push(t, Math.min(t + 0.01, to));
        let start = from;
        for (const end2 of ends.sort(byTime)) {
          end2 > start && split(start, end2, 0);
          start = end2;
        }
        return times.sort(byTime);
      };
      const getTween = (moving) => {
        let shared;
        for (const track of moving) {
          const tween = track.tween();
          if (!tween || shared && (Math.abs(tween[0] - shared[0]) > 1 || Math.abs(tween[1] - shared[1]) > 1)) {
            return;
          }
          shared = [
            tween[0],
            tween[1],
            !shared || tween[2] === shared[2] ? tween[2] : void 0
          ];
        }
        return shared;
      };
      const run = (moving, from, to, nativeEasing, options = { fill: "both" }, settled) => {
        const bounds = nativeEasing ? [] : moving.flatMap((track) => track.boundaries(from, to));
        const easing = nativeEasing || getEasing(moving, from, to, bounds);
        const times = easing ? [from, to] : sample(moving, from, to, bounds);
        const transform2 = times.map((t) => compose(t, settled));
        let keyframes2 = { transform: transform2 };
        if (!easing) {
          keyframes2.offset = times.map((t) => progress(from, to, t));
        }
        if (transform2.every((t) => t === transform2[0])) {
          commit(valuesAt(from, settled));
          keyframes2 = null;
        }
        return create(keyframes2, {
          ...options,
          duration: to - from,
          easing: easing || "linear"
        });
      };
      const wakeIn = (delay2) => {
        const at2 = time.now() + delay2;
        if (at2 < wakeAt) {
          clearTimeout(wake);
          wakeAt = at2;
          wake = setTimeout(() => {
            wakeAt = Infinity;
            group.schedule(false);
          }, delay2);
        }
      };
      const animate2 = (now2) => {
        let end2 = now2;
        let cycle = 0;
        let cycleStart = 0;
        const moving = [];
        const looping = [];
        const ends = /* @__PURE__ */ new Set();
        byKey.clear();
        built = /* @__PURE__ */ new Map();
        for (const track of tracks) {
          byKey.set(track.name, track);
          const [trackEnd, trackCycle] = track.timing();
          const isHeld = trackEnd === Infinity;
          built.set(track, [track.at(now2), track.speed, isHeld]);
          if (isHeld)
            continue;
          if (track.speed < 0)
            return;
          if (trackCycle) {
            if (cycle) {
              const phase = (trackEnd - cycleStart) / trackCycle;
              if (Math.abs(trackCycle - cycle) > 1 || Math.abs(phase - Math.round(phase)) * cycle > 1) {
                return;
              }
            } else {
              cycle = trackCycle;
              cycleStart = trackEnd;
            }
            looping.push(track);
          } else {
            ends.add(trackEnd);
          }
          moving.push(track);
          end2 = Math.max(end2, trackEnd);
        }
        statics = {};
        keys = transformPropOrder.filter((key) => {
          if (byKey.has(key))
            return true;
          const value = statics[key] = read(owner, key);
          return value !== void 0 && !isDefaultTransform(key, value);
        });
        stop(false);
        const tween = !cycle && getTween(moving);
        try {
          if (end2 > now2) {
            let easing;
            if (tween && tween[1] > now2) {
              const [from, to, ease2] = tween;
              if (from - now2 > buildAhead) {
                moving.forEach((track) => track.sync());
                wakeIn(buildAt = from - now2 - buildAhead);
                return true;
              }
              easing = typeof ease2 === "string" ? ease2 : ease2 ? trace(ease2, countSamples(from, to)) : getEasing(moving, from, to, []);
              easing && add(run(moving, from, to, easing, {
                fill: "both",
                endDelay: end2 - to
              }), from - now2, end2 - from);
            }
            easing || add(run(moving, now2, end2), 0, end2 - now2);
            ends.forEach((trackEnd) => trackEnd < end2 - 1 && add(create(null, { duration: trackEnd - now2 }), 0, trackEnd - now2));
          }
          if (cycle) {
            const from = cycleStart + Math.floor((end2 - cycleStart) / cycle) * cycle;
            add(run(looping, from, from + cycle, void 0, {
              iterations: Infinity,
              iterationStart: (end2 - from) / cycle,
              /**
               * It must not fill backwards over the finite part
               * that runs before it.
               */
              fill: "forwards"
            }, end2), end2 - now2);
          }
        } catch {
          return;
        }
        segments.length || stop();
        return true;
      };
      const retime = (now2, isSeek) => {
        let elapsed;
        let rate = 0;
        for (const track of tracks) {
          const state = built.get(track);
          if (!state)
            return false;
          const [builtTime, builtSpeed, wasHeld] = state;
          const trackTime = track.at(now2);
          const isHeld = track.timing()[0] === Infinity;
          if (wasHeld) {
            if (isHeld && (trackTime === builtTime || !segments.length)) {
              continue;
            }
            return false;
          }
          const trackElapsed = (trackTime - builtTime) / builtSpeed;
          const trackRate = isHeld ? 0 : track.speed / builtSpeed;
          if (elapsed === void 0) {
            elapsed = trackElapsed;
            rate = trackRate;
          } else if (Math.abs(trackElapsed - elapsed) > 1 || trackRate !== rate) {
            return false;
          }
        }
        if (elapsed === void 0)
          return true;
        if (!segments.length) {
          if (buildAt === void 0 || isSeek && rate)
            return false;
          if (rate) {
            const delay2 = (buildAt - elapsed) / rate;
            if (delay2 < 1)
              return false;
            wakeIn(delay2);
          }
          return true;
        }
        for (const { offset, end: end2, isDone } of segments) {
          const local = elapsed - offset;
          if (end2 < Infinity && (isDone ? local < end2 - 1 : local < 0 && (isSeek || offset <= 0) || local >= end2)) {
            return false;
          }
        }
        for (const { animation, offset, isDone } of segments) {
          if (isDone)
            continue;
          const local = elapsed - offset;
          if (rate && animation.updatePlaybackRate && animation.playState === "running" && Math.abs(Number(animation.currentTime) - local) < 20) {
            animation.playbackRate !== rate && animation.updatePlaybackRate(rate);
          } else if (rate) {
            animation.playbackRate !== rate && (animation.playbackRate = rate);
            animation.startTime = now2 - local / rate;
          } else {
            animation.startTime = null;
            animation.currentTime = local;
          }
        }
        return true;
      };
      const end = () => {
        if (tracks.size)
          return false;
        isEnded = true;
        getGroup(element) === group && transformGroups.delete(element);
        group.isJS || stop();
        return true;
      };
      const build = () => {
        const now2 = time.now();
        if (!group.isJS) {
          group.isFinishing = true;
          tracks.forEach((track) => {
            const [trackEnd, trackCycle] = track.timing();
            if (track.state === "running" && track.speed > 0 && !trackCycle && trackEnd <= now2 + 1) {
              track.complete();
              statics[track.name] = read(owner, track.name);
              built.has(track) || (needsBuild = true);
            }
          });
          group.isFinishing = false;
        }
        isScheduled2 = false;
        if (isEnded)
          return;
        tracks.forEach((track) => hasEnded(track) && tracks.delete(track));
        if (end())
          return;
        for (const track of tracks) {
          if (!track.canAccelerate)
            return group.demote(true);
        }
        if (group.isJS) {
          group.isJS = false;
          needsBuild = true;
          tracks.forEach((track) => track.stopJS());
        }
        const shouldBuild = needsBuild;
        const churned = hasChurned;
        needsBuild = hasChurned = false;
        if (shouldBuild || !retime(now2, churned)) {
          if (churned) {
            if (now2 - lastChurn < churnWindow)
              return group.demote();
            lastChurn = now2;
          }
          if (!animate2(now2))
            return group.demote();
        } else if (buildAt !== void 0 && !churned) {
          return;
        }
        tracks.forEach((track) => track.timing()[0] === Infinity && track.sync());
      };
      const group = {
        tracks,
        isJS: false,
        isFinishing: false,
        schedule(build_, isChurn) {
          if (isEnded)
            return;
          needsBuild || (needsBuild = build_);
          hasChurned || (hasChurned = !!isChurn);
          if (!isScheduled2) {
            isScheduled2 = true;
            frameData.isProcessing ? frame.render(build, false, true) : buildSoon(build);
          }
        },
        /**
         * End the group now, rather than when it next builds, so the
         * element's transform is the caller's again as soon as its last
         * animation is stopped.
         */
        release(track) {
          hasEnded(track) && tracks.delete(track);
          end() || group.schedule(true);
        },
        /**
         * An outside write. Rebuild once, but if it keeps happening, move
         * to the main thread.
         */
        check() {
          if (group.isJS)
            return;
          for (const key in statics) {
            if (read(owner, key) !== statics[key] && !has(key)) {
              return group.schedule(true, true);
            }
          }
        },
        demote(canReturn) {
          if (group.isJS || isEnded)
            return;
          tracks.forEach((track) => {
            track.isAccelerated() && track.sync();
            canReturn || (track.canAccelerate = false);
          });
          group.isJS = true;
          built = /* @__PURE__ */ new Map();
          stop();
          tracks.forEach((track) => track.state === "running" && track.js?.start());
          return true;
        }
      };
      transformGroups.set(element, group);
      return group;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
    var AsyncMotionValueAnimation = class extends WithPromise {
      constructor(options) {
        super();
        this.stop = () => {
          if (this._animation) {
            this._animation.stop();
            this.stopTimeline?.();
          }
          this.keyframeResolver?.cancel();
        };
        this.createdAt = time.now();
        const { keyframes: keyframes2, name, motionValue: motionValue2, element } = options;
        const optionsWithDefaults = options;
        optionsWithDefaults.autoplay ?? (optionsWithDefaults.autoplay = true);
        optionsWithDefaults.delay ?? (optionsWithDefaults.delay = 0);
        optionsWithDefaults.type ?? (optionsWithDefaults.type = "keyframes");
        optionsWithDefaults.repeat ?? (optionsWithDefaults.repeat = 0);
        optionsWithDefaults.repeatDelay ?? (optionsWithDefaults.repeatDelay = 0);
        optionsWithDefaults.repeatType ?? (optionsWithDefaults.repeatType = "loop");
        const KeyframeResolver$1 = element?.KeyframeResolver || KeyframeResolver;
        this.keyframeResolver = new KeyframeResolver$1(keyframes2, (resolvedKeyframes, finalKeyframe, forced) => this.onKeyframesResolved(resolvedKeyframes, finalKeyframe, optionsWithDefaults, !forced), name, motionValue2, element);
        this.keyframeResolver?.scheduleResolve();
      }
      onKeyframesResolved(keyframes2, finalKeyframe, options, sync) {
        this.keyframeResolver = void 0;
        const { name, type, velocity, delay: delay2, isHandoff, onUpdate } = options;
        this.resolvedAt = time.now();
        const canAnimateValue = canAnimate(keyframes2, name, type, velocity);
        if (!canAnimateValue) {
          if (MotionGlobalConfig.instantAnimations || !delay2) {
            onUpdate?.(getFinalKeyframe(keyframes2, options, finalKeyframe));
          }
          keyframes2[0] = keyframes2[keyframes2.length - 1];
          makeAnimationInstant(options);
          options.repeat = 0;
        }
        const { onComplete } = options;
        options.finalKeyframe = finalKeyframe;
        options.keyframes = keyframes2;
        options.onComplete = () => {
          onComplete?.();
          this.notifyFinished();
        };
        const useWaapi = canAnimateValue && !isHandoff && supportsBrowserAnimation(options);
        const isGroupedTransform = !useWaapi && canGroupTransform(options);
        if (sync && (useWaapi || isGroupedTransform || this.resolvedAt !== this.createdAt)) {
          options.startTime ?? (options.startTime = resolveStartTime(this.createdAt, this.resolvedAt));
        }
        let animation;
        if (useWaapi) {
          options.element = options.motionValue?.owner?.current;
          try {
            animation = new NativeAnimationExtended(options);
          } catch {
            animation = new JSAnimation(options);
          }
        } else if (isGroupedTransform) {
          animation = new TransformAnimation(options);
        } else {
          animation = new JSAnimation(options);
        }
        if (this.pendingTimeline) {
          this.stopTimeline = animation.attachTimeline(this.pendingTimeline);
          this.pendingTimeline = void 0;
        }
        this._animation = animation;
      }
      get finished() {
        return this._animation ? this._animation.finished : super.finished;
      }
      then(onResolve, _onReject) {
        return this.finished.finally(onResolve).then(() => {
        });
      }
      /**
       * The value now, if the animation runs on the compositor.
       */
      liveValue() {
        return this._animation?.liveValue?.();
      }
      get animation() {
        if (!this._animation) {
          this.keyframeResolver?.resume();
          flushKeyframeResolvers();
        }
        return this._animation;
      }
      get duration() {
        return this.animation.duration;
      }
      get iterationDuration() {
        return this.animation.iterationDuration;
      }
      get time() {
        return this.animation.time;
      }
      set time(newTime) {
        this.animation.time = newTime;
      }
      get speed() {
        return this.animation.speed;
      }
      get state() {
        return this.animation.state;
      }
      set speed(newSpeed) {
        this.animation.speed = newSpeed;
      }
      get startTime() {
        return this.animation.startTime;
      }
      attachTimeline(timeline) {
        if (this._animation) {
          this.stopTimeline = this.animation.attachTimeline(timeline);
        } else {
          this.pendingTimeline = timeline;
        }
        return () => this.stop();
      }
      play() {
        this.animation.play();
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.complete();
      }
      cancel() {
        this._animation?.cancel();
        this.keyframeResolver?.cancel();
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
    var GroupAnimation = class {
      constructor(animations2) {
        this.stop = () => {
          for (const animation of this.animations)
            animation.stop();
        };
        this.animations = animations2.filter(Boolean);
      }
      get finished() {
        return Promise.all(this.animations.map((animation) => animation.finished));
      }
      /**
       * TODO: Filter out cancelled or stopped animations before returning
       */
      getAll(propName) {
        return this.animations[0][propName];
      }
      attachTimeline(timeline) {
        const subscriptions = this.animations.map((animation) => animation.attachTimeline(timeline));
        return () => {
          subscriptions.forEach((cancel, i) => {
            cancel && cancel();
            this.animations[i].stop();
          });
        };
      }
      get time() {
        return this.getAll("time");
      }
      /**
       * Setters and methods name the property directly, rather than through
       * a shared helper, so each call site stays monomorphic. Sequences
       * call these on every animation, many times a second.
       */
      set time(time2) {
        for (const animation of this.animations)
          animation.time = time2;
      }
      get speed() {
        return this.getAll("speed");
      }
      set speed(speed) {
        for (const animation of this.animations)
          animation.speed = speed;
      }
      get state() {
        return this.getAll("state");
      }
      get startTime() {
        return this.getAll("startTime");
      }
      get duration() {
        return getMax(this.animations, "duration");
      }
      get iterationDuration() {
        return getMax(this.animations, "iterationDuration");
      }
      play() {
        for (const animation of this.animations)
          animation.play();
      }
      pause() {
        for (const animation of this.animations)
          animation.pause();
      }
      cancel() {
        for (const animation of this.animations)
          animation.cancel();
      }
      complete() {
        for (const animation of this.animations)
          animation.complete();
      }
    };
    function getMax(animations2, propName) {
      let max = 0;
      for (let i = 0; i < animations2.length; i++) {
        const value = animations2[i][propName];
        if (value !== null && value > max) {
          max = value;
        }
      }
      return max;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
    var GroupAnimationWithThen = class extends GroupAnimation {
      then(onResolve, _onReject) {
        return this.finished.finally(onResolve).then(() => {
        });
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
    function calcChildStagger(children, child, delayChildren, staggerChildren = 0, staggerDirection = 1) {
      const index = Array.from(children).sort((a, b) => a.sortNodePosition(b)).indexOf(child);
      const numChildren = children.size;
      const maxStaggerDuration = (numChildren - 1) * staggerChildren;
      const delayIsFunction = typeof delayChildren === "function";
      return delayIsFunction ? delayChildren(index, numChildren) : staggerDirection === 1 ? index * staggerChildren : maxStaggerDuration - index * staggerChildren;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/index.mjs
    var MAX_VELOCITY_DELTA = 30;
    var isFloat = (value) => {
      return !isNaN(parseFloat(value));
    };
    var collectMotionValues = {
      current: void 0
    };
    var MotionValue = class {
      /**
       * @param init - The initiating value
       * @param config - Optional configuration options
       *
       * -  `transformer`: A function to transform incoming values with.
       */
      constructor(init, options = {}) {
        this.canTrackVelocity = null;
        this.events = {};
        this.updateAndNotify = (v) => {
          const currentTime = time.now();
          if (this.updatedAt !== currentTime) {
            this.setPrevFrameValue();
          }
          this.prev = this.current;
          this.setCurrent(v);
          if (this.current !== this.prev) {
            this.dirty();
            if (this.dependents) {
              for (const dependent of this.dependents) {
                dependent.dirty();
              }
            }
          }
        };
        this.hasAnimated = false;
        this.setCurrent(init);
        this.owner = options.owner;
      }
      setCurrent(current) {
        this.current = current;
        this.updatedAt = time.now();
        if (this.canTrackVelocity === null && current !== void 0) {
          this.canTrackVelocity = isFloat(this.current);
        }
      }
      setPrevFrameValue(prevFrameValue = this.current) {
        this.prevFrameValue = prevFrameValue;
        this.prevUpdatedAt = this.updatedAt;
      }
      /**
       * Adds a function that will be notified when the `MotionValue` is updated.
       *
       * It returns a function that, when called, will cancel the subscription.
       *
       * When calling `onChange` inside a React component, it should be wrapped with the
       * `useEffect` hook. As it returns an unsubscribe function, this should be returned
       * from the `useEffect` function to ensure you don't add duplicate subscribers..
       *
       * ```jsx
       * export const MyComponent = () => {
       *   const x = useMotionValue(0)
       *   const y = useMotionValue(0)
       *   const opacity = useMotionValue(1)
       *
       *   useEffect(() => {
       *     function updateOpacity() {
       *       const maxXY = Math.max(x.get(), y.get())
       *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
       *       opacity.set(newOpacity)
       *     }
       *
       *     const unsubscribeX = x.on("change", updateOpacity)
       *     const unsubscribeY = y.on("change", updateOpacity)
       *
       *     return () => {
       *       unsubscribeX()
       *       unsubscribeY()
       *     }
       *   }, [])
       *
       *   return <motion.div style={{ x }} />
       * }
       * ```
       *
       * @param subscriber - A function that receives the latest value.
       * @returns A function that, when called, will cancel this subscription.
       *
       * @deprecated
       */
      onChange(subscription) {
        if (false) {
          warnOnce(false, `value.onChange(callback) is deprecated. Switch to value.on("change", callback).`);
        }
        return this.on("change", subscription);
      }
      on(eventName, callback) {
        var _a;
        if (eventName === "change")
          return this.onChangeSubscribe(callback);
        return ((_a = this.events)[eventName] || (_a[eventName] = new SubscriptionManager())).add(callback);
      }
      onChangeSubscribe(callback) {
        const { events } = this;
        if (!events.change && !this.changeSubscriber) {
          this.changeSubscriber = callback;
        } else {
          if (!events.change) {
            events.change = new SubscriptionManager();
            events.change.add(this.changeSubscriber);
            this.changeSubscriber = void 0;
          }
          events.change.add(callback);
        }
        return () => {
          if (this.changeSubscriber === callback) {
            this.changeSubscriber = void 0;
          } else {
            events.change?.remove(callback);
          }
          this.stopIfUnobserved();
        };
      }
      /**
       * If we have no more change listeners by the start
       * of the next frame, stop active animations.
       */
      stopIfUnobserved() {
        frame.read(() => {
          if (!this.changeSubscriber && !this.events.change?.getSize()) {
            this.stop();
          }
        });
      }
      clearListeners() {
        this.changeSubscriber = void 0;
        for (const eventManagers in this.events) {
          this.events[eventManagers].clear();
        }
      }
      /**
       * Attaches a passive effect to the `MotionValue`.
       */
      attach(passiveEffect, stopPassiveEffect) {
        this.passiveEffect = passiveEffect;
        this.stopPassiveEffect = stopPassiveEffect;
      }
      /**
       * Sets the state of the `MotionValue`.
       *
       * @remarks
       *
       * ```jsx
       * const x = useMotionValue(0)
       * x.set(10)
       * ```
       *
       * @param latest - Latest value to set.
       * @param render - Whether to notify render subscribers. Defaults to `true`
       *
       * @public
       */
      set(v) {
        this.passiveEffect ? this.passiveEffect(v, this.updateAndNotify) : this.updateAndNotify(v);
      }
      setWithVelocity(prev, current, delta) {
        this.set(current);
        this.prev = void 0;
        this.prevFrameValue = prev;
        this.prevUpdatedAt = this.updatedAt - delta;
      }
      /**
       * Set the state of the `MotionValue`, stopping any active animations,
       * effects, and resets velocity to `0`.
       */
      jump(v, endAnimation = true) {
        if (endAnimation) {
          this.updatedAt = time.now();
          this.stop();
        }
        this.updateAndNotify(v);
        this.prev = v;
        this.prevUpdatedAt = this.prevFrameValue = void 0;
        this.stopPassiveEffect?.();
      }
      dirty() {
        const { current, changeSubscriber } = this;
        if (changeSubscriber) {
          changeSubscriber(current);
        } else {
          this.events.change?.notify(current);
        }
      }
      addDependent(dependent) {
        (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(dependent);
      }
      removeDependent(dependent) {
        this.dependents?.delete(dependent);
      }
      /**
       * Returns the latest state of `MotionValue`
       *
       * @returns - The latest state of `MotionValue`
       *
       * @public
       */
      get() {
        collectMotionValues.current?.push(this);
        const sampled = this.animation?.liveValue?.();
        return sampled === void 0 ? this.current : sampled;
      }
      /**
       * The value as last set. Unlike get(), this doesn't read an animation
       * running on the compositor, which renders the value itself.
       */
      getCurrent() {
        return this.current;
      }
      /**
       * @public
       */
      getPrevious() {
        return this.prev;
      }
      /**
       * Returns the latest velocity of `MotionValue`
       *
       * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
       *
       * @public
       */
      getVelocity() {
        const currentTime = time.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || currentTime - this.updatedAt > MAX_VELOCITY_DELTA) {
          return 0;
        }
        const delta = Math.min(this.updatedAt - this.prevUpdatedAt, MAX_VELOCITY_DELTA);
        return velocityPerSecond(parseFloat(this.current) - parseFloat(this.prevFrameValue), delta);
      }
      /**
       * Registers a new animation to control this `MotionValue`. Only one
       * animation can drive a `MotionValue` at one time.
       *
       * ```jsx
       * value.start()
       * ```
       *
       * @param animation - A function that starts the provided animation
       */
      start(startAnimation) {
        return new Promise((resolve) => this.run(startAnimation, resolve));
      }
      /**
       * As start(), without making a promise, for animations started
       * internally, which complete through their own controls.
       */
      run(startAnimation, onComplete) {
        this.stop();
        this.hasAnimated = true;
        let isComplete = false;
        let animation;
        animation = startAnimation(() => {
          isComplete = true;
          this.events.animationComplete?.notify();
          if (this.animation === animation)
            this.animation = void 0;
          onComplete?.();
        });
        if (!isComplete)
          this.animation = animation;
        this.events.animationStart?.notify();
      }
      /**
       * Stop the currently active animation.
       *
       * @public
       */
      stop() {
        if (this.animation) {
          this.animation.stop();
          this.events.animationCancel?.notify();
        }
        this.animation = void 0;
      }
      /**
       * Returns `true` if this value is currently animating.
       *
       * @public
       */
      isAnimating() {
        return !!this.animation;
      }
      /**
       * Destroy and clean up subscribers to this `MotionValue`.
       *
       * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
       * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
       * created a `MotionValue` via the `motionValue` function.
       *
       * @public
       */
      destroy() {
        this.dependents?.clear();
        this.events.destroy?.notify();
        this.clearListeners();
        this.stop();
        this.stopPassiveEffect?.();
      }
    };
    function motionValue(init, options) {
      return new MotionValue(init, options);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
    function resolveTransition(transition2, parentTransition) {
      if (transition2?.inherit && parentTransition) {
        const { inherit: _, ...rest } = transition2;
        return { ...parentTransition, ...rest };
      }
      return transition2;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
    function getValueTransition(transition2, key) {
      const valueTransition = transition2?.[key] ?? transition2?.["default"] ?? transition2;
      if (valueTransition !== transition2) {
        return resolveTransition(valueTransition, transition2);
      }
      return valueTransition;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
    var underDampedSpring = {
      type: "spring",
      stiffness: 500,
      damping: 25,
      restSpeed: 10
    };
    var criticallyDampedSpring = (target) => ({
      type: "spring",
      stiffness: 550,
      damping: target === 0 ? 2 * Math.sqrt(550) : 30,
      restSpeed: 10
    });
    var keyframesTransition = {
      type: "keyframes",
      duration: 0.8
    };
    var ease = {
      type: "keyframes",
      ease: [0.25, 0.1, 0.35, 1],
      duration: 0.3
    };
    var getDefaultTransition = (valueKey, { keyframes: keyframes2 }) => {
      if (keyframes2.length > 2) {
        return keyframesTransition;
      } else if (transformProps.has(valueKey)) {
        return valueKey.startsWith("scale") ? criticallyDampedSpring(keyframes2[1]) : underDampedSpring;
      }
      return ease;
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
    var orchestrationKeys = /* @__PURE__ */ new Set([
      "when",
      "delay",
      "delayChildren",
      "staggerChildren",
      "staggerDirection",
      "repeat",
      "repeatType",
      "repeatDelay",
      "from",
      "elapsed",
      "out",
      "mixer"
    ]);
    function isTransitionDefined(transition2) {
      for (const key in transition2) {
        if (!orchestrationKeys.has(key))
          return true;
      }
      return false;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
    var animateMotionValue = (name, value, target, transition2 = {}, element, isHandoff) => (onComplete) => {
      const valueTransition = getValueTransition(transition2, name) || {};
      const delay2 = valueTransition.delay || transition2.delay || 0;
      let { elapsed = 0 } = transition2;
      elapsed = elapsed - secondsToMilliseconds(delay2);
      const options = {
        keyframes: Array.isArray(target) ? target : [null, target],
        ease: "easeOut",
        velocity: value.getVelocity(),
        ...valueTransition,
        delay: -elapsed,
        onUpdate: (v) => {
          value.set(v);
          valueTransition.onUpdate && valueTransition.onUpdate(v);
        },
        onComplete: () => {
          onComplete();
          valueTransition.onComplete && valueTransition.onComplete();
        },
        name,
        motionValue: value,
        element: isHandoff ? void 0 : element,
        hasOnUpdate: !!valueTransition.onUpdate
      };
      if (!isTransitionDefined(valueTransition)) {
        Object.assign(options, getDefaultTransition(name, options));
      }
      options.duration && (options.duration = secondsToMilliseconds(options.duration));
      options.repeatDelay && (options.repeatDelay = secondsToMilliseconds(options.repeatDelay));
      if (options.from !== void 0) {
        options.keyframes[0] = options.from;
      }
      let shouldSkip = false;
      if (options.type === false || options.duration === 0 && !options.repeatDelay) {
        makeAnimationInstant(options);
        if (options.delay === 0) {
          shouldSkip = true;
        }
      }
      if (MotionGlobalConfig.instantAnimations || MotionGlobalConfig.skipAnimations || element?.shouldSkipAnimations || valueTransition.skipAnimations) {
        shouldSkip = true;
        makeAnimationInstant(options);
        options.delay = 0;
      }
      options.allowFlatten = !valueTransition.type && !valueTransition.ease;
      if (shouldSkip && !isHandoff && value.get() !== void 0) {
        const finalKeyframe = getFinalKeyframe(options.keyframes, valueTransition);
        if (finalKeyframe !== void 0) {
          frame.update(() => {
            options.onUpdate(finalKeyframe);
            options.onComplete();
          });
          return;
        }
      }
      return valueTransition.isSync ? new JSAnimation(options) : new AsyncMotionValueAnimation(options);
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
    var splitCSSVariableRegex = (
      // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
      /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
    );
    function parseCSSVariable(current) {
      const match = splitCSSVariableRegex.exec(current);
      if (!match)
        return [,];
      const [, token1, token2, fallback] = match;
      return [`--${token1 ?? token2}`, fallback];
    }
    function getVariableValue(current, element, depth = 1) {
      const [token, fallback] = parseCSSVariable(current);
      if (!token)
        return;
      const resolved = window.getComputedStyle(element).getPropertyValue(token);
      if (resolved) {
        const trimmed = resolved.trim();
        return isNumericalString(trimmed) ? parseFloat(trimmed) : trimmed;
      }
      return isCSSVariableToken(fallback) ? getVariableValue(fallback, element, depth + 1) : fallback;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
    function getValueState(visualElement) {
      const state = [{}, {}];
      visualElement?.values.forEach((value, key) => {
        state[0][key] = value.get();
        state[1][key] = value.getVelocity();
      });
      return state;
    }
    function resolveVariantFromProps(props, definition, custom, visualElement) {
      const resolveFunction = (def) => typeof def === "function" ? def(custom !== void 0 ? custom : props.custom, ...getValueState(visualElement)) : def;
      definition = resolveFunction(definition);
      if (typeof definition === "string") {
        definition = props.variants && props.variants[definition];
      }
      return resolveFunction(definition);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
    function resolveVariant(visualElement, definition, custom) {
      return resolveVariantFromProps(visualElement.getProps(), definition, custom, visualElement);
    }
    var getTypeCustom = (visualElement, type) => type === "exit" ? visualElement.presenceContext?.custom : void 0;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
    var positionalKeys = /* @__PURE__ */ new Set([
      "width",
      "height",
      "top",
      "left",
      "right",
      "bottom",
      ...transformPropOrder
    ]);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs
    var isKeyframesTarget = (v) => {
      return Array.isArray(v);
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/setters.mjs
    function setMotionValue(visualElement, key, value) {
      if (visualElement.hasValue(key)) {
        visualElement.getValue(key).set(value);
      } else {
        visualElement.addValue(key, motionValue(value));
      }
    }
    function resolveFinalValueInKeyframes(v) {
      return isKeyframesTarget(v) ? v[v.length - 1] || 0 : v;
    }
    function setTarget(visualElement, definition) {
      const resolved = resolveVariant(visualElement, definition);
      let { transitionEnd = {}, transition: transition2 = {}, ...target } = resolved || {};
      target = { ...target, ...transitionEnd };
      for (const key in target) {
        const value = resolveFinalValueInKeyframes(target[key]);
        setMotionValue(visualElement, key, value);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
    var isMotionValue = (value) => Boolean(value && value.getVelocity);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/is.mjs
    function isWillChangeMotionValue(value) {
      return Boolean(isMotionValue(value) && value.add);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
    function addValueToWillChange(visualElement, key) {
      const willChange = visualElement.getValue("willChange");
      if (isWillChangeMotionValue(willChange)) {
        return willChange.add(key);
      } else if (!willChange && MotionGlobalConfig.WillChange) {
        const newWillChange = new MotionGlobalConfig.WillChange("auto");
        visualElement.addValue("willChange", newWillChange);
        newWillChange.add(key);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/data-id.mjs
    var optimizedAppearDataAttribute = "data-framer-appear-id";

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
    function getOptimisedAppearId(visualElement) {
      return visualElement.props[optimizedAppearDataAttribute];
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
    var isBrowser2 = typeof window !== "undefined";
    function shouldBlockAnimation({ protectedKeys, needsAnimating }, key) {
      const shouldBlock = key in protectedKeys && !needsAnimating[key];
      needsAnimating[key] = false;
      return shouldBlock;
    }
    function animateTarget(visualElement, targetAndTransition, { delay: delay2 = 0, transitionOverride, type } = {}) {
      let { transition: transition2, transitionEnd, ...target } = targetAndTransition;
      const defaultTransition = visualElement.getDefaultTransition();
      transition2 = transition2 ? resolveTransition(transition2, defaultTransition) : defaultTransition;
      const reduceMotion = transition2?.reduceMotion;
      const skipAnimations = transition2?.skipAnimations;
      if (transitionOverride)
        transition2 = transitionOverride;
      const animations2 = [];
      const animationTypeState = type && visualElement.animationState?.getState()[type];
      const path = transition2?.path;
      if (path) {
        path.animateValues ? path.animateValues((key) => visualElement.getValue(key, visualElement.latestValues[key] ?? 0), target, transition2, delay2, animations2) : path.animateVisualElement?.(visualElement, target, transition2, delay2, animations2);
      }
      for (const key in target) {
        const value = visualElement.getValue(key, visualElement.latestValues[key] ?? null);
        const valueTarget = target[key];
        if (valueTarget === void 0 || animationTypeState && shouldBlockAnimation(animationTypeState, key)) {
          continue;
        }
        const valueTransition = {
          delay: delay2,
          ...getValueTransition(animationTypeState?.out[key] || transition2 || {}, key)
        };
        if (skipAnimations)
          valueTransition.skipAnimations = true;
        const currentValue = value.get();
        if (currentValue !== void 0 && !value.isAnimating() && !Array.isArray(valueTarget) && valueTarget === currentValue && !valueTransition.velocity) {
          frame.update(() => value.set(valueTarget));
          continue;
        }
        let isHandoff = false;
        if (isBrowser2 && window.MotionHandoffAnimation) {
          const appearId = getOptimisedAppearId(visualElement);
          if (appearId) {
            const startTime = window.MotionHandoffAnimation(appearId, key, frame);
            if (startTime !== null) {
              valueTransition.startTime = startTime;
              isHandoff = true;
            }
          }
        }
        addValueToWillChange(visualElement, key);
        const shouldReduceMotion = reduceMotion ?? visualElement.shouldReduceMotion;
        value.run(animateMotionValue(key, value, valueTarget, shouldReduceMotion && positionalKeys.has(key) ? { type: false } : valueTransition, visualElement, isHandoff));
        const animation = value.animation;
        if (animation) {
          animations2.push(animation);
        }
      }
      if (transitionEnd) {
        const applyTransitionEnd = () => frame.update(() => {
          transitionEnd && setTarget(visualElement, transitionEnd);
        });
        if (animations2.length) {
          Promise.all(animations2).then(applyTransitionEnd);
        } else {
          applyTransitionEnd();
        }
      }
      return animations2;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
    function animateVariant(visualElement, variant, options = {}) {
      const resolved = resolveVariant(visualElement, variant, getTypeCustom(visualElement, options.type));
      const transition2 = options.transitionOverride || (resolved?.transition ?? (visualElement.getDefaultTransition() || {}));
      const getAnimation = () => Promise.all(resolved ? animateTarget(visualElement, resolved, options) : []);
      const getChildAnimations = (delay2 = 0) => {
        const { variantChildren } = visualElement;
        const { delayChildren = 0, staggerChildren, staggerDirection } = transition2;
        const animations2 = [];
        variantChildren?.forEach((child) => {
          child.notify("AnimationStart", variant);
          animations2.push(animateVariant(child, variant, {
            ...options,
            delay: delay2 + (typeof delayChildren === "function" ? 0 : delayChildren) + calcChildStagger(variantChildren, child, delayChildren, staggerChildren, staggerDirection)
          }).then(() => child.notify("AnimationComplete", variant)));
        });
        return Promise.all(animations2);
      };
      const { when } = transition2;
      return when ? when === "beforeChildren" ? getAnimation().then(() => getChildAnimations()) : getChildAnimations().then(getAnimation) : Promise.all([getAnimation(), getChildAnimations(options.delay)]);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
    function animateVisualElement(visualElement, definition, options = {}) {
      visualElement.notify("AnimationStart", definition);
      const animation = Array.isArray(definition) ? Promise.all(definition.map((variant) => animateVariant(visualElement, variant, options))) : typeof definition === "string" ? animateVariant(visualElement, definition, options) : Promise.all(animateTarget(visualElement, resolveVariant(visualElement, definition, options.custom), options));
      return animation.then(() => {
        visualElement.notify("AnimationComplete", definition);
      });
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/auto.mjs
    var auto = {
      test: (v) => v === "auto",
      parse: (v) => v
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/test.mjs
    var testValueType = (v) => (type) => type.test(v);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/types/dimensions.mjs
    var dimensionValueTypes = [number, px, percent, degrees, vw, vh, auto];
    var findDimensionValueType = (v) => dimensionValueTypes.find(testValueType(v));

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
    function isNone(value) {
      if (typeof value === "number") {
        return value === 0;
      } else if (value !== null) {
        return value === "none" || value === "0" || isZeroValueString(value);
      } else {
        return true;
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
    var invalidTemplates = /* @__PURE__ */ new Set(["auto", "none", "0"]);
    function makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name) {
      let i = 0;
      let animatableTemplate = void 0;
      while (i < unresolvedKeyframes.length && !animatableTemplate) {
        const keyframe = unresolvedKeyframes[i];
        if (typeof keyframe === "string" && !invalidTemplates.has(keyframe) && hasComplexValues(keyframe)) {
          animatableTemplate = unresolvedKeyframes[i];
        }
        i++;
      }
      if (animatableTemplate && name) {
        for (const noneIndex of noneKeyframeIndexes) {
          if (unresolvedKeyframes[noneIndex] === animatableTemplate)
            continue;
          unresolvedKeyframes[noneIndex] = getAnimatableNone2(name, animatableTemplate);
        }
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
    var DOMKeyframesResolver = class extends KeyframeResolver {
      /**
       * Passes isAsync to the base constructor rather than setting it as a
       * class field, which would compile to a constructor that spreads
       * `arguments` into super(). That spread is slow in the interpreter,
       * and animate() constructs one resolver per value.
       */
      constructor(unresolvedKeyframes, onComplete, name, motionValue2, element) {
        super(unresolvedKeyframes, onComplete, name, motionValue2, element, true);
      }
      /**
       * Keyframes that don't need reading from the DOM, or measuring,
       * resolve straight away rather than in the frame loop's batched read.
       */
      scheduleResolve() {
        if (this.canReadNow()) {
          this.readKeyframes();
          if (!this.needsMeasurement)
            return this.complete();
        }
        super.scheduleResolve();
      }
      canReadNow() {
        const { unresolvedKeyframes, element, motionValue: motionValue2 } = this;
        const origin = unresolvedKeyframes[0] ?? motionValue2?.get();
        if (!element?.current || origin === void 0)
          return false;
        for (let i = 0; i < unresolvedKeyframes.length; i++) {
          if (containsCSSVariable(i ? unresolvedKeyframes[i] : origin)) {
            return false;
          }
        }
        return true;
      }
      readKeyframes() {
        const { unresolvedKeyframes, element, name } = this;
        if (!element?.current)
          return;
        super.readKeyframes();
        for (let i = 0; i < unresolvedKeyframes.length; i++) {
          let keyframe = unresolvedKeyframes[i];
          if (typeof keyframe === "string") {
            keyframe = keyframe.trim();
            if (isCSSVariableToken(keyframe)) {
              const resolved = getVariableValue(keyframe, element.current);
              if (resolved !== void 0) {
                unresolvedKeyframes[i] = resolved;
              }
              if (i === unresolvedKeyframes.length - 1) {
                this.finalKeyframe = keyframe;
              }
            }
          }
        }
        this.resolveNoneKeyframes();
        if (!positionalKeys.has(name) || unresolvedKeyframes.length !== 2) {
          return;
        }
        const [origin, target] = unresolvedKeyframes;
        if (typeof origin === "number" && typeof target === "number")
          return;
        const originType = findDimensionValueType(origin);
        const targetType = findDimensionValueType(target);
        const originHasVar = containsCSSVariable(origin);
        const targetHasVar = containsCSSVariable(target);
        if (originHasVar !== targetHasVar && positionalValues[name]) {
          this.needsMeasurement = true;
          return;
        }
        if (originType === targetType)
          return;
        if (isNumOrPxType(originType) && isNumOrPxType(targetType)) {
          for (let i = 0; i < unresolvedKeyframes.length; i++) {
            const value = unresolvedKeyframes[i];
            if (typeof value === "string") {
              unresolvedKeyframes[i] = parseFloat(value);
            }
          }
        } else if (positionalValues[name]) {
          this.needsMeasurement = true;
        }
      }
      resolveNoneKeyframes() {
        const { unresolvedKeyframes, name } = this;
        const noneKeyframeIndexes = [];
        for (let i = 0; i < unresolvedKeyframes.length; i++) {
          if (unresolvedKeyframes[i] === null || isNone(unresolvedKeyframes[i])) {
            noneKeyframeIndexes.push(i);
          }
        }
        if (noneKeyframeIndexes.length) {
          makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name);
        }
      }
      measure() {
        const { element, name } = this;
        return positionalValues[name](window.getComputedStyle(element.current), () => element.measureViewportBox());
      }
      measureInitialState() {
        const { element, unresolvedKeyframes, name } = this;
        if (!element?.current)
          return;
        if (name === "height")
          this.suspendedScrollY = window.pageYOffset;
        this.measuredOrigin = this.measure();
        unresolvedKeyframes[0] = this.measuredOrigin;
        const measureKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
        if (measureKeyframe !== void 0) {
          this.motionValue?.jump(measureKeyframe, false);
        }
      }
      measureEndState() {
        const { element, unresolvedKeyframes } = this;
        if (!element?.current)
          return;
        this.motionValue?.jump(this.measuredOrigin, false);
        const finalKeyframeIndex = unresolvedKeyframes.length - 1;
        const finalKeyframe = unresolvedKeyframes[finalKeyframeIndex];
        unresolvedKeyframes[finalKeyframeIndex] = this.measure();
        if (finalKeyframe !== null && this.finalKeyframe === void 0) {
          this.finalKeyframe = finalKeyframe;
        }
        this.resolveNoneKeyframes();
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/border-radius.mjs
    var cornerRadiusProps = [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomRightRadius",
      "borderBottomLeftRadius"
    ];

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/animate/effects.mjs
    var effects = [];
    function addEffect(effect) {
      removeEffect(effect);
      effects.unshift(effect);
    }
    function removeEffect(effect) {
      removeItem(effects, effect);
    }
    function findEffect(subject) {
      return effects.find((effect) => effect.test(subject));
    }
    function animateValues(getValue, keyframes2, transition2 = {}, element) {
      const animations2 = [];
      const { velocity, path } = transition2;
      const reduceMotion = transition2.reduceMotion ?? element?.shouldReduceMotion;
      if (path?.animateValues && element) {
        keyframes2 = { ...keyframes2 };
        path.animateValues(getValue, keyframes2, transition2, 0, animations2);
      }
      for (const key in keyframes2) {
        if (key === "transition" || key === "transitionEnd")
          continue;
        const target = keyframes2[key];
        if (target === void 0)
          continue;
        const value = getValue(key);
        const current = value.get();
        if (current !== void 0 && !value.isAnimating() && !Array.isArray(target) && target === current && !velocity) {
          frame.update(() => value.set(target));
          continue;
        }
        value.run(animateMotionValue(key, value, target, reduceMotion && positionalKeys.has(key) ? { type: false } : transition2, element));
        value.animation && animations2.push(value.animation);
      }
      const { transitionEnd } = keyframes2;
      if (transitionEnd) {
        const applyTransitionEnd = () => frame.update(() => {
          for (const key in transitionEnd) {
            getValue(key).set(transitionEnd[key]);
          }
        });
        animations2.length ? Promise.all(animations2).then(applyTransitionEnd) : applyTransitionEnd();
      }
      return animations2;
    }
    function animateEffectSubject(effect, subject, keyframes2, transition2, element) {
      let created;
      let isBound = false;
      const animations2 = animateValues((key) => {
        let value = created?.[key] ?? effect.get(subject, key);
        if (!value) {
          let initial;
          if (!element) {
            const target = keyframes2[key];
            initial = firstKeyframe(target) ?? effect.read(subject, key, target);
          }
          value = motionValue(initial, { owner: element });
          isBound ? effect(subject, { [key]: value }) : (created || (created = {}))[key] = value;
        }
        return value;
      }, keyframes2, transition2, element);
      isBound = true;
      created && effect(subject, created);
      return animations2;
    }
    function firstKeyframe(target) {
      const first = Array.isArray(target) ? target[0] : void 0;
      return first === null ? void 0 : first;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-html-element.mjs
    function isHTMLElement(element) {
      return isObject(element) && "offsetHeight" in element && !("ownerSVGElement" in element);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
    function isSVGElement(element) {
      return isObject(element) && "ownerSVGElement" in element;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/scope/active.mjs
    var activeScope = {};
    function addToScope(cleanup) {
      activeScope.current?.add(cleanup);
      return cleanup;
    }
    var bindToScope = (callback) => activeScope.current ? activeScope.current.bind(callback) : callback;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
    function resolveElements(elementOrSelector, scope, selectorCache) {
      if (elementOrSelector == null) {
        return [];
      }
      if (elementOrSelector instanceof EventTarget) {
        return [elementOrSelector];
      } else if (typeof elementOrSelector === "string") {
        const root = scope ? scope.current : activeScope.current?.root || document;
        const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
        return elements ? Array.from(elements) : [];
      }
      return Array.from(elementOrSelector).filter((element) => element != null);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/MotionValueState.mjs
    var MotionValueState = class {
      /**
       * @param step - The frameloop step renders are scheduled in. Defaults
       * to `frame.render`. Effects that feed a render loop running in
       * `frame.render` (GPU scenes) should write in `frame.preRender`.
       */
      constructor(step = frame.render) {
        this.step = step;
        this.values = /* @__PURE__ */ new Map();
        this.pending = [];
        this.numPending = 0;
        this.flush = () => {
          const { pending, numPending } = this;
          this.numPending = 0;
          for (let i = 0; i < numPending; i++)
            pending[i]();
        };
      }
      /**
       * @param render - Writes the value to the subject. Renders read the
       * motion value directly rather than a cached copy, so there is one
       * place a value lives.
       * @param computed - A value already in this state (e.g. `transform`)
       * whose render should run whenever `value` changes.
       */
      set(name, value, render, computed) {
        this.values.get(name)?.onRemove();
        if (computed) {
          for (const entry of this.values.values()) {
            if (entry.value === computed)
              render = entry.render;
          }
        }
        const onChange = () => render && this.schedule(render);
        value.get() !== void 0 && onChange();
        const cancelOnChange = value.on("change", onChange);
        const onRemove = () => {
          cancelOnChange();
          render && !computed && this.cancel(render);
          this.values.get(name)?.onRemove === onRemove && this.values.delete(name);
        };
        this.values.set(name, {
          value,
          render: computed ? void 0 : render,
          onRemove
        });
        return onRemove;
      }
      get(name) {
        return this.values.get(name)?.value;
      }
      /**
       * Detach every value from this state and return them, so another
       * renderer can take them over. The state stays cached by its effect,
       * so the bound transforms are reset too rather than leaking into
       * values bound later.
       */
      release() {
        const values = /* @__PURE__ */ new Map();
        this.values.forEach((entry, name) => {
          values.set(name, entry.value);
          entry.onRemove();
        });
        this.transformKeys = this.transformValues = void 0;
        return values;
      }
      schedule(render) {
        const { pending, numPending } = this;
        for (let i = 0; i < numPending; i++) {
          if (pending[i] === render)
            return;
        }
        numPending || this.step(this.flush);
        pending[this.numPending++] = render;
      }
      cancel(render) {
        const { pending } = this;
        for (let i = 0; i < this.numPending; i++) {
          if (pending[i] === render) {
            pending[i] = pending[--this.numPending];
            return;
          }
        }
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/utils/create-effect.mjs
    function createEffect(addValue, { step, ...options } = {}) {
      const stateCache = /* @__PURE__ */ new WeakMap();
      const effect = (subject, values) => {
        const state = stateCache.get(subject) ?? new MotionValueState(step);
        stateCache.set(subject, state);
        const subscriptions = [];
        for (const key in values) {
          const value = values[key];
          const remove = addValue(subject, state, key, value);
          subscriptions.push(remove);
        }
        return () => {
          for (const cancel of subscriptions)
            cancel();
        };
      };
      return Object.assign(effect, options, {
        get: (subject, key) => stateCache.get(subject)?.get(key),
        flush: (subject) => stateCache.get(subject)?.flush(),
        state: (subject) => stateCache.get(subject)
      });
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/style/transform.mjs
    function buildTransform2(state) {
      let transform2 = "";
      const { transformKeys: keys = [], transformValues: values = {} } = state;
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const value = values[key].getCurrent();
        if (value === void 0)
          continue;
        if (!isDefaultTransform(key, value)) {
          transform2 += (transform2 && " ") + transformFunction(key, value);
        }
      }
      const pathRotation = state.get("pathRotation")?.get();
      if (pathRotation) {
        transform2 += (transform2 && " ") + transformFunction("rotate", pathRotation);
      }
      return transform2 || "none";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/style/index.mjs
    var originProps = /* @__PURE__ */ new Set(["originX", "originY", "originZ"]);
    var styleValue = (state, key) => getValueAsType(state.get(key)?.get(), numberValueTypes[key]);
    var addStyleValue = (element, state, key, value) => {
      let render = void 0;
      let computed = void 0;
      if (transformProps.has(key)) {
        if (key !== "pathRotation") {
          const keys = state.transformKeys ?? (state.transformKeys = []);
          (state.transformValues ?? (state.transformValues = {}))[key] = value;
          if (!keys.includes(key)) {
            keys.push(key);
            keys.sort((a, b) => transformPropOrder.indexOf(a) - transformPropOrder.indexOf(b));
          }
        }
        if (!state.get("transform")) {
          if (!isHTMLElement(element) && !state.get("transformBox")) {
            addStyleValue(element, state, "transformBox", new MotionValue("fill-box"));
          }
          state.set("transform", new MotionValue("none"), () => {
            transformGroups.get(element)?.check();
            element.style.transform = buildTransform2(state);
          });
        }
        computed = state.get("transform");
      } else if (originProps.has(key)) {
        if (!state.get("transformOrigin")) {
          state.set("transformOrigin", new MotionValue(""), () => {
            const originX = styleValue(state, "originX") ?? "50%";
            const originY = styleValue(state, "originY") ?? "50%";
            const originZ = styleValue(state, "originZ") ?? 0;
            element.style.transformOrigin = `${originX} ${originY} ${originZ}`;
          });
        }
        computed = state.get("transformOrigin");
      } else if (isCSSVar(key)) {
        render = () => {
          element.style.setProperty(key, value.getCurrent());
        };
      } else {
        render = () => {
          element.style[key] = getValueAsType(value.getCurrent(), numberValueTypes[key]);
        };
      }
      return state.set(key, value, render, computed);
    };
    var isStyleSubject = (subject) => isHTMLElement(subject) || isSVGElement(subject);
    var readStyleValue = (element, key) => {
      if (transformProps.has(key)) {
        return readTransformValue(element, key);
      }
      const computedStyle = getComputedStyle(element);
      const value = isCSSVar(key) ? computedStyle.getPropertyValue(key) : computedStyle[key];
      return typeof value === "string" && value.trim() || 0;
    };
    var styleSubjectEffect = /* @__PURE__ */ createEffect(addStyleValue, {
      test: isStyleSubject,
      read: readStyleValue
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
    function camelToDash(str) {
      return str.replace(/([A-Z])/g, (match) => `-${match.toLowerCase()}`);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
    function buildHTMLStyles(state, latestValues, transformTemplate) {
      const { style, vars, transformOrigin } = state;
      let hasTransform2 = false;
      let hasTransformOrigin = false;
      for (const key in latestValues) {
        const value = latestValues[key];
        if (transformProps.has(key)) {
          hasTransform2 = true;
          continue;
        } else if (isCSSVariableName(key)) {
          vars[key] = value;
          continue;
        } else {
          const valueAsType = getValueAsType(value, numberValueTypes[key]);
          if (key.startsWith("origin")) {
            hasTransformOrigin = true;
            transformOrigin[key] = valueAsType;
          } else {
            style[key] = valueAsType;
          }
        }
      }
      if (!latestValues.transform) {
        if (hasTransform2 || transformTemplate) {
          style.transform = buildTransform(latestValues, state.transform, transformTemplate);
        } else if (style.transform) {
          style.transform = "none";
        }
      }
      if (hasTransformOrigin) {
        const { originX = "50%", originY = "50%", originZ = 0 } = transformOrigin;
        style.transformOrigin = `${originX} ${originY} ${originZ}`;
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
    var dashKeys = {
      offset: "stroke-dashoffset",
      array: "stroke-dasharray"
    };
    var camelKeys = {
      offset: "strokeDashoffset",
      array: "strokeDasharray"
    };
    function buildSVGPath(attrs, length, spacing = 1, offset = 0, useDashCase = true) {
      attrs.pathLength = 1;
      const keys = useDashCase ? dashKeys : camelKeys;
      attrs[keys.offset] = `${-offset}`;
      attrs[keys.array] = `${length} ${spacing}`;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
    var cssStyleProperties = [
      "transform",
      "opacity",
      "clipPath",
      "filter",
      "offsetDistance",
      "offsetPath",
      "offsetRotate",
      "offsetAnchor"
    ];
    function buildSVGAttrs(state, {
      attrX,
      attrY,
      attrScale,
      pathLength,
      pathSpacing = 1,
      pathOffset = 0,
      // This is object creation, which we try to avoid per-frame.
      ...latest
    }, isSVGTag2, transformTemplate, styleProp) {
      buildHTMLStyles(state, latest, transformTemplate);
      if (isSVGTag2) {
        if (state.style.viewBox) {
          state.attrs.viewBox = state.style.viewBox;
        }
        return;
      }
      state.attrs = state.style;
      state.style = {};
      const { attrs, style } = state;
      for (const key of cssStyleProperties) {
        if (attrs[key] !== void 0) {
          style[key] = attrs[key];
          delete attrs[key];
        }
      }
      if (style.transform || attrs.transformOrigin) {
        style.transformOrigin = attrs.transformOrigin ?? "50% 50%";
        delete attrs.transformOrigin;
      }
      if (style.transform) {
        style.transformBox = styleProp?.transformBox ?? "fill-box";
        delete attrs.transformBox;
      }
      if (attrX !== void 0)
        attrs.x = attrX;
      if (attrY !== void 0)
        attrs.y = attrY;
      if (attrScale !== void 0)
        attrs.scale = attrScale;
      if (pathLength !== void 0) {
        buildSVGPath(attrs, pathLength, pathSpacing, pathOffset, false);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/attr/index.mjs
    function canSetAsProperty(element, name) {
      if (!(name in element))
        return false;
      const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(element), name) || Object.getOwnPropertyDescriptor(element, name);
      return descriptor && typeof descriptor.set === "function";
    }
    var addAttrValue = (element, state, key, value, name = key) => {
      const isProp = canSetAsProperty(element, name);
      if (!isProp && (name.startsWith("data") || name.startsWith("aria"))) {
        name = camelToDash(name);
      }
      const type = numberValueTypes[key] || numberValueTypes[name];
      const render = isProp ? () => {
        element[name] = getValueAsType(value.get(), numberValueTypes[key]);
      } : () => {
        const v = getValueAsType(value.get(), type);
        if (v === null || v === void 0) {
          element.removeAttribute(name);
        } else {
          element.setAttribute(name, String(v));
        }
      };
      return state.set(key, value, render);
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/svg/index.mjs
    function addSVGPathValue(element, state, key, value) {
      frame.render(() => element.setAttribute("pathLength", "1"));
      if (key === "pathOffset") {
        return state.set(key, value, () => {
          const offset = value.get();
          element.setAttribute("stroke-dashoffset", `${-offset}`);
        });
      } else {
        if (!state.get("stroke-dasharray")) {
          state.set("stroke-dasharray", new MotionValue("1 1"), () => {
            const pathLength = state.get("pathLength")?.get() ?? 1;
            const pathSpacing = state.get("pathSpacing")?.get();
            element.setAttribute("stroke-dasharray", `${pathLength} ${pathSpacing ?? 1 - Number(pathLength)}`);
          });
        }
        return state.set(key, value, void 0, state.get("stroke-dasharray"));
      }
    }
    var addSVGValue = (element, state, key, value) => {
      if (key.startsWith("path") && !transformProps.has(key)) {
        return addSVGPathValue(element, state, key, value);
      } else if (key.startsWith("attr")) {
        return addAttrValue(element, state, key, value, convertAttrKey(key));
      } else if (key === "d") {
        return state.set(key, value, () => {
          const d = value.get()?.replace(/path\(|["')]/g, "");
          d === void 0 ? element.removeAttribute(key) : element.setAttribute(key, d);
        });
      }
      const handler = transformProps.has(key) || originProps.has(key) || isCSSVar(key) || key in element.style ? addStyleValue : addAttrValue;
      return handler(element, state, key, value);
    };
    var readSVGValue = (element, key) => {
      if (transformProps.has(key)) {
        return numberValueTypes[key]?.default || 0;
      }
      if (isCSSVar(key) || cssStyleProperties.includes(key)) {
        return readStyleValue(element, key) || element.getAttribute(camelToDash(key)) || 0;
      }
      key = convertAttrKey(key);
      return element.getAttribute(camelToDash(key)) ?? element.getAttribute(key) ?? void 0;
    };
    var svgSubjectEffect = /* @__PURE__ */ createEffect(addSVGValue, {
      test: isSVGElement,
      read: readSVGValue
    });
    function convertAttrKey(key) {
      return key.replace(/^attr([A-Z])/, (_, firstChar) => firstChar.toLowerCase());
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
    function convertBoundingBoxToBox({ top, left, right, bottom }) {
      return {
        x: { min: left, max: right },
        y: { min: top, max: bottom }
      };
    }
    function convertBoxToBoundingBox({ x, y }) {
      return { top: y.min, right: x.max, bottom: y.max, left: x.min };
    }
    function transformBoxPoints(point, transformPoint2) {
      if (!transformPoint2)
        return point;
      const topLeft = transformPoint2({ x: point.left, y: point.top });
      const bottomRight = transformPoint2({ x: point.right, y: point.bottom });
      return {
        top: topLeft.y,
        left: topLeft.x,
        bottom: bottomRight.y,
        right: bottomRight.x
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
    function isIdentityScale(scale2) {
      return scale2 === void 0 || scale2 === 1;
    }
    function hasScale({ scale: scale2, scaleX: scaleX2, scaleY: scaleY2 }) {
      return !isIdentityScale(scale2) || !isIdentityScale(scaleX2) || !isIdentityScale(scaleY2);
    }
    var angleTransforms = [
      "rotate",
      "rotateX",
      "rotateY",
      "rotateZ",
      "skewX",
      "skewY"
    ];
    function hasTransform(values) {
      return hasScale(values) || has2DTranslate(values) || hasDistortingTransform(values);
    }
    function hasDistortingTransform(values) {
      return values.z || values.rotate || values.rotateX || values.rotateY || values.rotateZ || values.skewX || values.skewY;
    }
    function has2DTranslate(values) {
      return is2DTranslate(values.x) || is2DTranslate(values.y);
    }
    function is2DTranslate(value) {
      return value && value !== "0%";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
    function scalePoint(point, scale2, originPoint) {
      const distanceFromOrigin = point - originPoint;
      const scaled = scale2 * distanceFromOrigin;
      return originPoint + scaled;
    }
    function applyPointDelta(point, translate, scale2, originPoint, boxScale) {
      if (boxScale !== void 0) {
        point = scalePoint(point, boxScale, originPoint);
      }
      return scalePoint(point, scale2, originPoint) + translate;
    }
    function applyAxisDelta(axis, translate = 0, scale2 = 1, originPoint, boxScale) {
      axis.min = applyPointDelta(axis.min, translate, scale2, originPoint, boxScale);
      axis.max = applyPointDelta(axis.max, translate, scale2, originPoint, boxScale);
    }
    function applyBoxDelta(box, { x, y }) {
      applyAxisDelta(box.x, x.translate, x.scale, x.originPoint);
      applyAxisDelta(box.y, y.translate, y.scale, y.originPoint);
    }
    var TREE_SCALE_SNAP_MIN = 0.999999999999;
    var TREE_SCALE_SNAP_MAX = 1.0000000000001;
    function applyTreeDeltas(box, treeScale, treePath, isSharedTransition = false) {
      const treeLength = treePath.length;
      if (!treeLength)
        return;
      treeScale.x = treeScale.y = 1;
      let node;
      let delta;
      for (let i = 0; i < treeLength; i++) {
        node = treePath[i];
        delta = node.projectionDelta;
        if (node.options.visualElement?.props.style?.display === "contents") {
          continue;
        }
        if (isSharedTransition === true && node.options.layoutScroll && node.scroll && node !== node.root) {
          translateAxis(box.x, -node.scroll.offset.x);
          translateAxis(box.y, -node.scroll.offset.y);
        }
        if (delta) {
          treeScale.x *= delta.x.scale;
          treeScale.y *= delta.y.scale;
          applyBoxDelta(box, delta);
        }
        if (isSharedTransition && (isSharedTransition.path?.[i] || isSharedTransition) !== node && hasTransform(node.latestValues)) {
          transformBox(box, node.latestValues, node.layout?.layoutBox);
        }
      }
      if (treeScale.x < TREE_SCALE_SNAP_MAX && treeScale.x > TREE_SCALE_SNAP_MIN) {
        treeScale.x = 1;
      }
      if (treeScale.y < TREE_SCALE_SNAP_MAX && treeScale.y > TREE_SCALE_SNAP_MIN) {
        treeScale.y = 1;
      }
    }
    function translateAxis(axis, distance2) {
      axis.min += distance2;
      axis.max += distance2;
    }
    function transformAxis(axis, axisTranslate, axisScale, boxScale, axisOrigin = 0.5) {
      const originPoint = mixNumber(axis.min, axis.max, axisOrigin);
      applyAxisDelta(axis, axisTranslate, axisScale, originPoint, boxScale);
    }
    function resolveAxisTranslate(value, axis) {
      if (typeof value === "string") {
        return parseFloat(value) / 100 * (axis.max - axis.min);
      }
      return value;
    }
    function transformBox(box, transform2, sourceBox) {
      const resolveBox = sourceBox ?? box;
      transformAxis(box.x, resolveAxisTranslate(transform2.x, resolveBox.x), transform2.scaleX, transform2.scale, transform2.originX);
      transformAxis(box.y, resolveAxisTranslate(transform2.y, resolveBox.y), transform2.scaleY, transform2.scale, transform2.originY);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/measure.mjs
    function measureViewportBox(instance, transformPoint2) {
      return convertBoundingBoxToBox(transformBoxPoints(instance.getBoundingClientRect(), transformPoint2));
    }
    function measurePageBox(element, rootProjectionNode2, transformPagePoint) {
      const viewportBox = measureViewportBox(element, transformPagePoint);
      const { scroll } = rootProjectionNode2;
      if (scroll) {
        translateAxis(viewportBox.x, scroll.offset.x);
        translateAxis(viewportBox.y, scroll.offset.y);
      }
      return viewportBox;
    }
    var measureDocumentScroll = () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/animate/element.mjs
    var noProps = {};
    var getElementEffect = (element) => isSVGElement(element) ? svgSubjectEffect : styleSubjectEffect;
    var EffectSubject = class {
      constructor(effect, current) {
        this.effect = effect;
        this.current = current;
        this.KeyframeResolver = DOMKeyframesResolver;
      }
      getValue(key) {
        return this.effect.get(this.current, key);
      }
      readValue(key, target) {
        return this.effect.read(this.current, key, target);
      }
      render() {
        this.effect.flush(this.current);
      }
      measureViewportBox() {
        return measureViewportBox(this.current);
      }
      getProps() {
        return noProps;
      }
    };
    function animateElement(element, keyframes2, transition2, visualElement) {
      activeScope.current?.track(element);
      if (visualElement) {
        return animateValues((key) => visualElement.getValue(key, null), keyframes2, transition2, visualElement);
      }
      const effect = getElementEffect(element);
      return animateEffectSubject(effect, element, keyframes2, transition2, new EffectSubject(effect, element));
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/effects/prop/index.mjs
    var propEffect = /* @__PURE__ */ createEffect((subject, state, key, value) => {
      return state.set(key, value, () => {
        subject[key] = value.get();
      });
    }, {
      test: (subject) => isObject(subject),
      read: (subject, key) => {
        const value = subject[key];
        return typeof value === "string" || typeof value === "number" ? value : void 0;
      }
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/frameloop/microtask.mjs
    var { schedule: microtask, cancel: cancelMicrotask } = /* @__PURE__ */ createRenderBatcher(queueMicrotask, false);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
    function animateSingleValue(value, keyframes2, options) {
      const motionValue$1 = isMotionValue(value) ? value : motionValue(value);
      motionValue$1.run(animateMotionValue("", motionValue$1, keyframes2, options));
      return motionValue$1.animation;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
    var scaleCorrectors = {};

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/stats/buffer.mjs
    var statsBuffer = {
      value: null,
      addProjectionMetrics: null,
      countProjection: void 0
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/delay.mjs
    function delay(callback, timeout) {
      const start = time.now();
      callback = bindToScope(callback);
      const checkElapsed = ({ timestamp }) => {
        const elapsed = timestamp - start;
        if (elapsed >= timeout) {
          cancelFrame(checkElapsed);
          callback(elapsed - timeout);
        }
      };
      frame.setup(checkElapsed, true);
      return addToScope(() => cancelFrame(checkElapsed));
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-ref-object.mjs
    function isRefObject(ref) {
      return ref && typeof ref === "object" && Object.prototype.hasOwnProperty.call(ref, "current");
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
    function isSVGSVGElement(element) {
      return isSVGElement(element) && element.tagName === "svg";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
    function resolveMotionValue(value) {
      return isMotionValue(value) ? value.get() : value;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/as-number.mjs
    var asNumber = (v) => typeof v === "number" ? v : parseFloat(v);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/animation/mix-values.mjs
    var numBorders = cornerRadiusProps.length;
    var isPx = (value) => typeof value === "number" || px.test(value);
    function mixValues(target, follow2, lead, progress2, shouldCrossfadeOpacity, isOnlyMember) {
      if (shouldCrossfadeOpacity) {
        target.opacity = mixNumber(0, lead.opacity ?? 1, easeCrossfadeIn(progress2));
        target.opacityExit = mixNumber(follow2.opacity ?? 1, 0, easeCrossfadeOut(progress2));
      } else if (isOnlyMember) {
        target.opacity = mixNumber(follow2.opacity ?? 1, lead.opacity ?? 1, progress2);
      }
      for (let i = 0; i < numBorders; i++) {
        const borderLabel = cornerRadiusProps[i];
        let followRadius = getRadius(follow2, borderLabel);
        let leadRadius = getRadius(lead, borderLabel);
        if (followRadius === void 0 && leadRadius === void 0)
          continue;
        followRadius || (followRadius = 0);
        leadRadius || (leadRadius = 0);
        const canMix = followRadius === 0 || leadRadius === 0 || isPx(followRadius) === isPx(leadRadius);
        if (canMix) {
          target[borderLabel] = Math.max(mixNumber(asNumber(followRadius), asNumber(leadRadius), progress2), 0);
          if (percent.test(leadRadius) || percent.test(followRadius)) {
            target[borderLabel] += "%";
          }
        } else {
          target[borderLabel] = leadRadius;
        }
      }
      for (let i = 0; i < angleTransforms.length; i++) {
        const key = angleTransforms[i];
        if (follow2[key] || lead[key]) {
          target[key] = mixNumber(follow2[key] || 0, lead[key] || 0, progress2);
        }
      }
    }
    function getRadius(values, radiusName) {
      return values[radiusName] !== void 0 ? values[radiusName] : values.borderRadius;
    }
    var easeCrossfadeIn = /* @__PURE__ */ compress(0, 0.5, circOut);
    var easeCrossfadeOut = /* @__PURE__ */ compress(0.5, 0.95, noop);
    function compress(min, max, easing) {
      return (p) => {
        if (p < min)
          return 0;
        if (p > max)
          return 1;
        return easing(progress(min, max, p));
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/animation/layout-velocity.mjs
    var pointToProgressVelocity = (tx, ty, { x, y }) => {
      const lengthSquared = tx * tx + ty * ty;
      return lengthSquared < 1 ? 0 : -1e3 * (x * tx + y * ty) / lengthSquared;
    };
    var resolveAutoMass = (t, size = 300) => {
      const mass = clamp(0.25, 2, size / 300);
      const { stiffness, damping } = getSpringOptions({
        ...t,
        duration: t.duration && secondsToMilliseconds(t.duration)
      });
      return { ...t, stiffness, damping: damping * Math.sqrt(mass), mass };
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
    function copyAxisInto(axis, originAxis) {
      axis.min = originAxis.min;
      axis.max = originAxis.max;
    }
    function copyBoxInto(box, originBox) {
      copyAxisInto(box.x, originBox.x);
      copyAxisInto(box.y, originBox.y);
    }
    function copyAxisDeltaInto(delta, originDelta) {
      delta.translate = originDelta.translate;
      delta.scale = originDelta.scale;
      delta.originPoint = originDelta.originPoint;
      delta.origin = originDelta.origin;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
    var SCALE_PRECISION = 1e-4;
    var SCALE_MIN = 1 - SCALE_PRECISION;
    var SCALE_MAX = 1 + SCALE_PRECISION;
    var TRANSLATE_PRECISION = 0.01;
    var TRANSLATE_MIN = 0 - TRANSLATE_PRECISION;
    var TRANSLATE_MAX = 0 + TRANSLATE_PRECISION;
    function calcLength(axis) {
      return axis.max - axis.min;
    }
    function isNear2(value, target, maxDistance) {
      return Math.abs(value - target) <= maxDistance;
    }
    function calcAxisDelta(delta, source, target, origin = 0.5) {
      delta.origin = origin;
      delta.originPoint = mixNumber(source.min, source.max, delta.origin);
      delta.scale = calcLength(target) / calcLength(source);
      delta.translate = mixNumber(target.min, target.max, delta.origin) - delta.originPoint;
      if (delta.scale >= SCALE_MIN && delta.scale <= SCALE_MAX || isNaN(delta.scale)) {
        delta.scale = 1;
      }
      if (delta.translate >= TRANSLATE_MIN && delta.translate <= TRANSLATE_MAX || isNaN(delta.translate)) {
        delta.translate = 0;
      }
    }
    function calcBoxDelta(delta, source, target, origin) {
      calcAxisDelta(delta.x, source.x, target.x, origin?.originX);
      calcAxisDelta(delta.y, source.y, target.y, origin?.originY);
    }
    function calcRelativeAxis(target, relative, parent, anchor = 0) {
      const anchorPoint = anchor ? mixNumber(parent.min, parent.max, anchor) : parent.min;
      target.min = anchorPoint + relative.min;
      target.max = target.min + calcLength(relative);
    }
    function calcRelativeBox(target, relative, parent, anchor) {
      calcRelativeAxis(target.x, relative.x, parent.x, anchor?.x);
      calcRelativeAxis(target.y, relative.y, parent.y, anchor?.y);
    }
    function calcRelativeAxisPosition(target, layout2, parent, anchor = 0) {
      const anchorPoint = anchor ? mixNumber(parent.min, parent.max, anchor) : parent.min;
      target.min = layout2.min - anchorPoint;
      target.max = target.min + calcLength(layout2);
    }
    function calcRelativePosition(target, layout2, parent, anchor) {
      calcRelativeAxisPosition(target.x, layout2.x, parent.x, anchor?.x);
      calcRelativeAxisPosition(target.y, layout2.y, parent.y, anchor?.y);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
    function removePointDelta(point, translate, scale2, originPoint, boxScale) {
      point -= translate;
      point = scalePoint(point, 1 / scale2, originPoint);
      if (boxScale !== void 0) {
        point = scalePoint(point, 1 / boxScale, originPoint);
      }
      return point;
    }
    function removeAxisDelta(axis, translate = 0, scale2 = 1, origin = 0.5, boxScale, originAxis = axis, sourceAxis = axis) {
      if (percent.test(translate)) {
        translate = parseFloat(translate);
        const relativeProgress = mixNumber(sourceAxis.min, sourceAxis.max, translate / 100);
        translate = relativeProgress - sourceAxis.min;
      }
      if (typeof translate !== "number")
        return;
      let originPoint = mixNumber(originAxis.min, originAxis.max, origin);
      if (axis === originAxis)
        originPoint -= translate;
      axis.min = removePointDelta(axis.min, translate, scale2, originPoint, boxScale);
      axis.max = removePointDelta(axis.max, translate, scale2, originPoint, boxScale);
    }
    function removeAxisTransforms(axis, transforms, [key, scaleKey, originKey], origin, sourceAxis) {
      removeAxisDelta(axis, transforms[key], transforms[scaleKey], transforms[originKey], transforms.scale, origin, sourceAxis);
    }
    var xKeys = ["x", "scaleX", "originX"];
    var yKeys = ["y", "scaleY", "originY"];
    function removeBoxTransforms(box, transforms, originBox, sourceBox) {
      removeAxisTransforms(box.x, transforms, xKeys, originBox?.x, sourceBox?.x);
      removeAxisTransforms(box.y, transforms, yKeys, originBox?.y, sourceBox?.y);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/round.mjs
    var userAgentContains = (string) => typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(string);
    var roundPoint = userAgentContains("applewebkit/") && !userAgentContains("chrome/") ? Math.round : noop;
    function roundAxis(axis) {
      axis.min = roundPoint(axis.min);
      axis.max = roundPoint(axis.max);
    }
    function roundBox(box) {
      roundAxis(box.x);
      roundAxis(box.y);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/models.mjs
    var createAxisDelta = () => ({
      translate: 0,
      scale: 1,
      origin: 0,
      originPoint: 0
    });
    var createDelta = () => ({
      x: createAxisDelta(),
      y: createAxisDelta()
    });
    var createAxis = () => ({ min: 0, max: 0 });
    var createBox = () => ({
      x: createAxis(),
      y: createAxis()
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
    function isAxisDeltaZero(delta) {
      return delta.translate === 0 && delta.scale === 1;
    }
    function isDeltaZero(delta) {
      return isAxisDeltaZero(delta.x) && isAxisDeltaZero(delta.y);
    }
    function axisEquals(a, b) {
      return a.min === b.min && a.max === b.max;
    }
    function boxEquals(a, b) {
      return axisEquals(a.x, b.x) && axisEquals(a.y, b.y);
    }
    function axisEqualsRounded(a, b) {
      return Math.round(a.min) === Math.round(b.min) && Math.round(a.max) === Math.round(b.max);
    }
    function boxEqualsRounded(a, b) {
      return axisEqualsRounded(a.x, b.x) && axisEqualsRounded(a.y, b.y);
    }
    function aspectRatio(box) {
      return calcLength(box.x) / calcLength(box.y);
    }
    function axisDeltaEquals(a, b) {
      return a.translate === b.translate && a.scale === b.scale && a.originPoint === b.originPoint;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/shared/stack.mjs
    var NodeStack = class {
      constructor() {
        this.members = [];
      }
      add(node) {
        addUniqueItem(this.members, node);
        for (let i = this.members.length - 1; i >= 0; i--) {
          const member = this.members[i];
          if (member === node || member === this.lead || member === this.prevLead)
            continue;
          const inst = member.instance;
          if ((!inst || inst.isConnected === false) && !member.snapshot) {
            removeItem(this.members, member);
            member.unmount();
          }
        }
        node.scheduleRender();
      }
      remove(node) {
        removeItem(this.members, node);
        if (node === this.prevLead)
          this.prevLead = void 0;
        if (node === this.lead) {
          const prevLead = this.members[this.members.length - 1];
          if (prevLead)
            this.promote(prevLead);
        }
      }
      relegate(node) {
        for (let i = this.members.indexOf(node) - 1; i >= 0; i--) {
          const member = this.members[i];
          if (member.isPresent !== false && member.instance?.isConnected !== false) {
            this.promote(member);
            return true;
          }
        }
        return false;
      }
      promote(node, preserveFollowOpacity) {
        const prevLead = this.lead;
        if (node === prevLead)
          return;
        this.prevLead = prevLead;
        this.lead = node;
        node.show();
        if (prevLead) {
          prevLead.updateSnapshot();
          node.scheduleRender();
          const { layoutDependency: prevDep } = prevLead.options;
          const { layoutDependency: nextDep } = node.options;
          if (prevDep === void 0 || prevDep !== nextDep) {
            node.resumeFrom = prevLead;
            if (preserveFollowOpacity)
              prevLead.preserveOpacity = true;
            if (prevLead.snapshot) {
              node.snapshot = prevLead.snapshot;
              node.snapshot.latestValues = prevLead.animationValues || prevLead.latestValues;
            }
            if (node.root?.isUpdating)
              node.isLayoutDirty = true;
          }
          if (node.options.crossfade === false)
            prevLead.hide();
        }
      }
      exitAnimationComplete() {
        this.members.forEach((member) => {
          member.options.onExitComplete?.();
          member.resumingFrom?.options.onExitComplete?.();
        });
      }
      scheduleRender() {
        this.members.forEach((member) => member.instance && member.scheduleRender(false));
      }
      removeLeadSnapshot() {
        if (this.lead?.snapshot)
          this.lead.snapshot = void 0;
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
    function pixelsToPercent(pixels, axis) {
      if (axis.max === axis.min)
        return 0;
      return pixels / (axis.max - axis.min) * 100;
    }
    var correctBorderRadius = {
      correct: (latest, node) => {
        if (!node.target)
          return latest;
        if (typeof latest === "string") {
          if (px.test(latest)) {
            latest = parseFloat(latest);
          } else {
            return latest;
          }
        }
        const x = pixelsToPercent(latest, node.target.x);
        const y = pixelsToPercent(latest, node.target.y);
        return `${x}% ${y}%`;
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/scale-box-shadow.mjs
    var correctBoxShadow = {
      correct: (latest, { treeScale, projectionDelta }) => {
        const original = latest;
        const shadow = complex.parse(latest);
        if (shadow.length > 5)
          return original;
        const template = complex.createTransformer(latest);
        const offset = typeof shadow[0] !== "number" ? 1 : 0;
        const xScale = projectionDelta.x.scale * treeScale.x;
        const yScale = projectionDelta.y.scale * treeScale.y;
        shadow[0 + offset] /= xScale;
        shadow[1 + offset] /= yScale;
        const averageScale = mixNumber(xScale, yScale, 0.5);
        if (typeof shadow[2 + offset] === "number")
          shadow[2 + offset] /= averageScale;
        if (typeof shadow[3 + offset] === "number")
          shadow[3 + offset] /= averageScale;
        return template(shadow);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/default-scale-correctors.mjs
    var defaultScaleCorrectors = {
      borderRadius: /* @__PURE__ */ Object.assign({}, correctBorderRadius, {
        applyTo: /* @__PURE__ */ cornerRadiusProps.slice()
      }),
      borderTopLeftRadius: correctBorderRadius,
      borderTopRightRadius: correctBorderRadius,
      borderBottomLeftRadius: correctBorderRadius,
      borderBottomRightRadius: correctBorderRadius,
      boxShadow: correctBoxShadow
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/styles/transform.mjs
    function buildProjectionTransform(delta, treeScale, latestTransform) {
      let transform2 = "";
      const xTranslate = delta.x.translate / treeScale.x;
      const yTranslate = delta.y.translate / treeScale.y;
      const zTranslate = latestTransform?.z || 0;
      if (xTranslate || yTranslate || zTranslate) {
        transform2 = `translate3d(${xTranslate}px, ${yTranslate}px, ${zTranslate}px) `;
      }
      let angles = "";
      if (latestTransform) {
        const { transformPerspective } = latestTransform;
        if (transformPerspective)
          transform2 = `perspective(${transformPerspective}px) ${transform2}`;
        for (let i = 0; i < angleTransforms.length; i++) {
          const key = angleTransforms[i];
          const value = latestTransform[key];
          if (value)
            angles += `${key}(${value}deg) `;
          if (!i && latestTransform.pathRotation)
            angles += `rotate(${latestTransform.pathRotation}deg) `;
        }
      }
      if (angles) {
        if (treeScale.x !== 1 || treeScale.y !== 1) {
          transform2 += `scale(${1 / treeScale.x}, ${1 / treeScale.y}) `;
        }
        transform2 += angles;
        const elementScaleX = delta.x.scale * treeScale.x;
        const elementScaleY = delta.y.scale * treeScale.y;
        if (elementScaleX !== 1 || elementScaleY !== 1) {
          transform2 += `scale(${elementScaleX}, ${elementScaleY})`;
        }
      } else if (delta.x.scale !== 1 || delta.y.scale !== 1) {
        transform2 += `scale(${delta.x.scale}, ${delta.y.scale})`;
      } else if (!transform2 && (treeScale.x !== 1 || treeScale.y !== 1)) {
        transform2 = "scale(1, 1)";
      }
      return transform2 || "none";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
    function eachAxis(callback) {
      return [callback("x"), callback("y")];
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
    var compareByDepth = (a, b) => a.depth - b.depth;

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/utils/flat-tree.mjs
    var FlatTree = class {
      constructor() {
        this.children = [];
        this.isDirty = false;
      }
      add(child) {
        addUniqueItem(this.children, child);
        this.isDirty = true;
      }
      remove(child) {
        removeItem(this.children, child);
        this.isDirty = true;
      }
      forEach(callback) {
        this.isDirty && this.children.sort(compareByDepth);
        this.isDirty = false;
        this.children.forEach(callback);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/state.mjs
    var globalProjectionState = {
      /**
       * Global flag as to whether the tree has animated since the last time
       * we resized the window
       */
      hasAnimatedSinceResize: true,
      /**
       * We set this to true once, on the first update. Any nodes added to the tree beyond that
       * update will be given a `data-projection-id` attribute.
       */
      hasEverUpdated: false
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/create-projection-node.mjs
    var distortingTransforms = ["z", "skew", "skewZ"];
    var animationTarget = 1e3;
    var id = 0;
    function resetDistortingTransform(key, visualElement, values, sharedAnimationValues) {
      const { latestValues } = visualElement;
      if (latestValues[key]) {
        values[key] = latestValues[key];
        visualElement.setStaticValue(key, 0);
        if (sharedAnimationValues) {
          sharedAnimationValues[key] = 0;
        }
      }
    }
    var demoteTransforms = (node) => node.instance && transformGroups.get(node.instance)?.demote() && node.resetSkewAndRotation();
    function cancelTreeOptimisedTransformAnimations(projectionNode) {
      projectionNode.hasCheckedOptimisedAppear = true;
      if (projectionNode.root === projectionNode)
        return;
      const { visualElement } = projectionNode.options;
      if (!visualElement)
        return;
      const appearId = getOptimisedAppearId(visualElement);
      if (window.MotionHasOptimisedAnimation(appearId, "transform")) {
        const { layout: layout2, layoutId } = projectionNode.options;
        window.MotionCancelOptimisedAnimation(appearId, "transform", frame, !(layout2 || layoutId));
      }
      const { parent } = projectionNode;
      if (parent && !parent.hasCheckedOptimisedAppear) {
        cancelTreeOptimisedTransformAnimations(parent);
      }
    }
    function getClosestProjectingNode(visualElement) {
      if (!visualElement)
        return void 0;
      return visualElement.options.allowProjection !== false ? visualElement.projection : getClosestProjectingNode(visualElement.parent);
    }
    function createProjectionNode({ attachResizeListener, defaultParent, measureScroll: measureScroll2, checkIsScrollRoot, resetTransform }) {
      Object.assign(scaleCorrectors, {
        ...defaultScaleCorrectors,
        ...scaleCorrectors
      });
      return class ProjectionNode {
        /**
         * Create the projection node of a `motion` component's VisualElement,
         * from its props. This runs while the component renders, before its
         * children. It's here rather than in the component so React
         * bundles only include it with the features that supply a
         * ProjectionNode. Vanilla bundles that use the projection node
         * (drag(), animateLayout()) include it too, as a class static
         * can't be tree-shaken.
         */
        static create(visualElement, props, initialPromotionConfig) {
          const { layoutId, layout: layout2, drag: drag2, dragConstraints, layoutScroll, layoutRoot, layoutAnchor, layoutCrossfade } = props;
          const projection = visualElement.projection = new this(visualElement.latestValues, props["data-framer-portal-id"] ? void 0 : getClosestProjectingNode(visualElement.parent));
          projection.setOptions({
            layoutId,
            layout: layout2,
            alwaysMeasureLayout: Boolean(drag2) || dragConstraints && isRefObject(dragConstraints),
            visualElement,
            /**
             * TODO: Update options in an effect. This could be tricky as it'll be too late
             * to update by the time layout animations run.
             * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
             * ensuring it gets called if there's no potential layout animations.
             *
             */
            animationType: typeof layout2 === "string" ? layout2 : "both",
            initialPromotionConfig,
            crossfade: layoutCrossfade,
            layoutScroll,
            layoutRoot,
            layoutAnchor
          });
          const lead = projection.getStack()?.lead;
          if (lead && !projection.root.isUpdateBlocked()) {
            lead.willUpdate();
            lead.scheduleCheckAfterUnmount();
          }
        }
        constructor(latestValues = {}, parent = defaultParent?.()) {
          this.id = id++;
          this.animationId = 0;
          this.animationCommitId = 0;
          this.children = /* @__PURE__ */ new Set();
          this.options = {};
          this.isTreeAnimating = false;
          this.isAnimationBlocked = false;
          this.isLayoutDirty = false;
          this.isProjectionDirty = false;
          this.isSharedProjectionDirty = false;
          this.isTransformDirty = false;
          this.updateManuallyBlocked = false;
          this.updateBlockedByResize = false;
          this.isUpdating = false;
          this.isSVG = false;
          this.needsReset = false;
          this.shouldResetTransform = false;
          this.hasCheckedOptimisedAppear = false;
          this.treeScale = { x: 1, y: 1 };
          this.eventHandlers = /* @__PURE__ */ new Map();
          this.hasTreeAnimated = false;
          this.updateScheduled = false;
          this.scheduleUpdate = () => this.update();
          this.projectionUpdateScheduled = false;
          this.checkUpdateFailed = () => {
            if (this.isUpdating) {
              this.isUpdating = false;
              this.clearAllSnapshots();
            }
          };
          this.updateProjection = () => {
            this.projectionUpdateScheduled = false;
            this.nodes.forEach(propagateDirtyNodes);
            this.nodes.forEach(resolveTargetDelta);
            this.nodes.forEach(calcProjection);
            this.nodes.forEach(cleanDirtyNodes);
            statsBuffer.countProjection?.();
          };
          this.resolvedRelativeTargetAt = 0;
          this.hasProjected = false;
          this.isVisible = true;
          this.animationProgress = 0;
          this.sharedNodes = /* @__PURE__ */ new Map();
          this.latestValues = latestValues;
          this.root = parent ? parent.root || parent : this;
          this.path = parent ? [...parent.path, parent] : [];
          this.parent = parent;
          this.depth = parent ? parent.depth + 1 : 0;
          for (let i = 0; i < this.path.length; i++) {
            this.path[i].shouldResetTransform = true;
          }
          if (this.root === this)
            this.nodes = new FlatTree();
        }
        addEventListener(name, handler) {
          if (!this.eventHandlers.has(name)) {
            this.eventHandlers.set(name, new SubscriptionManager());
          }
          return this.eventHandlers.get(name).add(handler);
        }
        notifyListeners(name, ...args) {
          this.eventHandlers.get(name)?.notify(...args);
        }
        hasListeners(name) {
          return this.eventHandlers.has(name);
        }
        /**
         * Lifecycles
         */
        mount(instance) {
          if (this.instance)
            return;
          this.isSVG = isSVGElement(instance) && !isSVGSVGElement(instance);
          this.instance = instance;
          const { layoutId, layout: layout2, visualElement } = this.options;
          if (visualElement && !visualElement.current) {
            visualElement.mount(instance);
          }
          this.root.nodes.add(this);
          this.parent?.children.add(this);
          if (this.root.hasTreeAnimated && (layout2 || layoutId)) {
            this.isLayoutDirty = true;
          }
          if (attachResizeListener) {
            let cancelDelay;
            let innerWidth = 0;
            const resizeUnblockUpdate = () => this.root.updateBlockedByResize = false;
            frame.read(() => {
              innerWidth = window.innerWidth;
            });
            attachResizeListener(instance, () => {
              const newInnerWidth = window.innerWidth;
              if (newInnerWidth === innerWidth)
                return;
              innerWidth = newInnerWidth;
              this.root.updateBlockedByResize = true;
              cancelDelay?.();
              cancelDelay = delay(resizeUnblockUpdate, 250);
              if (globalProjectionState.hasAnimatedSinceResize) {
                globalProjectionState.hasAnimatedSinceResize = false;
                this.nodes.forEach(finishAnimation);
              }
            });
          }
          if (layoutId) {
            this.root.registerSharedNode(layoutId, this);
          }
          this.addLayoutListener();
        }
        /**
         * Only register the layout animation handler if this node requires
         * layout animation. This is called on mount, and again whenever options
         * change, as `layout` or `layoutId` may be enabled after mount.
         */
        addLayoutListener() {
          const { layoutId, layout: layout2, visualElement, animate: animate2 } = this.options;
          if (!this.instance || this.hasLayoutListener || animate2 === false || !visualElement || !(layoutId || layout2))
            return;
          this.hasLayoutListener = true;
          this.addEventListener("didUpdate", ({ delta, hasLayoutChanged, hasRelativeLayoutChanged, layout: newLayout }) => {
            if (this.isAnimationBlocked) {
              this.target = void 0;
              this.relativeTarget = void 0;
              return;
            }
            const layoutTransition = this.options.transition || visualElement.getDefaultTransition() || defaultLayoutTransition;
            const { onLayoutAnimationStart, onLayoutAnimationComplete } = visualElement.getProps();
            const hasTargetChanged = !this.targetLayout || !boxEqualsRounded(this.targetLayout, newLayout);
            const hasOnlyRelativeTargetChanged = !hasLayoutChanged && hasRelativeLayoutChanged;
            if (this.options.layoutRoot || this.resumeFrom || hasOnlyRelativeTargetChanged || hasLayoutChanged && (hasTargetChanged || !this.currentAnimation)) {
              if (this.resumeFrom) {
                this.resumingFrom = this.resumeFrom;
                this.resumingFrom.resumingFrom = void 0;
              }
              const animationOptions = {
                ...getValueTransition(layoutTransition, "layout"),
                onPlay: onLayoutAnimationStart,
                onComplete: onLayoutAnimationComplete
              };
              if (visualElement.shouldReduceMotion || this.options.layoutRoot) {
                animationOptions.delay = 0;
                animationOptions.type = false;
              }
              this.startAnimation(animationOptions);
              this.setAnimationOrigin(delta, hasOnlyRelativeTargetChanged, animationOptions.path);
            } else {
              if (!hasLayoutChanged) {
                finishAnimation(this);
              }
              this.isLead() && this.options.onExitComplete?.();
            }
            this.targetLayout = newLayout;
          });
        }
        unmount() {
          this.options.layoutId && this.willUpdate();
          this.root.nodes.remove(this);
          this.getStack()?.remove(this);
          this.parent?.children.delete(this);
          this.instance = void 0;
          this.eventHandlers.clear();
          this.hasLayoutListener = false;
          cancelFrame(this.updateProjection);
        }
        // only on the root
        blockUpdate() {
          this.updateManuallyBlocked = true;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = false;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        // Note: currently only running on root node
        startUpdate() {
          if (this.isUpdateBlocked())
            return;
          this.isUpdating = true;
          this.nodes?.forEach(resetSkewAndRotation);
          this.animationId++;
        }
        getTransformTemplate() {
          const { visualElement } = this.options;
          return visualElement && visualElement.getProps().transformTemplate;
        }
        willUpdate(shouldNotifyListeners = true) {
          this.root.hasTreeAnimated = true;
          if (this.root.isUpdateBlocked()) {
            this.options.onExitComplete?.();
            return;
          }
          if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear) {
            cancelTreeOptimisedTransformAnimations(this);
          }
          !this.root.isUpdating && this.root.startUpdate();
          if (this.isLayoutDirty)
            return;
          demoteTransforms(this);
          this.isLayoutDirty = true;
          for (let i = 0; i < this.path.length; i++) {
            const node = this.path[i];
            node.shouldResetTransform = true;
            demoteTransforms(node);
            if (typeof node.latestValues.x === "string" || typeof node.latestValues.y === "string") {
              node.isLayoutDirty = true;
            }
            node.updateScroll("snapshot");
            if (node.options.layoutRoot) {
              node.willUpdate(false);
            }
            if (node.isAnimationBlocked) {
              node.dragSnapshot || (node.dragSnapshot = node.measure());
              this.dragAncestor = node;
            }
          }
          const { layoutId, layout: layout2 } = this.options;
          if (layoutId === void 0 && !layout2)
            return;
          const transformTemplate = this.getTransformTemplate();
          this.prevTransformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
          this.updateSnapshot();
          shouldNotifyListeners && this.notifyListeners("willUpdate");
        }
        update() {
          this.updateScheduled = false;
          const updateWasBlocked = this.isUpdateBlocked();
          if (updateWasBlocked) {
            const wasBlockedByResize = this.updateBlockedByResize;
            this.unblockUpdate();
            this.updateBlockedByResize = false;
            this.clearAllSnapshots();
            if (wasBlockedByResize) {
              this.nodes.forEach(forceLayoutMeasure);
            }
            this.nodes.forEach(clearMeasurements);
            return;
          }
          if (this.animationId <= this.animationCommitId) {
            this.nodes.forEach(clearIsLayoutDirty);
            return;
          }
          this.animationCommitId = this.animationId;
          if (!this.isUpdating) {
            this.nodes.forEach(clearIsLayoutDirty);
          } else {
            this.isUpdating = false;
            this.nodes.forEach(ensureDraggedNodesSnapshotted);
            this.nodes.forEach(syncRelativeLayout);
            this.nodes.forEach(resetTransformStyle);
            this.nodes.forEach(updateLayout);
            this.nodes.forEach(notifyLayoutUpdate);
          }
          this.clearAllSnapshots();
          const now2 = time.now();
          frameData.delta = clamp(0, 1e3 / 60, now2 - frameData.timestamp);
          frameData.timestamp = now2;
          frameData.isProcessing = true;
          frameSteps.update.process(frameData);
          frameSteps.preRender.process(frameData);
          frameSteps.render.process(frameData);
          frameData.isProcessing = false;
        }
        didUpdate() {
          if (!this.updateScheduled) {
            this.updateScheduled = true;
            microtask.read(this.scheduleUpdate);
          }
        }
        clearAllSnapshots() {
          this.nodes.forEach(clearSnapshot);
          this.sharedNodes.forEach((stack, layoutId) => stack.members.length ? stack.removeLeadSnapshot() : this.sharedNodes.delete(layoutId));
        }
        scheduleUpdateProjection() {
          if (!this.projectionUpdateScheduled) {
            this.projectionUpdateScheduled = true;
            frame.preRender(this.updateProjection, false, true);
          }
        }
        scheduleCheckAfterUnmount() {
          frame.postRender(() => {
            if (this.isLayoutDirty) {
              this.root.didUpdate();
            } else {
              this.root.checkUpdateFailed();
            }
          });
        }
        /**
         * Update measurements
         */
        updateSnapshot() {
          if (this.snapshot || !this.instance)
            return;
          this.snapshot = this.measure();
          if (this.snapshot && !calcLength(this.snapshot.measuredBox.x) && !calcLength(this.snapshot.measuredBox.y)) {
            this.snapshot = void 0;
          }
          if (this.snapshot) {
            const { visualElement } = this.options;
            const isRunning = this.currentAnimation?.state === "running";
            const edges = isRunning && this.animationEdges;
            if (isRunning && this.relativeTarget) {
              this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || [];
            }
            const progress2 = edges && this.motionValue?.getVelocity() || 0;
            const velocity = [0, 1, 2, 3, 4, 5].map((i) => (i < 4 ? edges && (this.edgeValues ? this.edgeVelocity(i) : -edges[i] * progress2 / 1e3) : visualElement?.getValue(i < 5 ? "x" : "y")?.getVelocity()) || 0);
            if (velocity.some(Boolean))
              this.snapshot.velocity = velocity;
          }
        }
        updateLayout() {
          if (!this.instance)
            return;
          this.updateScroll();
          if (!(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty) {
            return;
          }
          if (this.resumeFrom && !this.resumeFrom.instance) {
            for (let i = 0; i < this.path.length; i++) {
              const node = this.path[i];
              node.updateScroll();
            }
          }
          const prevLayout = this.layout;
          this.layout = this.measure(false);
          if (!this.layoutCorrected)
            this.layoutCorrected = createBox();
          this.isLayoutDirty = false;
          this.projectionDelta = void 0;
          this.notifyListeners("measure", this.layout.layoutBox);
          const { visualElement } = this.options;
          visualElement?.notify("LayoutMeasure", this.layout.layoutBox, prevLayout?.layoutBox);
        }
        updateScroll(phase = "measure") {
          const { scroll, instance } = this;
          const { animationId } = this.root;
          if (this.options.layoutScroll && instance && !(scroll && scroll.animationId === animationId && scroll.phase === phase)) {
            const isRoot = checkIsScrollRoot(instance);
            this.scroll = {
              animationId,
              phase,
              isRoot,
              offset: measureScroll2(instance),
              wasRoot: scroll ? scroll.isRoot : isRoot
            };
          }
        }
        resetTransform() {
          if (!resetTransform)
            return;
          const isResetRequested = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
          isResetRequested && demoteTransforms(this);
          const hasProjection = this.projectionDelta && !isDeltaZero(this.projectionDelta);
          const transformTemplate = this.getTransformTemplate();
          const transformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
          const transformTemplateHasChanged = transformTemplateValue !== this.prevTransformTemplateValue;
          if (isResetRequested && this.instance && (hasProjection || hasTransform(this.latestValues) || transformTemplateHasChanged)) {
            resetTransform(this.instance, transformTemplateValue);
            this.shouldResetTransform = false;
            this.scheduleRender();
          }
        }
        measure(removeTransform = true) {
          const pageBox = this.measurePageBox();
          let layoutBox = this.removeElementScroll(pageBox);
          if (removeTransform) {
            layoutBox = this.removeTransform(layoutBox);
          }
          roundBox(layoutBox);
          return {
            animationId: this.root.animationId,
            measuredBox: pageBox,
            layoutBox,
            latestValues: {},
            source: this.id
          };
        }
        measurePageBox() {
          const { visualElement } = this.options;
          if (!visualElement)
            return createBox();
          const box = visualElement.measureViewportBox();
          const wasInScrollRoot = this.scroll?.wasRoot || this.path.some(checkNodeWasScrollRoot);
          if (!wasInScrollRoot) {
            const { scroll } = this.root;
            if (scroll) {
              translateAxis(box.x, scroll.offset.x);
              translateAxis(box.y, scroll.offset.y);
            }
          }
          return box;
        }
        removeElementScroll(box) {
          const boxWithoutScroll = createBox();
          copyBoxInto(boxWithoutScroll, box);
          if (this.scroll?.wasRoot) {
            return boxWithoutScroll;
          }
          for (let i = 0; i < this.path.length; i++) {
            const node = this.path[i];
            const { scroll, options } = node;
            if (node !== this.root && scroll && options.layoutScroll) {
              if (scroll.wasRoot) {
                copyBoxInto(boxWithoutScroll, box);
              }
              translateAxis(boxWithoutScroll.x, scroll.offset.x);
              translateAxis(boxWithoutScroll.y, scroll.offset.y);
            }
          }
          return boxWithoutScroll;
        }
        applyTransform(box, transformOnly = false, output, skipOwnTransform, start = 0) {
          const withTransforms = output || createBox();
          copyBoxInto(withTransforms, box);
          for (let i = start; i < this.path.length; i++) {
            const node = this.path[i];
            if (!transformOnly && node.options.layoutScroll && node.scroll && node !== node.root) {
              translateAxis(withTransforms.x, -node.scroll.offset.x);
              translateAxis(withTransforms.y, -node.scroll.offset.y);
            }
            if (!hasTransform(node.latestValues))
              continue;
            transformBox(withTransforms, node.latestValues, node.layout?.layoutBox);
          }
          if (!skipOwnTransform && hasTransform(this.latestValues)) {
            transformBox(withTransforms, this.latestValues, this.layout?.layoutBox);
          }
          return withTransforms;
        }
        removeTransform(box) {
          const boxWithoutTransform = createBox();
          copyBoxInto(boxWithoutTransform, box);
          for (let i = 0; i < this.path.length; i++) {
            const node = this.path[i];
            if (!hasTransform(node.latestValues))
              continue;
            let sourceBox;
            if (node.instance) {
              hasScale(node.latestValues) && node.updateSnapshot();
              sourceBox = createBox();
              copyBoxInto(sourceBox, node.measurePageBox());
            }
            removeBoxTransforms(boxWithoutTransform, node.latestValues, node.snapshot?.layoutBox, sourceBox);
          }
          if (hasTransform(this.latestValues)) {
            removeBoxTransforms(boxWithoutTransform, this.latestValues);
          }
          return boxWithoutTransform;
        }
        setTargetDelta(delta) {
          this.targetDelta = delta;
          this.root.scheduleUpdateProjection();
          this.isProjectionDirty = true;
        }
        setOptions(options) {
          this.options = {
            ...this.options,
            ...options,
            crossfade: options.crossfade !== void 0 ? options.crossfade : true
          };
          this.addLayoutListener();
        }
        clearMeasurements() {
          this.scroll = void 0;
          this.layout = void 0;
          this.snapshot = void 0;
          this.prevTransformTemplateValue = void 0;
          this.targetDelta = void 0;
          this.target = void 0;
          this.isLayoutDirty = false;
        }
        forceRelativeParentToResolveTarget() {
          if (!this.relativeParent)
            return;
          if (this.relativeParent.resolvedRelativeTargetAt !== frameData.timestamp) {
            this.relativeParent.resolveTargetDelta(true);
          }
        }
        resolveTargetDelta(forceRecalculation = false) {
          const lead = this.getLead();
          this.isProjectionDirty || (this.isProjectionDirty = lead.isProjectionDirty);
          this.isTransformDirty || (this.isTransformDirty = lead.isTransformDirty);
          this.isSharedProjectionDirty || (this.isSharedProjectionDirty = lead.isSharedProjectionDirty);
          const isShared = Boolean(this.resumingFrom) || this !== lead;
          const canSkip = !(forceRecalculation || isShared && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize);
          if (canSkip)
            return;
          const { layout: layout2, layoutId } = this.options;
          if (!this.layout || !(layout2 || layoutId))
            return;
          this.resolvedRelativeTargetAt = frameData.timestamp;
          const relativeParent = this.getClosestProjectingParent();
          if (!this.targetDelta && !this.relativeTarget) {
            if (this.options.layoutAnchor !== false && relativeParent && relativeParent.layout) {
              this.createRelativeTarget(relativeParent, this.layout.layoutBox, relativeParent.layout.layoutBox);
            } else {
              this.removeRelativeTarget();
            }
          }
          if (!this.relativeTarget && !this.targetDelta)
            return;
          if (!this.target) {
            this.target = createBox();
            this.targetWithTransforms = createBox();
          }
          if (this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
            this.forceRelativeParentToResolveTarget();
            calcRelativeBox(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0);
          } else if (this.targetDelta) {
            if (Boolean(this.resumingFrom)) {
              this.applyTransform(this.layout.layoutBox, false, this.target, true);
            } else {
              copyBoxInto(this.target, this.layout.layoutBox);
            }
            applyBoxDelta(this.target, this.targetDelta);
          } else {
            copyBoxInto(this.target, this.layout.layoutBox);
          }
          if (this.attemptToResolveRelativeTarget) {
            this.attemptToResolveRelativeTarget = false;
            if (this.options.layoutAnchor !== false && relativeParent && (!relativeParent.resumingFrom === !this.resumingFrom || /**
             * Shared layout animations within a layoutRoot
             * animate relative to it.
             */
            relativeParent.options.layoutRoot && !relativeParent.resumingFrom) && !relativeParent.options.layoutScroll && relativeParent.target && this.animationProgress !== 1) {
              this.createRelativeTarget(relativeParent, this.target, relativeParent.target);
            } else {
              this.relativeParent = this.relativeTarget = void 0;
            }
          }
          statsBuffer.countProjection?.(1);
        }
        getClosestProjectingParent() {
          if (!this.parent || hasScale(this.parent.latestValues) || has2DTranslate(this.parent.latestValues)) {
            return void 0;
          }
          if (this.parent.isProjecting()) {
            return this.parent;
          } else {
            return this.parent.getClosestProjectingParent();
          }
        }
        isProjecting() {
          return Boolean((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
        }
        createRelativeTarget(relativeParent, layout2, parentLayout) {
          this.relativeParent = relativeParent;
          this.forceRelativeParentToResolveTarget();
          this.relativeTarget = createBox();
          this.relativeTargetOrigin = createBox();
          calcRelativePosition(this.relativeTargetOrigin, layout2, parentLayout, this.options.layoutAnchor || void 0);
          copyBoxInto(this.relativeTarget, this.relativeTargetOrigin);
        }
        removeRelativeTarget() {
          this.relativeParent = this.relativeTarget = void 0;
        }
        calcProjection() {
          const lead = this.getLead();
          const isShared = Boolean(this.resumingFrom) || this !== lead;
          let canSkip = true;
          if (this.isProjectionDirty || this.parent?.isProjectionDirty) {
            canSkip = false;
          }
          if (isShared && (this.isSharedProjectionDirty || this.isTransformDirty)) {
            canSkip = false;
          }
          if (this.resolvedRelativeTargetAt === frameData.timestamp) {
            canSkip = false;
          }
          if (canSkip)
            return;
          const { layout: layout2, layoutId } = this.options;
          this.isTreeAnimating = Boolean(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation);
          if (!this.isTreeAnimating) {
            this.targetDelta = this.relativeTarget = void 0;
          }
          if (!this.layout || !(layout2 || layoutId))
            return;
          copyBoxInto(this.layoutCorrected, this.layout.layoutBox);
          const prevTreeScaleX = this.treeScale.x;
          const prevTreeScaleY = this.treeScale.y;
          applyTreeDeltas(this.layoutCorrected, this.treeScale, this.path, isShared && (lead.relativeTarget && !lead.relativeParent.resumingFrom ? lead.relativeParent : true));
          if (lead.layout && !lead.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1)) {
            lead.target = lead.layout.layoutBox;
            lead.targetWithTransforms = createBox();
          }
          const { target } = lead;
          if (!target) {
            if (this.prevProjectionDelta) {
              this.createProjectionDeltas();
              this.scheduleRender();
            }
            return;
          }
          if (!this.projectionDelta || !this.prevProjectionDelta) {
            this.createProjectionDeltas();
          } else {
            copyAxisDeltaInto(this.prevProjectionDelta.x, this.projectionDelta.x);
            copyAxisDeltaInto(this.prevProjectionDelta.y, this.projectionDelta.y);
          }
          calcBoxDelta(this.projectionDelta, this.layoutCorrected, target, this.latestValues);
          if (this.treeScale.x !== prevTreeScaleX || this.treeScale.y !== prevTreeScaleY || !axisDeltaEquals(this.projectionDelta.x, this.prevProjectionDelta.x) || !axisDeltaEquals(this.projectionDelta.y, this.prevProjectionDelta.y)) {
            this.hasProjected = true;
            this.scheduleRender();
            this.notifyListeners("projectionUpdate", target);
          }
          statsBuffer.countProjection?.(2);
        }
        hide() {
          this.isVisible = false;
        }
        show() {
          this.isVisible = true;
        }
        scheduleRender(notifyAll2 = true) {
          this.options.visualElement?.scheduleRender();
          if (notifyAll2) {
            this.getStack()?.scheduleRender();
          }
          if (this.resumingFrom && !this.resumingFrom.instance) {
            this.resumingFrom = void 0;
          }
        }
        createProjectionDeltas() {
          this.prevProjectionDelta = createDelta();
          this.projectionDelta = createDelta();
          this.projectionDeltaWithTransform = createDelta();
        }
        setAnimationOrigin(delta, hasOnlyRelativeTargetChanged = false, pathFn) {
          const snapshot = this.snapshot;
          const snapshotLatestValues = snapshot ? snapshot.latestValues : {};
          const mixedValues = { ...this.latestValues };
          const targetDelta = createDelta();
          if (!this.relativeParent || !this.relativeParent.options.layoutRoot) {
            this.relativeTarget = this.relativeTargetOrigin = void 0;
          }
          this.attemptToResolveRelativeTarget = !hasOnlyRelativeTargetChanged;
          const relativeLayout = createBox();
          const isSharedLayoutAnimation = snapshot?.source !== this.layout?.source;
          const stack = this.getStack();
          const isOnlyMember = !stack || stack.members.length <= 1;
          const shouldCrossfadeOpacity = Boolean(isSharedLayoutAnimation && !isOnlyMember && this.options.crossfade === true && !this.path.some(hasOpacityCrossfade));
          this.animationProgress = 0;
          let prevRelativeTarget;
          const interpolate2 = pathFn?.interpolateProjection(delta);
          const box = this.layout?.layoutBox;
          let edges = box && [box.x.min, box.x.max, box.y.min, box.y.max].map((edge, i) => {
            const { translate, scale: scale2, originPoint } = delta[i < 2 ? "x" : "y"];
            return (edge - originPoint) * (scale2 - 1) + translate;
          });
          if (!edges?.every(isFinite))
            edges = void 0;
          this.animationEdges = edges;
          this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
          const velocity = snapshot?.velocity;
          const relative = snapshot?.relativeVelocity || velocity;
          if (relative?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent()) {
            this.relativeStart = relative;
          }
          if (velocity && edges) {
            const v = velocity.slice(0, 4).map((edge, i) => edge + (isSharedLayoutAnimation ? velocity[4 + (i >> 1)] : 0));
            if (v.some(Boolean)) {
              this.startVelocity = interpolate2 ? pointToProgressVelocity(delta.x.translate, delta.y.translate, { x: (v[0] + v[1]) / 2, y: (v[2] + v[3]) / 2 }) : v;
            }
          }
          this.mixTargetDelta = (latest) => {
            const progress2 = latest / 1e3;
            const point = interpolate2?.(progress2);
            const values = this.edgeValues;
            for (let i = 0; i < 2; i++) {
              const axis = i ? "y" : "x";
              values ? edgesToDelta(targetDelta[axis], delta[axis], this.layout.layoutBox[axis], values[i * 2], values[i * 2 + 1]) : mixAxisDeltaLinear(targetDelta[axis], delta[axis], progress2);
            }
            if (point) {
              targetDelta.x.translate = point.x;
              targetDelta.y.translate = point.y;
            }
            this.setTargetDelta(targetDelta);
            if (this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
              calcRelativePosition(relativeLayout, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
              const from = this.relativeTargetOrigin;
              const to = relativeLayout;
              mixBox(this.relativeTarget, from, to, progress2);
              if (this.isSpringLayout) {
                const box2 = this.relativeTarget;
                const impulse = this.impulse || 0;
                const start = this.relativeStart;
                const now2 = time.now();
                const dt = (now2 - this.relativeTime) / 1e3;
                this.relativeTime = now2;
                const speeds = this.relativeVelocity || (this.relativeVelocity = [0, 0, 0, 0]);
                for (let i = 0; i < 4; i++) {
                  const axis = i < 2 ? "x" : "y";
                  const edge = i & 1 ? "max" : "min";
                  if (start)
                    box2[axis][edge] += start[i] * impulse;
                  if (prevRelativeTarget && dt > 0) {
                    speeds[i] = (box2[axis][edge] - prevRelativeTarget[axis][edge]) / dt;
                  }
                }
              }
              if (prevRelativeTarget && boxEquals(this.relativeTarget, prevRelativeTarget)) {
                this.isProjectionDirty = false;
              }
              if (!prevRelativeTarget)
                prevRelativeTarget = createBox();
              copyBoxInto(prevRelativeTarget, this.relativeTarget);
            }
            if (isSharedLayoutAnimation) {
              this.animationValues = mixedValues;
              mixValues(mixedValues, snapshotLatestValues, this.latestValues, progress2, shouldCrossfadeOpacity, isOnlyMember);
            }
            if (point?.rotate !== void 0) {
              if (!this.animationValues)
                this.animationValues = mixedValues;
              this.animationValues.pathRotation = point.rotate;
            }
            this.root.scheduleUpdateProjection();
            this.scheduleRender();
            this.animationProgress = progress2;
          };
          this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
        }
        startAnimation(options) {
          this.notifyListeners("animationStart");
          const isSpring = this.isSpringLayout = options.type === "spring";
          this.currentAnimation?.stop();
          this.resumingFrom?.currentAnimation?.stop();
          if (this.resumingFrom)
            this.resumingFrom.edgeValues = void 0;
          if (this.pendingAnimation) {
            cancelFrame(this.pendingAnimation);
            this.pendingAnimation = void 0;
          }
          this.pendingAnimation = frame.update(() => {
            globalProjectionState.hasAnimatedSinceResize = true;
            this.motionValue || (this.motionValue = motionValue(0));
            this.motionValue.jump(0, false);
            const velocity = this.startVelocity;
            this.startVelocity = void 0;
            let transition2 = options;
            let mainVelocity = 0;
            if (isSpring) {
              if (options.mass === "auto") {
                const box = this.layout?.layoutBox;
                transition2 = resolveAutoMass(options, box && Math.sqrt(calcLength(box.x) * calcLength(box.y)));
              }
              const relative = this.relativeStart;
              if ((velocity || relative) && !options.repeat) {
                if (typeof velocity === "number") {
                  mainVelocity = velocity;
                } else {
                  const edges = velocity && this.animationEdges;
                  transition2 = {
                    ...transition2,
                    type: (o) => {
                      const springs = [
                        o.velocity,
                        ...velocity || []
                      ].map((v, i) => spring({
                        ...o,
                        keyframes: i ? [edges[i - 1], 0] : o.keyframes,
                        velocity: v
                      }));
                      const count2 = springs.length;
                      relative && springs.push(spring({
                        ...o,
                        keyframes: [0, 0],
                        velocity: 1e3,
                        restDelta: 0.5,
                        restSpeed: 5
                      }));
                      let time2 = 0;
                      const values = [];
                      const generator = {
                        calculatedDuration: null,
                        next: (t) => {
                          time2 = t;
                          const state = springs[0].next(t);
                          let done = state.done;
                          for (let i = 1; i < springs.length; i++) {
                            const { value, done: rest } = springs[i].next(t);
                            if (i < count2) {
                              values[i - 1] = value;
                            } else {
                              this.impulse = value / 1e3;
                            }
                            done = done && rest;
                          }
                          if (edges)
                            this.edgeValues = values;
                          state.done = done;
                          return state;
                        }
                      };
                      generator.calculatedDuration = calcGeneratorDuration(generator);
                      generator.next(0);
                      this.edgeVelocity = (i) => springs[i + 1].velocity(time2);
                      return generator;
                    }
                  };
                }
              }
            }
            const main = animateSingleValue(this.motionValue, [0, 1e3], {
              ...transition2,
              velocity: mainVelocity,
              isSync: true,
              onUpdate: (latest) => {
                this.mixTargetDelta(latest);
                options.onUpdate && options.onUpdate(latest);
              },
              onComplete: () => {
                options.onComplete && options.onComplete();
                this.completeAnimation();
              }
            });
            this.currentAnimation = main;
            notifyLayoutAnimationStart(this.currentAnimation, this);
            if (this.resumingFrom) {
              this.resumingFrom.currentAnimation = this.currentAnimation;
            }
            this.pendingAnimation = void 0;
          });
        }
        completeAnimation() {
          if (this.resumingFrom) {
            this.resumingFrom.currentAnimation = void 0;
            this.resumingFrom.preserveOpacity = void 0;
          }
          const stack = this.getStack();
          stack && stack.exitAnimationComplete();
          this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0;
          this.notifyListeners("animationComplete");
        }
        finishAnimation() {
          if (this.currentAnimation) {
            this.edgeValues = this.impulse = void 0;
            this.mixTargetDelta?.(animationTarget);
            this.currentAnimation.stop();
          }
          this.completeAnimation();
        }
        applyTransformsToTarget() {
          const lead = this.getLead();
          const { targetWithTransforms, layout: layout2, latestValues } = lead;
          let { target } = lead;
          if (!targetWithTransforms || !target || !layout2)
            return;
          if (this !== lead && this.layout && layout2 && shouldAnimatePositionOnly(this.options.animationType, this.layout.layoutBox, layout2.layoutBox)) {
            const { layoutBox } = this.layout;
            const leadTarget = target;
            target = this.target || createBox();
            alignAxis(target.x, leadTarget.x, layoutBox.x);
            alignAxis(target.y, leadTarget.y, layoutBox.y);
          }
          copyBoxInto(targetWithTransforms, target);
          transformBox(targetWithTransforms, latestValues);
          calcBoxDelta(this.projectionDeltaWithTransform, this.layoutCorrected, targetWithTransforms, latestValues);
        }
        registerSharedNode(layoutId, node) {
          if (!this.sharedNodes.has(layoutId)) {
            this.sharedNodes.set(layoutId, new NodeStack());
          }
          const stack = this.sharedNodes.get(layoutId);
          stack.add(node);
          const config = node.options.initialPromotionConfig;
          node.promote({
            transition: config?.transition,
            preserveFollowOpacity: config?.shouldPreserveFollowOpacity ? config.shouldPreserveFollowOpacity(node) : void 0
          });
        }
        isLead() {
          const stack = this.getStack();
          return stack ? stack.lead === this : true;
        }
        getLead() {
          const { layoutId } = this.options;
          return layoutId ? this.getStack()?.lead || this : this;
        }
        getPrevLead() {
          const { layoutId } = this.options;
          return layoutId ? this.getStack()?.prevLead : void 0;
        }
        getStack() {
          const { layoutId } = this.options;
          if (layoutId)
            return this.root.sharedNodes.get(layoutId);
        }
        promote({ needsReset, transition: transition2, preserveFollowOpacity } = {}) {
          this.getStack()?.promote(this, preserveFollowOpacity);
          if (needsReset) {
            this.projectionDelta = void 0;
            this.needsReset = true;
          }
          if (transition2)
            this.setOptions({ transition: transition2 });
        }
        relegate() {
          return this.getStack()?.relegate(this) || false;
        }
        resetSkewAndRotation() {
          const { visualElement } = this.options;
          if (!visualElement)
            return;
          const { latestValues } = visualElement;
          if (!hasDistortingTransform(latestValues))
            return;
          const resetValues = {};
          for (let i = 0; i < distortingTransforms.length; i++) {
            resetDistortingTransform(distortingTransforms[i], visualElement, resetValues, this.animationValues);
          }
          for (let i = 0; i < angleTransforms.length; i++) {
            resetDistortingTransform(angleTransforms[i], visualElement, resetValues, this.animationValues);
          }
          visualElement.render();
          for (const key in resetValues) {
            visualElement.setStaticValue(key, resetValues[key]);
            if (this.animationValues) {
              this.animationValues[key] = resetValues[key];
            }
          }
          visualElement.scheduleRender();
        }
        applyProjectionStyles(targetStyle, styleProp) {
          if (!this.instance || this.isSVG)
            return;
          const lead = this.getLead();
          if (!this.isVisible && lead !== this) {
            targetStyle.visibility = "hidden";
            return;
          }
          const transformTemplate = this.getTransformTemplate();
          if (this.needsReset) {
            this.needsReset = false;
            targetStyle.visibility = "";
            targetStyle.opacity = "";
            targetStyle.pointerEvents = resolveMotionValue(styleProp?.pointerEvents) || "";
            targetStyle.transform = transformTemplate ? transformTemplate(this.latestValues, "") : "none";
            return;
          }
          if (!this.projectionDelta || !this.layout || !lead.target) {
            if (this.options.layoutId || this.needsShow) {
              this.needsShow = false;
              targetStyle.visibility = "";
              targetStyle.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1;
              targetStyle.pointerEvents = resolveMotionValue(styleProp?.pointerEvents) || "";
            }
            if (this.hasProjected && !hasTransform(this.latestValues)) {
              targetStyle.transform = transformTemplate ? transformTemplate({}, "") : "none";
              this.hasProjected = false;
            }
            return;
          }
          targetStyle.visibility = "";
          const valuesToRender = lead.animationValues || lead.latestValues;
          this.applyTransformsToTarget();
          let transform2 = buildProjectionTransform(this.projectionDeltaWithTransform, this.treeScale, valuesToRender);
          if (transformTemplate) {
            transform2 = transformTemplate(valuesToRender, transform2);
          }
          targetStyle.transform = transform2;
          const { x, y } = this.projectionDelta;
          targetStyle.transformOrigin = `${x.origin * 100}% ${y.origin * 100}% 0`;
          if (lead.animationValues) {
            targetStyle.opacity = lead === this ? valuesToRender.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : valuesToRender.opacityExit;
          } else {
            targetStyle.opacity = lead === this ? valuesToRender.opacity !== void 0 ? valuesToRender.opacity : "" : valuesToRender.opacityExit !== void 0 ? valuesToRender.opacityExit : 0;
          }
          for (const key in scaleCorrectors) {
            if (valuesToRender[key] === void 0)
              continue;
            const { correct, applyTo, isCSSVariable } = scaleCorrectors[key];
            const corrected = transform2 === "none" ? valuesToRender[key] : correct(valuesToRender[key], lead);
            if (applyTo) {
              const num = applyTo.length;
              for (let i = 0; i < num; i++) {
                targetStyle[applyTo[i]] = corrected;
              }
            } else {
              if (isCSSVariable) {
                this.options.visualElement.renderState.vars[key] = corrected;
              } else {
                targetStyle[key] = corrected;
              }
            }
          }
          if (this.options.layoutId) {
            targetStyle.pointerEvents = lead === this ? resolveMotionValue(styleProp?.pointerEvents) || "" : "none";
          }
        }
        clearSnapshot() {
          this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
        }
        // Only run on root
        resetTree() {
          this.root.nodes.forEach((node) => node.currentAnimation?.stop());
          this.root.nodes.forEach(clearMeasurements);
          this.root.sharedNodes.clear();
        }
      };
    }
    function updateLayout(node) {
      node.updateLayout();
      followDraggedAncestor(node);
    }
    function notifyLayoutUpdate(node) {
      const snapshot = node.resumeFrom?.snapshot || node.snapshot;
      if (node.isLead() && node.layout && snapshot && node.hasListeners("didUpdate")) {
        const { layoutBox: layout2, measuredBox: measuredLayout } = node.layout;
        const { animationType } = node.options;
        const isShared = snapshot.source !== node.layout.source;
        const resizeSnapshot = (box, to) => {
          if (animationType === "size") {
            eachAxis((axis) => {
              const length = calcLength(box[axis]);
              box[axis].min = to[axis].min;
              box[axis].max = box[axis].min + length;
            });
          } else if (animationType === "x" || animationType === "y") {
            const snapAxis = animationType === "x" ? "y" : "x";
            copyAxisInto(box[snapAxis], to[snapAxis]);
          } else if (shouldAnimatePositionOnly(animationType, snapshot.layoutBox, layout2)) {
            eachAxis((axis) => {
              const length = calcLength(to[axis]);
              box[axis].max = box[axis].min + length;
              if (node.relativeTarget && !node.currentAnimation) {
                node.isProjectionDirty = true;
                node.relativeTarget[axis].max = node.relativeTarget[axis].min + length;
              }
            });
          }
        };
        const snapshotBox = isShared ? snapshot.measuredBox : snapshot.layoutBox;
        resizeSnapshot(snapshotBox, layout2);
        const layoutDelta = createDelta();
        calcBoxDelta(layoutDelta, layout2, snapshot.layoutBox);
        const visualDelta = createDelta();
        calcBoxDelta(visualDelta, isShared ? node.applyTransform(measuredLayout, true) : layout2, snapshotBox);
        const hasLayoutChanged = !isDeltaZero(layoutDelta);
        let hasRelativeLayoutChanged = false;
        const relativeParent = node.getClosestProjectingParent();
        if (!isShared || relativeParent?.options.layoutRoot && node.resumeFrom?.path.includes(relativeParent)) {
          if (relativeParent && !relativeParent.resumeFrom) {
            const { snapshot: parentSnapshot, layout: parentLayout } = relativeParent;
            if (parentSnapshot && parentLayout) {
              const anchor = node.options.layoutAnchor || void 0;
              const relativeSnapshot = createBox();
              calcRelativePosition(relativeSnapshot, isShared ? node.resumeFrom.applyTransform(snapshot.layoutBox, true, void 0, true, relativeParent.depth + 1) : snapshot.layoutBox, parentSnapshot.layoutBox, anchor);
              const relativeLayout = createBox();
              calcRelativePosition(relativeLayout, layout2, parentLayout.layoutBox, anchor);
              isShared && resizeSnapshot(relativeSnapshot, relativeLayout);
              if (!boxEqualsRounded(relativeSnapshot, relativeLayout)) {
                hasRelativeLayoutChanged = true;
              }
              if (relativeParent.options.layoutRoot) {
                node.relativeTarget = relativeLayout;
                node.relativeTargetOrigin = relativeSnapshot;
                node.relativeParent = relativeParent;
              }
            }
          }
        }
        node.notifyListeners("didUpdate", {
          layout: layout2,
          snapshot,
          delta: visualDelta,
          layoutDelta,
          hasLayoutChanged,
          hasRelativeLayoutChanged
        });
      } else if (node.isLead()) {
        node.options.onExitComplete?.();
      }
      node.options.transition = void 0;
    }
    function propagateDirtyNodes(node) {
      statsBuffer.countProjection?.(0);
      if (!node.parent)
        return;
      if (!node.isProjecting()) {
        node.isProjectionDirty = node.parent.isProjectionDirty;
      }
      node.isSharedProjectionDirty || (node.isSharedProjectionDirty = Boolean(node.isProjectionDirty || node.parent.isProjectionDirty || node.parent.isSharedProjectionDirty));
      node.isTransformDirty || (node.isTransformDirty = node.parent.isTransformDirty);
    }
    function cleanDirtyNodes(node) {
      node.isProjectionDirty = node.isSharedProjectionDirty = node.isTransformDirty = false;
    }
    function clearSnapshot(node) {
      node.clearSnapshot();
    }
    function clearMeasurements(node) {
      node.clearMeasurements();
    }
    function forceLayoutMeasure(node) {
      node.isLayoutDirty = true;
      node.updateLayout();
    }
    function clearIsLayoutDirty(node) {
      node.isLayoutDirty = false;
    }
    function followDraggedAncestor(node) {
      const { snapshot, dragAncestor } = node;
      const to = dragAncestor?.isAnimationBlocked && dragAncestor.layout;
      if (!snapshot || !to || node.resumeFrom || node.isAnimationBlocked)
        return;
      const from = dragAncestor.dragSnapshot;
      eachAxis((axis) => translateAxis(snapshot.layoutBox[axis], to.layoutBox[axis].min - from.layoutBox[axis].min));
    }
    function ensureDraggedNodesSnapshotted(node) {
      if (node.isAnimationBlocked && node.layout && !node.isLayoutDirty) {
        node.snapshot = node.dragSnapshot || node.layout;
        node.isLayoutDirty = true;
      }
    }
    function syncRelativeLayout(node) {
      if (node.relativeTarget && node.relativeParent?.isLayoutDirty) {
        if (node.currentAnimation) {
          node.isLayoutDirty = true;
        } else {
          node.targetDelta = void 0;
          node.removeRelativeTarget();
        }
      }
    }
    function resetTransformStyle(node) {
      const { visualElement } = node.options;
      if (visualElement?.getProps().onBeforeLayoutMeasure) {
        visualElement.notify("BeforeLayoutMeasure");
      }
      node.resetTransform();
    }
    function finishAnimation(node) {
      node.finishAnimation();
      node.targetDelta = node.relativeTarget = node.target = void 0;
      node.isProjectionDirty = true;
    }
    function resolveTargetDelta(node) {
      node.resolveTargetDelta();
    }
    function calcProjection(node) {
      node.calcProjection();
    }
    function resetSkewAndRotation(node) {
      node.resetSkewAndRotation();
    }
    function edgesToDelta(output, delta, layout2, min, max) {
      const length = layout2.max - layout2.min;
      const scale2 = length ? Math.max(0, (length + max - min) / length) : 1;
      const origin = output.originPoint = delta.originPoint;
      output.origin = delta.origin;
      output.scale = scale2;
      output.translate = layout2.min + min - (origin + (layout2.min - origin) * scale2);
    }
    function mixAxisDeltaLinear(output, delta, p) {
      output.translate = mixNumber(delta.translate, 0, p);
      output.scale = mixNumber(delta.scale, 1, p);
      output.origin = delta.origin;
      output.originPoint = delta.originPoint;
    }
    function mixAxis(output, from, to, p) {
      output.min = mixNumber(from.min, to.min, p);
      output.max = mixNumber(from.max, to.max, p);
    }
    function mixBox(output, from, to, p) {
      mixAxis(output.x, from.x, to.x, p);
      mixAxis(output.y, from.y, to.y, p);
    }
    function hasOpacityCrossfade(node) {
      return node.animationValues?.opacityExit !== void 0;
    }
    var defaultLayoutTransition = {
      duration: 0.45,
      ease: [0.4, 0, 0.1, 1]
    };
    function alignAxis(output, from, layout2) {
      output.max = calcLength(layout2) + (output.min = from.min);
    }
    function shouldAnimatePositionOnly(animationType, snapshot, layout2) {
      return animationType === "position" || animationType === "preserve-aspect" && !isNear2(aspectRatio(snapshot), aspectRatio(layout2), 0.2);
    }
    function checkNodeWasScrollRoot(node) {
      return node !== node.root && node.scroll?.wasRoot;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-dom-event.mjs
    function addDomEvent(target, eventName, handler, options = { passive: true }) {
      target.addEventListener(eventName, handler, options);
      return () => target.removeEventListener(eventName, handler, options);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
    var DocumentProjectionNode = /* @__PURE__ */ createProjectionNode({
      attachResizeListener: (ref, notify) => addDomEvent(ref, "resize", notify),
      measureScroll: measureDocumentScroll,
      checkIsScrollRoot: () => true
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/root.mjs
    var rootProjectionNode = {
      current: void 0
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/projection/node/HTMLProjectionNode.mjs
    var HTMLProjectionNode = /* @__PURE__ */ createProjectionNode({
      measureScroll: (instance) => ({
        x: instance.scrollLeft,
        y: instance.scrollTop
      }),
      defaultParent: () => {
        if (!rootProjectionNode.current) {
          const documentNode = new DocumentProjectionNode({});
          documentNode.mount(window);
          documentNode.setOptions({ layoutScroll: true });
          rootProjectionNode.current = documentNode;
        }
        return rootProjectionNode.current;
      },
      resetTransform: (instance, value) => {
        instance.style.transform = value !== void 0 ? value : "none";
      },
      checkIsScrollRoot: (instance) => window.getComputedStyle(instance).position === "fixed"
    });

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/store.mjs
    var visualElementStore = /* @__PURE__ */ new WeakMap();

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
    function isAnimationControls(v) {
      return v !== null && typeof v === "object" && typeof v.start === "function";
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
    function isVariantLabel(v) {
      return typeof v === "string" || Array.isArray(v);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
    var variantPriorityOrder = [
      "animate",
      "whileInView",
      "whileFocus",
      "whileHover",
      "whileTap",
      "whileDrag",
      "whilePinch",
      "exit"
    ];
    var variantProps = /* @__PURE__ */ ["initial"].concat(variantPriorityOrder);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
    function isControllingVariants(props) {
      if (isAnimationControls(props.animate))
        return true;
      for (let i = 0; i < variantProps.length; i++) {
        if (isVariantLabel(props[variantProps[i]])) {
          return true;
        }
      }
      return false;
    }
    function isVariantNode(props) {
      return Boolean(isControllingVariants(props) || props.variants);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
    function updateMotionValuesFromProps(element, next, prev) {
      for (const key in next) {
        const nextValue = next[key];
        const prevValue = prev[key];
        if (isMotionValue(nextValue)) {
          element.addValue(key, nextValue);
        } else if (isMotionValue(prevValue)) {
          element.addValue(key, motionValue(nextValue, { owner: element }));
        } else if (prevValue !== nextValue) {
          if (element.hasValue(key)) {
            const existingValue = element.getValue(key);
            if (existingValue.liveStyle === true) {
              existingValue.jump(nextValue);
            } else if (!existingValue.hasAnimated) {
              existingValue.set(nextValue);
            }
          } else {
            const latestValue = element.getStaticValue(key);
            element.addValue(key, motionValue(latestValue !== void 0 ? latestValue : nextValue, { owner: element }));
          }
        }
      }
      for (const key in prev) {
        if (next[key] === void 0)
          element.removeValue(key);
      }
      return next;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
    var prefersReducedMotion = { current: null };
    var hasReducedMotionListener = { current: false };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs
    var isBrowser3 = typeof window !== "undefined";
    function initPrefersReducedMotion() {
      hasReducedMotionListener.current = true;
      if (!isBrowser3)
        return;
      if (window.matchMedia) {
        const motionMediaQuery = window.matchMedia("(prefers-reduced-motion)");
        const setReducedMotionPreferences = () => prefersReducedMotion.current = motionMediaQuery.matches;
        motionMediaQuery.addEventListener("change", setReducedMotionPreferences);
        setReducedMotionPreferences();
      } else {
        prefersReducedMotion.current = false;
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/VisualElement.mjs
    var propEventHandlers = [
      "AnimationStart",
      "AnimationComplete",
      "Update",
      "BeforeLayoutMeasure",
      "LayoutMeasure",
      "LayoutAnimationStart",
      "LayoutAnimationComplete"
    ];
    var featureDefinitions = {};
    function setFeatureDefinitions(definitions) {
      featureDefinitions = definitions;
    }
    function getFeatureDefinitions() {
      return featureDefinitions;
    }
    var VisualElement = class {
      /**
       * This method takes React props and returns found MotionValues. For example, HTML
       * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
       *
       * This isn't an abstract method as it needs calling in the constructor, but it is
       * intended to be one.
       */
      scrapeMotionValuesFromProps(_props, _prevProps, _visualElement) {
        return {};
      }
      constructor({ parent, props, presenceContext, reducedMotionConfig, skipAnimations, blockInitialAnimation, visualState }, options = {}) {
        this.current = null;
        this.children = /* @__PURE__ */ new Set();
        this.isVariantNode = false;
        this.isControllingVariants = false;
        this.shouldReduceMotion = null;
        this.shouldSkipAnimations = false;
        this.values = /* @__PURE__ */ new Map();
        this.KeyframeResolver = KeyframeResolver;
        this.features = {};
        this.valueSubscriptions = /* @__PURE__ */ new Map();
        this.prevMotionValues = {};
        this.hasBeenMounted = false;
        this.events = {};
        this.propEventSubscriptions = {};
        this.notifyUpdate = () => this.notify("Update", this.latestValues);
        this.render = () => {
          if (!this.current)
            return;
          this.triggerBuild();
          this.renderInstance(this.current, this.renderState, this.props.style, this.projection);
        };
        this.renderScheduledAt = 0;
        this.scheduleRender = () => {
          const now2 = time.now();
          if (this.renderScheduledAt < now2) {
            this.renderScheduledAt = now2;
            frame.render(this.render, false, true);
          }
        };
        const { latestValues, renderState } = visualState;
        this.latestValues = latestValues;
        this.baseTarget = { ...latestValues };
        this.initialValues = props.initial ? { ...latestValues } : {};
        this.renderState = renderState;
        this.parent = parent;
        this.props = props;
        this.presenceContext = presenceContext;
        this.depth = parent ? parent.depth + 1 : 0;
        this.reducedMotionConfig = reducedMotionConfig;
        this.skipAnimationsConfig = skipAnimations;
        this.options = options;
        this.blockInitialAnimation = Boolean(blockInitialAnimation);
        this.isControllingVariants = isControllingVariants(props);
        this.isVariantNode = isVariantNode(props);
        if (this.isVariantNode) {
          this.variantChildren = /* @__PURE__ */ new Set();
        }
        this.manuallyAnimateOnMount = Boolean(parent && parent.current);
        const { willChange, ...initialMotionValues } = this.scrapeMotionValuesFromProps(props, {}, this);
        for (const key in initialMotionValues) {
          const value = initialMotionValues[key];
          if (latestValues[key] !== void 0 && isMotionValue(value)) {
            value.set(latestValues[key]);
          }
        }
      }
      mount(instance) {
        const presence = this.presenceContext;
        if (this.hasBeenMounted && presence?.isPresent !== false && !presence?.keepValuesOnRemount) {
          for (const key in this.initialValues) {
            this.values.get(key)?.jump(this.initialValues[key]);
            this.latestValues[key] = this.initialValues[key];
          }
        }
        this.current = instance;
        visualElementStore.set(instance, this);
        this.projection?.instance || this.projection?.mount(instance);
        if (this.isVariantNode && !this.isControllingVariants) {
          let node = this;
          do
            node = node.props.inherit !== false && node.parent;
          while (node && !node.isVariantNode);
          if (node) {
            const { variantChildren } = node;
            variantChildren.add(this);
            this.removeFromVariantTree = () => variantChildren.delete(this);
          }
        }
        this.values.forEach((value, key) => this.bindToMotionValue(key, value));
        if (this.reducedMotionConfig === "never") {
          this.shouldReduceMotion = false;
        } else if (this.reducedMotionConfig === "always") {
          this.shouldReduceMotion = true;
        } else {
          if (!hasReducedMotionListener.current) {
            initPrefersReducedMotion();
          }
          this.shouldReduceMotion = prefersReducedMotion.current;
        }
        if (false) {
          warnOnce(this.shouldReduceMotion !== true, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled");
        }
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
        this.parent?.addChild(this);
        this.update(this.props, this.presenceContext);
        this.hasBeenMounted = true;
      }
      unmount() {
        this.projection?.unmount();
        cancelFrame(this.notifyUpdate);
        cancelFrame(this.render);
        this.valueSubscriptions.forEach((remove) => remove());
        this.valueSubscriptions.clear();
        this.removeFromVariantTree?.();
        this.parent?.removeChild(this);
        for (const key in this.events) {
          this.events[key].clear();
        }
        for (const key in this.features) {
          const feature = this.features[key];
          if (feature) {
            feature.unmount();
            feature.isMounted = false;
          }
        }
        this.current = null;
      }
      addChild(child) {
        this.children.add(child);
        (this.enteringChildren || (this.enteringChildren = /* @__PURE__ */ new Set())).add(child);
      }
      removeChild(child) {
        this.children.delete(child);
        this.enteringChildren?.delete(child);
      }
      bindToMotionValue(key, value) {
        this.valueSubscriptions.get(key)?.();
        if (value.accelerate && acceleratedValues.has(key) && this.current instanceof HTMLElement) {
          const { factory, keyframes: keyframes2, times, ease: ease2, duration } = value.accelerate;
          const animation = new NativeAnimation({
            element: this.current,
            name: key,
            keyframes: keyframes2,
            times,
            ease: ease2,
            duration: secondsToMilliseconds(duration)
          });
          const cleanup = factory(animation);
          this.valueSubscriptions.set(key, () => {
            cleanup();
            animation.cancel();
          });
          return;
        }
        const valueIsTransform = transformProps.has(key);
        if (valueIsTransform && this.onBindTransform) {
          this.onBindTransform();
        }
        const removeOnChange = value.on("change", (latestValue) => {
          this.latestValues[key] = latestValue;
          this.props.onUpdate && frame.preRender(this.notifyUpdate);
          if (valueIsTransform) {
            if (this.projection) {
              this.projection.isTransformDirty = true;
            }
            transformGroups.get(this.current)?.check();
          }
          this.scheduleRender();
        });
        let removeSyncCheck;
        if (typeof window !== "undefined" && window.MotionCheckAppearSync) {
          removeSyncCheck = window.MotionCheckAppearSync(this, key, value);
        }
        this.valueSubscriptions.set(key, () => {
          removeOnChange();
          removeSyncCheck?.();
        });
      }
      sortNodePosition(other) {
        if (!this.current || !other.current || !this.sortInstanceNodePosition || this.type !== other.type) {
          return 0;
        }
        return this.sortInstanceNodePosition(this.current, other.current);
      }
      updateFeatures() {
        let key = "animation";
        for (key in featureDefinitions) {
          const featureDefinition = featureDefinitions[key];
          if (!featureDefinition)
            continue;
          const { isEnabled, Feature: FeatureConstructor } = featureDefinition;
          if (!this.features[key] && FeatureConstructor && isEnabled(this.props)) {
            this.features[key] = new FeatureConstructor(this);
          }
          if (this.features[key]) {
            const feature = this.features[key];
            if (feature.isMounted) {
              feature.update();
            } else {
              feature.mount();
              feature.isMounted = true;
            }
          }
        }
      }
      triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props);
      }
      /**
       * Measure the current viewport box with or without transforms.
       * Only measures axis-aligned boxes, rotate and skew must be manually
       * removed with a re-render to work.
       */
      measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : createBox();
      }
      getStaticValue(key) {
        return this.latestValues[key];
      }
      setStaticValue(key, value) {
        this.latestValues[key] = value;
      }
      /**
       * Update the provided props. Ensure any newly-added motion values are
       * added to our map, old ones removed, and listeners updated.
       */
      update(props, presenceContext) {
        const { transformTemplate, onUpdate } = this.props;
        if (props.transformTemplate || transformTemplate) {
          this.scheduleRender();
        }
        if (props.transformTemplate && !transformTemplate || props.onUpdate && !onUpdate) {
          transformGroups.get(this.current)?.demote();
        }
        this.prevProps = this.props;
        this.props = props;
        this.prevPresenceContext = this.presenceContext;
        this.presenceContext = presenceContext;
        for (let i = 0; i < propEventHandlers.length; i++) {
          const key = propEventHandlers[i];
          this.propEventSubscriptions[key]?.();
          delete this.propEventSubscriptions[key];
          const listenerName = "on" + key;
          const listener = props[listenerName];
          if (listener) {
            this.propEventSubscriptions[key] = this.on(key, listener);
          }
        }
        this.prevMotionValues = updateMotionValuesFromProps(this, this.scrapeMotionValuesFromProps(props, this.prevProps || {}, this), this.prevMotionValues);
        this.handleChildMotionValue?.();
      }
      getProps() {
        return this.props;
      }
      /**
       * Returns the variant definition with a given name.
       */
      getVariant(name) {
        return this.props.variants?.[name];
      }
      /**
       * Returns the defined default transition on this component.
       */
      getDefaultTransition() {
        return this.props.transition;
      }
      getTransformPagePoint() {
        return this.props.transformPagePoint;
      }
      /**
       * Add a motion value and bind it to this visual element.
       */
      addValue(key, value) {
        const existingValue = this.values.get(key);
        if (value !== existingValue) {
          if (existingValue)
            this.removeValue(key);
          this.bindToMotionValue(key, value);
          this.values.set(key, value);
          const latest = value.get();
          if (latest !== void 0)
            this.latestValues[key] = latest;
        }
      }
      /**
       * Remove a motion value and unbind any active subscriptions.
       */
      removeValue(key) {
        this.values.delete(key);
        this.valueSubscriptions.get(key)?.();
        this.valueSubscriptions.delete(key);
        delete this.latestValues[key];
        this.removeValueFromRenderState(key, this.renderState);
      }
      /**
       * Check whether we have a motion value for this key
       */
      hasValue(key) {
        return this.values.has(key);
      }
      getValue(key, defaultValue) {
        let value = this.props.values?.[key];
        if (value)
          return value;
        value = this.values.get(key);
        if (value === void 0 && defaultValue !== void 0) {
          value = motionValue(defaultValue ?? this.getDefaultValue?.(key), {
            owner: this
          });
          this.addValue(key, value);
        }
        return value;
      }
      /**
       * If we're trying to animate to a previously unencountered value,
       * we need to check for it in our state and as a last resort read it
       * directly from the instance (which might have performance implications).
       */
      readValue(key, target) {
        let value = this.latestValues[key] !== void 0 || !this.current ? this.latestValues[key] : this.getBaseTargetFromProps(this.props, key) ?? this.readValueFromInstance(this.current, key, this.options);
        if (value !== void 0 && value !== null) {
          if (typeof value === "string" && (isNumericalString(value) || isZeroValueString(value))) {
            value = parseFloat(value);
          } else if (
            /**
             * If the value as read isn't animatable (e.g. "none") but
             * the target is, derive an animatable none from the target.
             * A value is animatable if it's a number or contains a
             * number or color, which is cheaper to check than trying
             * every value type in turn.
             */
            typeof value !== "number" && !complex.test(value) && complex.test(target)
          ) {
            value = getAnimatableNone2(key, target);
          }
          this.setBaseTarget(key, isMotionValue(value) ? value.get() : value);
        }
        return isMotionValue(value) ? value.get() : value;
      }
      /**
       * Set the base target to later animate back to. This is currently
       * only hydrated on creation and when we first read a value.
       */
      setBaseTarget(key, value) {
        this.baseTarget[key] = value;
      }
      on(eventName, callback) {
        return (this.events[eventName] || (this.events[eventName] = new SubscriptionManager())).add(callback);
      }
      notify(eventName, ...args) {
        this.events[eventName]?.notify(...args);
      }
      scheduleRenderMicrotask() {
        microtask.render(this.render);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs
    var DOMVisualElement = class extends VisualElement {
      constructor() {
        super(...arguments);
        this.KeyframeResolver = DOMKeyframesResolver;
      }
      sortInstanceNodePosition(a, b) {
        return a.compareDocumentPosition(b) & 2 ? 1 : -1;
      }
      getBaseTargetFromProps(props, key) {
        const style = props.style;
        return style ? style[key] : void 0;
      }
      removeValueFromRenderState(key, { vars, style }) {
        delete vars[key];
        delete style[key];
      }
      handleChildMotionValue() {
        if (this.childSubscription) {
          this.childSubscription();
          delete this.childSubscription;
        }
        const { children } = this.props;
        if (isMotionValue(children)) {
          this.childSubscription = children.on("change", (latest) => {
            if (this.current) {
              this.current.textContent = `${latest}`;
            }
          });
        }
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/render.mjs
    function renderHTML(element, { style, vars }, styleProp, projection) {
      const elementStyle = element.style;
      let key;
      for (key in style) {
        elementStyle[key] = style[key];
      }
      projection?.applyProjectionStyles(elementStyle, styleProp);
      for (key in vars) {
        elementStyle.setProperty(key, vars[key]);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
    function isForcedMotionValue(key, { layout: layout2, layoutId }) {
      return transformProps.has(key) || key.startsWith("origin") || (layout2 || layoutId !== void 0) && (!!scaleCorrectors[key] || key === "opacity");
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
    function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
      const style = props.style;
      const prevStyle = prevProps?.style;
      const newValues = {};
      if (!style)
        return newValues;
      for (const key in style) {
        if (isMotionValue(style[key]) || prevStyle && isMotionValue(prevStyle[key]) || isForcedMotionValue(key, props) || visualElement?.getValue(key)?.liveStyle !== void 0) {
          newValues[key] = style[key];
        }
      }
      return newValues;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
    function getComputedStyle2(element) {
      return window.getComputedStyle(element);
    }
    var HTMLVisualElement = class extends DOMVisualElement {
      constructor() {
        super(...arguments);
        this.type = "html";
        this.renderInstance = renderHTML;
      }
      mount(instance) {
        super.mount(instance);
      }
      readValueFromInstance(instance, key) {
        if (transformProps.has(key)) {
          return this.projection?.isProjecting ? defaultTransformValue(key) : readTransformValue(instance, key);
        } else {
          const computedStyle = getComputedStyle2(instance);
          const value = (isCSSVariableName(key) ? computedStyle.getPropertyValue(key) : computedStyle[key]) || 0;
          return typeof value === "string" ? value.trim() : value;
        }
      }
      measureInstanceViewportBox(instance, { transformPagePoint }) {
        return measureViewportBox(instance, transformPagePoint);
      }
      build(renderState, latestValues, props) {
        buildHTMLStyles(renderState, latestValues, props.transformTemplate);
      }
      scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return scrapeMotionValuesFromProps(props, prevProps, visualElement);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs
    var isPrimaryPointer = (event) => {
      if (event.pointerType === "mouse") {
        return typeof event.button !== "number" || event.button <= 0;
      } else {
        return event.isPrimary !== false;
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/event-info.mjs
    function extractEventInfo(event) {
      return {
        point: {
          x: event.pageX,
          y: event.pageY
        }
      };
    }
    var addPointerInfo = (handler) => (event) => isPrimaryPointer(event) && handler(event, extractEventInfo(event));

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/events/add-pointer-event.mjs
    function addPointerEvent(target, eventName, handler, options) {
      return addDomEvent(target, eventName, addPointerInfo(handler), options);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-element.mjs
    var resizeHandlers = /* @__PURE__ */ new WeakMap();
    var observer;
    var getSize = (borderBoxAxis, svgAxis, htmlAxis) => (target, borderBoxSize) => {
      if (borderBoxSize && borderBoxSize[0]) {
        return borderBoxSize[0][borderBoxAxis + "Size"];
      } else if (isSVGElement(target) && "getBBox" in target) {
        return target.getBBox()[svgAxis];
      } else {
        return target[htmlAxis];
      }
    };
    var getWidth = /* @__PURE__ */ getSize("inline", "width", "offsetWidth");
    var getHeight = /* @__PURE__ */ getSize("block", "height", "offsetHeight");
    function notifyTarget({ target, borderBoxSize }) {
      resizeHandlers.get(target)?.forEach((handler) => {
        handler(target, {
          get width() {
            return getWidth(target, borderBoxSize);
          },
          get height() {
            return getHeight(target, borderBoxSize);
          }
        });
      });
    }
    function notifyAll(entries) {
      entries.forEach(notifyTarget);
    }
    function createResizeObserver() {
      if (typeof ResizeObserver === "undefined")
        return;
      observer = new ResizeObserver(notifyAll);
    }
    function resizeElement(target, handler) {
      if (!observer)
        createResizeObserver();
      const elements = resolveElements(target);
      elements.forEach((element) => {
        let elementHandlers = resizeHandlers.get(element);
        if (!elementHandlers) {
          elementHandlers = /* @__PURE__ */ new Set();
          resizeHandlers.set(element, elementHandlers);
        }
        elementHandlers.add(handler);
        observer?.observe(element);
      });
      return () => {
        elements.forEach((element) => {
          const elementHandlers = resizeHandlers.get(element);
          elementHandlers?.delete(handler);
          if (!elementHandlers?.size) {
            observer?.unobserve(element);
          }
        });
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/handle-window.mjs
    var windowCallbacks = /* @__PURE__ */ new Set();
    var windowResizeHandler;
    function createWindowResizeHandler() {
      windowResizeHandler = () => {
        const info = {
          get width() {
            return window.innerWidth;
          },
          get height() {
            return window.innerHeight;
          }
        };
        windowCallbacks.forEach((callback) => callback(info));
      };
      window.addEventListener("resize", windowResizeHandler);
    }
    function resizeWindow(callback) {
      windowCallbacks.add(callback);
      if (!windowResizeHandler)
        createWindowResizeHandler();
      return () => {
        windowCallbacks.delete(callback);
        if (!windowCallbacks.size && typeof windowResizeHandler === "function") {
          window.removeEventListener("resize", windowResizeHandler);
          windowResizeHandler = void 0;
        }
      };
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/resize/index.mjs
    function resize(a, b) {
      return addToScope(typeof a === "function" ? resizeWindow(a) : resizeElement(a, b));
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/distance.mjs
    var distance = (a, b) => Math.abs(a - b);
    function distance2D(a, b) {
      const xDelta = distance(a.x, b.x);
      const yDelta = distance(a.y, b.y);
      return Math.sqrt(xDelta ** 2 + yDelta ** 2);
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/pan/PanSession.mjs
    var overflowStyles = /* @__PURE__ */ new Set(["auto", "scroll"]);
    var PanSession = class {
      constructor(event, handlers, { transformPagePoint, contextWindow = window, dragSnapToOrigin = false, distanceThreshold = 3, element, immediate } = {}) {
        this.startEvent = null;
        this.lastMoveEvent = null;
        this.lastMoveEventInfo = null;
        this.lastRawMoveEventInfo = null;
        this.handlers = {};
        this.contextWindow = window;
        this.scrollPositions = /* @__PURE__ */ new Map();
        this.onElementScroll = (event2) => {
          this.handleScroll(event2.target);
        };
        this.onWindowScroll = () => {
          this.handleScroll(window);
        };
        this.updatePoint = () => {
          if (!(this.lastMoveEvent && this.lastMoveEventInfo))
            return;
          this.hasPendingMove = false;
          if (this.lastRawMoveEventInfo) {
            this.lastMoveEventInfo = transformPoint(this.lastRawMoveEventInfo, this.transformPagePoint);
          }
          const info2 = getPanInfo(this.lastMoveEventInfo, this.history);
          const isPanStarted = this.startEvent !== null;
          const isDistancePastThreshold = distance2D(info2.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
          if (!isPanStarted && !isDistancePastThreshold)
            return;
          const { point: point2 } = info2;
          this.history.push({ ...point2, timestamp: time.now() });
          const { onStart, onMove } = this.handlers;
          if (!isPanStarted) {
            onStart?.(this.lastMoveEvent, info2);
            this.startEvent = this.lastMoveEvent;
          }
          onMove?.(this.lastMoveEvent, info2);
        };
        this.handlePointerMove = (event2, info2) => {
          this.handleScroll(window);
          this.lastMoveEvent = event2;
          this.lastRawMoveEventInfo = info2;
          this.lastMoveEventInfo = transformPoint(info2, this.transformPagePoint);
          this.hasPendingMove = true;
          frame.update(this.updatePoint, true);
        };
        this.handlePointerUp = (event2, info2) => {
          this.hasPendingMove && this.updatePoint();
          this.end();
          const { onEnd, onSessionEnd, resumeAnimation } = this.handlers;
          if (this.dragSnapToOrigin || !this.startEvent) {
            resumeAnimation?.();
          }
          if (!(this.lastMoveEvent && this.lastMoveEventInfo))
            return;
          const panInfo = getPanInfo(event2.type === "pointercancel" ? this.lastMoveEventInfo : transformPoint(info2, this.transformPagePoint), this.history);
          this.startEvent && onEnd?.(event2, panInfo);
          onSessionEnd?.(event2, panInfo);
        };
        if (!isPrimaryPointer(event))
          return;
        this.dragSnapToOrigin = dragSnapToOrigin;
        this.handlers = handlers;
        this.transformPagePoint = transformPagePoint;
        this.distanceThreshold = immediate ? 0 : distanceThreshold;
        this.contextWindow = contextWindow || window;
        const info = extractEventInfo(event);
        const initialInfo = transformPoint(info, this.transformPagePoint);
        const { point } = initialInfo;
        this.history = [{ ...point, timestamp: time.now() }];
        const { onSessionStart } = handlers;
        onSessionStart && onSessionStart(event, getPanInfo(initialInfo, this.history));
        const eventOptions = { passive: true, capture: true };
        this.removeListeners = pipe(addPointerEvent(this.contextWindow, "pointermove", this.handlePointerMove, eventOptions), addPointerEvent(this.contextWindow, "pointerup", this.handlePointerUp, eventOptions), addPointerEvent(this.contextWindow, "pointercancel", this.handlePointerUp, eventOptions));
        if (element) {
          this.startScrollTracking(element);
        }
        if (immediate) {
          this.handlePointerMove(event, info);
          this.updatePoint();
        }
      }
      /**
       * Start tracking scroll on ancestors and window.
       */
      startScrollTracking(element) {
        let current = element.parentElement;
        while (current) {
          const style = getComputedStyle(current);
          if (overflowStyles.has(style.overflowX) || overflowStyles.has(style.overflowY)) {
            this.scrollPositions.set(current, getScroll(current));
          }
          current = current.parentElement;
        }
        this.scrollPositions.set(window, getScroll(window));
        this.removeScrollListeners = pipe(
          // Capture listener catches element scroll events as they bubble
          addDomEvent(window, "scroll", this.onElementScroll, {
            capture: true
          }),
          // Direct window scroll listener (window scroll doesn't bubble)
          addDomEvent(window, "scroll", this.onWindowScroll, {})
        );
      }
      /**
       * Handle scroll compensation during drag.
       *
       * For element scroll: adjusts history origin since pageX/pageY doesn't change.
       * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
       */
      handleScroll(target) {
        const initial = this.scrollPositions.get(target);
        if (!initial)
          return;
        const isWindow = target === window;
        const current = getScroll(target);
        const delta = { x: current.x - initial.x, y: current.y - initial.y };
        if (delta.x === 0 && delta.y === 0)
          return;
        if (isWindow) {
          if (this.lastMoveEventInfo) {
            this.lastMoveEventInfo.point.x += delta.x;
            this.lastMoveEventInfo.point.y += delta.y;
          }
        } else {
          if (this.history.length > 0) {
            this.history[0].x -= delta.x;
            this.history[0].y -= delta.y;
          }
        }
        this.scrollPositions.set(target, current);
        frame.update(this.updatePoint, true);
      }
      updateHandlers(handlers) {
        this.handlers = handlers;
      }
      end() {
        this.removeListeners?.();
        this.removeScrollListeners?.();
        this.scrollPositions.clear();
        cancelFrame(this.updatePoint);
      }
    };
    var getScroll = (target) => target === window ? { x: window.scrollX, y: window.scrollY } : {
      x: target.scrollLeft,
      y: target.scrollTop
    };
    function transformPoint(info, transformPagePoint) {
      return transformPagePoint ? { point: transformPagePoint(info.point) } : info;
    }
    function subtractPoint(a, b) {
      return { x: a.x - b.x, y: a.y - b.y };
    }
    function getPanInfo({ point }, history) {
      return {
        point,
        delta: subtractPoint(point, lastDevicePoint(history)),
        offset: subtractPoint(point, startDevicePoint(history)),
        velocity: getVelocity(history, 0.1)
      };
    }
    function startDevicePoint(history) {
      return history[0];
    }
    function lastDevicePoint(history) {
      return history[history.length - 1];
    }
    function getVelocity(history, timeDelta) {
      if (history.length < 2) {
        return { x: 0, y: 0 };
      }
      let i = history.length - 1;
      let timestampedPoint = null;
      const lastPoint = lastDevicePoint(history);
      while (i >= 0) {
        timestampedPoint = history[i];
        if (lastPoint.timestamp - timestampedPoint.timestamp > secondsToMilliseconds(timeDelta)) {
          break;
        }
        i--;
      }
      if (!timestampedPoint) {
        return { x: 0, y: 0 };
      }
      if (timestampedPoint === history[0] && history.length > 2 && lastPoint.timestamp - timestampedPoint.timestamp > secondsToMilliseconds(timeDelta) * 2) {
        timestampedPoint = history[1];
      }
      const seconds = millisecondsToSeconds(lastPoint.timestamp - timestampedPoint.timestamp);
      if (seconds === 0) {
        return { x: 0, y: 0 };
      }
      const currentVelocity = {
        x: (lastPoint.x - timestampedPoint.x) / seconds,
        y: (lastPoint.y - timestampedPoint.y) / seconds
      };
      if (currentVelocity.x === Infinity) {
        currentVelocity.x = 0;
      }
      if (currentVelocity.y === Infinity) {
        currentVelocity.y = 0;
      }
      return currentVelocity;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs
    var keyboardAccessibleElements = /* @__PURE__ */ new Set([
      "BUTTON",
      "INPUT",
      "SELECT",
      "TEXTAREA",
      "A"
    ]);
    function isElementKeyboardAccessible(element) {
      return keyboardAccessibleElements.has(element.tagName) || element.isContentEditable === true;
    }
    var textInputElements = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
    function isElementTextInput(element) {
      return textInputElements.has(element.tagName) || element.isContentEditable === true;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
    var isDragging = {
      x: false,
      y: false
    };
    function isDragActive() {
      return isDragging.x || isDragging.y;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
    function setDragLock(axis) {
      if (axis === "x" || axis === "y") {
        if (isDragging[axis]) {
          return null;
        } else {
          isDragging[axis] = true;
          return () => {
            isDragging[axis] = false;
          };
        }
      } else {
        if (isDragging.x || isDragging.y) {
          return null;
        } else {
          isDragging.x = isDragging.y = true;
          return () => {
            isDragging.x = isDragging.y = false;
          };
        }
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/utils/constraints.mjs
    function applyConstraints(point, { min, max }, elastic) {
      if (min !== void 0 && point < min) {
        point = elastic ? mixNumber(min, point, elastic.min) : Math.max(point, min);
      } else if (max !== void 0 && point > max) {
        point = elastic ? mixNumber(max, point, elastic.max) : Math.min(point, max);
      }
      return point;
    }
    function calcRelativeAxisConstraints(axis, min, max) {
      return {
        min: min !== void 0 ? axis.min + min : void 0,
        max: max !== void 0 ? axis.max + max - (axis.max - axis.min) : void 0
      };
    }
    function calcRelativeConstraints(layoutBox, { top, left, bottom, right }) {
      return {
        x: calcRelativeAxisConstraints(layoutBox.x, left, right),
        y: calcRelativeAxisConstraints(layoutBox.y, top, bottom)
      };
    }
    function calcViewportAxisConstraints(layoutAxis, constraintsAxis) {
      let min = constraintsAxis.min - layoutAxis.min;
      let max = constraintsAxis.max - layoutAxis.max;
      if (constraintsAxis.max - constraintsAxis.min < layoutAxis.max - layoutAxis.min) {
        [min, max] = [max, min];
      }
      return { min, max };
    }
    function calcViewportConstraints(layoutBox, constraintsBox) {
      return {
        x: calcViewportAxisConstraints(layoutBox.x, constraintsBox.x),
        y: calcViewportAxisConstraints(layoutBox.y, constraintsBox.y)
      };
    }
    function calcOrigin(source, target) {
      let origin = 0.5;
      const sourceLength = calcLength(source);
      const targetLength = calcLength(target);
      if (targetLength > sourceLength) {
        origin = progress(target.min, target.max - sourceLength, source.min);
      } else if (sourceLength > targetLength) {
        origin = progress(source.min, source.max - targetLength, target.min);
      }
      return clamp(0, 1, origin);
    }
    function rebaseAxisConstraints(layout2, constraints) {
      const relativeConstraints = {};
      if (constraints.min !== void 0) {
        relativeConstraints.min = constraints.min - layout2.min;
      }
      if (constraints.max !== void 0) {
        relativeConstraints.max = constraints.max - layout2.min;
      }
      return relativeConstraints;
    }
    var defaultElastic = 0.35;
    function resolveDragElastic(dragElastic = defaultElastic) {
      if (dragElastic === false) {
        dragElastic = 0;
      } else if (dragElastic === true) {
        dragElastic = defaultElastic;
      }
      return {
        x: resolveAxisElastic(dragElastic, "left", "right"),
        y: resolveAxisElastic(dragElastic, "top", "bottom")
      };
    }
    function resolveAxisElastic(dragElastic, minLabel, maxLabel) {
      return {
        min: resolvePointElastic(dragElastic, minLabel),
        max: resolvePointElastic(dragElastic, maxLabel)
      };
    }
    function resolvePointElastic(dragElastic, label2) {
      return typeof dragElastic === "number" ? dragElastic : dragElastic[label2] || 0;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/drag/VisualElementDragControls.mjs
    function measureScroll(projection) {
      let key = "";
      for (const node of projection.path) {
        node.scroll = void 0;
        node.updateScroll();
        const { scroll } = node;
        if (node !== projection.root && scroll) {
          key += scroll.offset.x + "," + scroll.offset.y + ",";
        }
      }
      return key;
    }
    var elementDragControls = /* @__PURE__ */ new WeakMap();
    var VisualElementDragControls = class {
      constructor(visualElement, readProps = () => visualElement.getProps()) {
        this.openDragLock = null;
        this.isDragging = false;
        this.currentDirection = null;
        this.originPoint = { x: 0, y: 0 };
        this.constraints = false;
        this.hasMutatedConstraints = false;
        this.elastic = createBox();
        this.latestPointerEvent = null;
        this.latestPanInfo = null;
        this.visualElement = visualElement;
        this.readProps = readProps;
      }
      start(originEvent, options = {}) {
        if (this.visualElement.presenceContext?.isPresent === false)
          return;
        const onSessionStart = (event) => {
          if (options.snapToCursor)
            this.snapToCursor(event);
          this.stopAnimation();
        };
        const onStart = (event, info) => {
          const { drag: drag2, dragConstraints, dragPropagation, onDragStart } = this.getProps();
          if (drag2 && !dragPropagation) {
            this.openDragLock?.();
            this.openDragLock = setDragLock(drag2);
            if (!this.openDragLock)
              return;
          }
          this.latestPointerEvent = event;
          this.latestPanInfo = info;
          this.isDragging = true;
          this.currentDirection = null;
          this.resolveConstraints();
          const { projection } = this.visualElement;
          if (projection) {
            projection.isAnimationBlocked = true;
            projection.target = void 0;
          }
          eachAxis((axis) => {
            let current = this.getAxisMotionValue(axis).get() || 0;
            if (isCSSVariableToken(current)) {
              current = getVariableValue(current, this.visualElement.current) || 0;
            }
            if (px.test(current)) {
              current = parseFloat(current);
            } else if (percent.test(current)) {
              const measuredAxis = projection?.layout?.layoutBox[axis];
              if (measuredAxis) {
                current = calcLength(measuredAxis) * (parseFloat(current) / 100);
              }
            }
            this.originPoint[axis] = current;
          });
          this.point = typeof dragConstraints === "function" && dragConstraints(this);
          if (onDragStart) {
            frame.update(() => onDragStart(event, info), false, true);
          }
          addValueToWillChange(this.visualElement, "transform");
          this.visualElement.animationState?.setActive("whileDrag", true);
        };
        const onMove = (event, info) => {
          this.latestPointerEvent = event;
          this.latestPanInfo = info;
          const { dragPropagation, dragDirectionLock, onDirectionLock, onDrag } = this.getProps();
          if (!dragPropagation && !this.openDragLock)
            return;
          const { offset } = info;
          if (dragDirectionLock && this.currentDirection === null) {
            this.currentDirection = getCurrentDirection(offset);
            if (this.currentDirection === null)
              return;
            onDirectionLock && onDirectionLock(this.currentDirection);
          }
          this.updateAxis("x", offset);
          this.updateAxis("y", offset);
          this.point && this.point.move();
          this.visualElement.render();
          if (onDrag) {
            frame.update(() => onDrag(event, info), false, true);
          }
        };
        const onSessionEnd = (event, info) => {
          this.latestPointerEvent = event;
          this.latestPanInfo = info;
          this.stop(event, info);
          this.latestPointerEvent = null;
          this.latestPanInfo = null;
        };
        const resumeAnimation = () => {
          const { dragSnapToOrigin: snap } = this.getProps();
          if (snap || this.constraints || this.point) {
            this.startAnimation({ x: 0, y: 0 });
          }
        };
        const { dragSnapToOrigin } = this.getProps();
        this.panSession = new PanSession(originEvent, {
          onSessionStart,
          onStart,
          onMove,
          onSessionEnd,
          resumeAnimation
        }, {
          ...options,
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin,
          contextWindow: this.visualElement.current?.ownerDocument.defaultView,
          element: this.visualElement.current
        });
      }
      /**
       * @param dragAxes - The axes to animate on release, if not the `drag`
       * prop's, e.g. when drag was disabled mid-gesture.
       */
      stop(event, panInfo, dragAxes) {
        const finalEvent = event || this.latestPointerEvent;
        const finalPanInfo = panInfo || this.latestPanInfo;
        const isDragging2 = this.isDragging;
        this.cancel();
        if (!isDragging2 || !finalPanInfo || !finalEvent)
          return;
        const { velocity } = finalPanInfo;
        this.startAnimation(velocity, dragAxes);
        const { onDragEnd } = this.getProps();
        if (onDragEnd) {
          frame.postRender(() => onDragEnd(finalEvent, finalPanInfo));
        }
      }
      cancel() {
        this.isDragging = false;
        const { projection, animationState } = this.visualElement;
        if (projection) {
          projection.isAnimationBlocked = false;
        }
        this.endPanSession();
        if (!this.getProps().dragPropagation && this.openDragLock) {
          this.openDragLock();
          this.openDragLock = null;
        }
        animationState?.setActive("whileDrag", false);
      }
      /**
       * Clean up the pan session without modifying other drag state.
       * This is used during unmount to ensure event listeners are removed
       * without affecting projection animations or drag locks.
       */
      endPanSession() {
        this.panSession?.end();
        this.panSession = void 0;
      }
      updateAxis(axis, offset) {
        const { drag: drag2 } = this.readProps();
        if (!offset || !shouldDrag(axis, drag2, this.currentDirection))
          return;
        const axisValue = this.getAxisMotionValue(axis);
        let next = this.originPoint[axis] + offset[axis];
        const constraints = this.constraints && this.constraints[axis];
        if (constraints) {
          next = applyConstraints(next, constraints, this.elastic[axis]);
        }
        this.point ? this.point[axis] = next : axisValue.set(next);
      }
      resolveConstraints() {
        const { dragConstraints, dragElastic } = this.getProps();
        const { projection } = this.visualElement;
        const layout2 = projection && (projection.layout || projection.measure(false));
        const prevConstraints = this.constraints;
        if (isElementConstraints(dragConstraints)) {
          if (!this.constraints || this.scroll !== measureScroll(projection)) {
            this.constraints = this.resolveRefConstraints();
          }
        } else {
          if (dragConstraints && layout2 && typeof dragConstraints === "object") {
            this.constraints = calcRelativeConstraints(layout2.layoutBox, dragConstraints);
          } else {
            this.constraints = false;
          }
        }
        this.elastic = resolveDragElastic(dragElastic);
        if (prevConstraints !== this.constraints && !isElementConstraints(dragConstraints) && layout2 && this.constraints && !this.hasMutatedConstraints) {
          eachAxis((axis) => {
            if (this.constraints !== false && this.getAxisMotionValue(axis)) {
              this.constraints[axis] = rebaseAxisConstraints(layout2.layoutBox[axis], this.constraints[axis]);
            }
          });
        }
      }
      resolveRefConstraints() {
        const { dragConstraints: constraints, onMeasureDragConstraints } = this.getProps();
        if (!isElementConstraints(constraints))
          return false;
        const constraintsElement = resolveConstraintsElement(constraints);
        const { projection } = this.visualElement;
        if (!projection || !projection.layout)
          return false;
        this.scroll = measureScroll(projection);
        const constraintsBox = measurePageBox(constraintsElement, projection.root, this.visualElement.getTransformPagePoint());
        let measuredConstraints = calcViewportConstraints(projection.layout.layoutBox, projection.removeElementScroll(constraintsBox));
        if (onMeasureDragConstraints) {
          const userConstraints = onMeasureDragConstraints(convertBoxToBoundingBox(measuredConstraints));
          this.hasMutatedConstraints = !!userConstraints;
          if (userConstraints) {
            measuredConstraints = convertBoundingBoxToBox(userConstraints);
          }
        }
        return measuredConstraints;
      }
      startAnimation(velocity, dragAxes) {
        const { drag: drag2, dragMomentum, dragElastic, dragTransition, dragSnapToOrigin, onDragTransitionEnd } = this.getProps();
        const options = {
          bounceStiffness: dragElastic ? 200 : 1e6,
          bounceDamping: dragElastic ? 40 : 1e7,
          timeConstant: 750,
          restDelta: 1,
          restSpeed: 10,
          ...dragTransition
        };
        const axisVelocity = (axis) => dragMomentum && !(this.point && dragSnapToOrigin) && shouldDrag(axis, dragAxes || drag2, this.currentDirection) ? velocity[axis] : 0;
        if (this.point && !dragSnapToOrigin) {
          return this.point.release({ x: axisVelocity("x"), y: axisVelocity("y") }, options).then(onDragTransitionEnd);
        }
        const constraints = this.constraints || {};
        const momentumAnimations = eachAxis((axis) => {
          if (!shouldDrag(axis, dragAxes || drag2, this.currentDirection)) {
            return;
          }
          let transition2 = constraints[axis] || {};
          if (dragSnapToOrigin === true || dragSnapToOrigin === axis)
            transition2 = { min: 0, max: 0 };
          const inertia2 = {
            type: "inertia",
            velocity: axisVelocity(axis),
            ...options,
            ...transition2
          };
          return this.startAxisValueAnimation(axis, inertia2);
        });
        return Promise.all(momentumAnimations).then(onDragTransitionEnd);
      }
      startAxisValueAnimation(axis, transition2) {
        const axisValue = this.getAxisMotionValue(axis);
        addValueToWillChange(this.visualElement, axis);
        return axisValue.start(animateMotionValue(axis, axisValue, 0, transition2, this.visualElement, false));
      }
      stopAnimation() {
        eachAxis((axis) => this.getAxisMotionValue(axis).stop());
      }
      /**
       * Drag works differently depending on which props are provided.
       *
       * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
       * - Otherwise, we apply the delta to the x/y motion values.
       */
      getAxisMotionValue(axis) {
        const dragKey = `_drag${axis.toUpperCase()}`;
        const props = this.readProps();
        const externalMotionValue = props[dragKey];
        return externalMotionValue ? externalMotionValue : this.visualElement.getValue(axis, this.visualElement.latestValues[axis] ?? 0);
      }
      /**
       * Measure the live box - projection.layout may or may not include the
       * drag transform, depending on when it was measured.
       */
      snapToCursor({ clientX, clientY }) {
        const { drag: drag2 } = this.getProps();
        const point = { x: clientX, y: clientY };
        const cursor = this.visualElement.getTransformPagePoint()?.(point) || point;
        const box = this.visualElement.measureViewportBox();
        eachAxis((axis) => {
          if (!shouldDrag(axis, drag2, this.currentDirection))
            return;
          const axisValue = this.getAxisMotionValue(axis);
          const { min, max } = box[axis];
          axisValue.set((axisValue.get() || 0) + cursor[axis] - mixNumber(min, max, 0.5));
        });
      }
      /**
       * When the viewport resizes we want to check if the measured constraints
       * have changed and, if so, reposition the element within those new constraints
       * relative to where it was before the resize.
       */
      scalePositionWithinConstraints() {
        if (!this.visualElement.current)
          return;
        const { drag: drag2, dragConstraints } = this.getProps();
        const { projection } = this.visualElement;
        if (!isElementConstraints(dragConstraints) || !projection || !this.constraints)
          return;
        this.stopAnimation();
        const constraints = this.constraints;
        const boxProgress = { x: 0, y: 0 };
        eachAxis((axis) => {
          const latest = this.getAxisMotionValue(axis).get();
          boxProgress[axis] = calcOrigin({ min: latest, max: latest }, constraints[axis]);
        });
        const { transformTemplate } = this.visualElement.getProps();
        this.visualElement.current.style.transform = transformTemplate ? transformTemplate({}, "") : "none";
        projection.root?.updateScroll();
        projection.updateLayout();
        this.constraints = false;
        this.resolveConstraints();
        eachAxis((axis) => {
          const axisValue = this.getAxisMotionValue(axis);
          if (!shouldDrag(axis, drag2, null) || !axisValue.get())
            return;
          const { min, max } = this.constraints[axis];
          axisValue.set(mixNumber(min, max, boxProgress[axis]));
        });
        this.visualElement.render();
      }
      addListeners() {
        if (!this.visualElement.current)
          return;
        elementDragControls.set(this.visualElement, this);
        const element = this.visualElement.current;
        const stopPointerListener = addPointerEvent(element, "pointerdown", (event) => {
          const { drag: drag2, dragListener = true } = this.getProps();
          const target = event.target;
          const isClickingTextInputChild = target !== element && isElementTextInput(target);
          if (drag2 && dragListener && !isClickingTextInputChild) {
            this.start(event);
          }
        });
        let stopResizeObservers;
        const measureDragConstraints = () => {
          const { dragConstraints } = this.getProps();
          const constraintsElement = isElementConstraints(dragConstraints) && resolveConstraintsElement(dragConstraints);
          if (constraintsElement) {
            this.constraints = this.resolveRefConstraints();
            if (!stopResizeObservers) {
              stopResizeObservers = startResizeObservers(element, constraintsElement, () => this.scalePositionWithinConstraints());
            }
          }
        };
        const { projection } = this.visualElement;
        const stopMeasureLayoutListener = projection.addEventListener("measure", measureDragConstraints);
        if (!projection.layout) {
          projection.root?.updateScroll();
          projection.updateLayout();
        }
        frame.read(measureDragConstraints);
        const stopResizeListener = addDomEvent(window, "resize", () => this.scalePositionWithinConstraints());
        const stopLayoutUpdateListener = projection.addEventListener("didUpdate", (({ delta, hasLayoutChanged }) => {
          if (this.isDragging && hasLayoutChanged) {
            eachAxis((axis) => {
              if (!shouldDrag(axis, this.getProps().drag, this.currentDirection))
                return;
              const motionValue2 = this.getAxisMotionValue(axis);
              this.originPoint[axis] += delta[axis].translate;
              motionValue2.set(motionValue2.get() + delta[axis].translate);
            });
            this.visualElement.render();
          }
        }));
        return () => {
          stopResizeListener();
          stopPointerListener();
          stopMeasureLayoutListener();
          stopLayoutUpdateListener();
          stopResizeObservers?.();
        };
      }
      getProps() {
        const props = this.readProps();
        const { dragElastic = defaultElastic, dragMomentum = true } = props;
        return { ...props, dragElastic, dragMomentum };
      }
    };
    function isElementConstraints(constraints) {
      return !!constraints && typeof constraints === "object" && ("current" in constraints || "nodeType" in constraints);
    }
    var resolveConstraintsElement = (constraints) => "current" in constraints ? constraints.current : constraints;
    function skipFirstCall(callback) {
      let isFirst = true;
      return () => {
        if (isFirst) {
          isFirst = false;
          return;
        }
        callback();
      };
    }
    function startResizeObservers(element, constraintsElement, onResize) {
      const stopElement = resize(element, skipFirstCall(onResize));
      const stopContainer = resize(constraintsElement, skipFirstCall(onResize));
      return () => {
        stopElement();
        stopContainer();
      };
    }
    function shouldDrag(direction, drag2, currentDirection) {
      return (drag2 === true || drag2 === direction) && (currentDirection === null || currentDirection === direction);
    }
    function getCurrentDirection(offset, lockThreshold = 10) {
      let direction = null;
      if (Math.abs(offset.y) > lockThreshold) {
        direction = "y";
      } else if (Math.abs(offset.x) > lockThreshold) {
        direction = "x";
      }
      return direction;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
    function setupGesture(elementOrSelector, options) {
      const elements = resolveElements(elementOrSelector);
      const gestureAbortController = new AbortController();
      const eventOptions = {
        passive: true,
        ...options,
        signal: gestureAbortController.signal
      };
      const cancel = addToScope(() => gestureAbortController.abort());
      return [elements, eventOptions, cancel];
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/hover.mjs
    function isValidHover(event) {
      return !(event.pointerType === "touch" || isDragActive());
    }
    function hover(elementOrSelector, onHoverStart, options = {}) {
      onHoverStart = bindToScope(onHoverStart);
      const [elements, eventOptions, cancel] = setupGesture(elementOrSelector, options);
      elements.forEach((element) => {
        let isPressed = false;
        let deferredHoverEnd = false;
        let hoverEndCallback;
        const removePointerLeave = () => {
          element.removeEventListener("pointerleave", onPointerLeave);
        };
        const endHover = (event) => {
          if (hoverEndCallback) {
            hoverEndCallback(event);
            hoverEndCallback = void 0;
          }
          removePointerLeave();
        };
        const onPointerUp = (event) => {
          isPressed = false;
          window.removeEventListener("pointerup", onPointerUp);
          window.removeEventListener("pointercancel", onPointerUp);
          if (deferredHoverEnd) {
            deferredHoverEnd = false;
            endHover(event);
          }
        };
        const onPointerDown = () => {
          isPressed = true;
          window.addEventListener("pointerup", onPointerUp, eventOptions);
          window.addEventListener("pointercancel", onPointerUp, eventOptions);
        };
        const onPointerLeave = (leaveEvent) => {
          if (leaveEvent.pointerType === "touch")
            return;
          if (isPressed) {
            deferredHoverEnd = true;
            return;
          }
          endHover(leaveEvent);
        };
        const onPointerEnter = (enterEvent) => {
          if (!isValidHover(enterEvent))
            return;
          deferredHoverEnd = false;
          const onHoverEnd = onHoverStart(element, enterEvent);
          if (typeof onHoverEnd !== "function")
            return;
          hoverEndCallback = onHoverEnd;
          element.addEventListener("pointerleave", onPointerLeave, eventOptions);
        };
        element.addEventListener("pointerenter", onPointerEnter, eventOptions);
        element.addEventListener("pointerdown", onPointerDown, eventOptions);
      });
      return cancel;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
    var isNodeOrChild = (parent, child) => {
      if (!child) {
        return false;
      } else if (parent === child) {
        return true;
      } else {
        return isNodeOrChild(parent, child.parentElement);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs
    var isPressing = /* @__PURE__ */ new WeakSet();

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
    function filterEvents(callback) {
      return (event) => {
        if (event.key !== "Enter")
          return;
        callback(event);
      };
    }
    function firePointerEvent(target, type) {
      target.dispatchEvent(new PointerEvent("pointer" + type, { isPrimary: true, bubbles: true }));
    }
    var enableKeyboardPress = (element, eventOptions) => {
      let isKeyPressing = false;
      const handleKeydown = filterEvents(() => {
        if (isKeyPressing || isPressing.has(element))
          return;
        isKeyPressing = true;
        firePointerEvent(element, "down");
      });
      const handleKeyup = filterEvents(() => {
        if (!isKeyPressing)
          return;
        isKeyPressing = false;
        firePointerEvent(element, "up");
      });
      element.addEventListener("keydown", handleKeydown, eventOptions);
      element.addEventListener("keyup", handleKeyup, eventOptions);
      element.addEventListener("blur", () => {
        element.removeEventListener("keydown", handleKeydown);
        element.removeEventListener("keyup", handleKeyup);
        if (isKeyPressing)
          firePointerEvent(element, "cancel");
      }, { ...eventOptions, once: true });
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/gestures/press/index.mjs
    function isValidPressEvent(event) {
      return isPrimaryPointer(event) && !isDragActive();
    }
    var claimedPointerDownEvents = /* @__PURE__ */ new WeakSet();
    var sequenceSlop = 100;
    var holdSlop = 8;
    var exceeds = (a, b, max) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) > max;
    var preventDefault = (event) => event.preventDefault();
    function press(targetOrSelector, onPressStart, options = {}) {
      onPressStart = bindToScope(onPressStart);
      const [targets, eventOptions, cancelEvents] = setupGesture(targetOrSelector, options);
      const sequences = /* @__PURE__ */ new WeakMap();
      const startPress = (startEvent) => {
        const target = startEvent.currentTarget;
        if (!isValidPressEvent(startEvent))
          return;
        if (claimedPointerDownEvents.has(startEvent))
          return;
        if (options.stopPropagation) {
          claimedPointerDownEvents.add(startEvent);
        }
        const { count: presses = 1, countTimeout = 0.3, hold = 0, repeat } = options;
        const downTime = time.now();
        const holdTime = secondsToMilliseconds(hold);
        const timeout = secondsToMilliseconds(countTimeout);
        let previous = sequences.get(target);
        if (previous?.expire(exceeds(previous.event, startEvent, sequenceSlop))) {
          previous = void 0;
        } else if (previous) {
          cancelFrame(previous.expire);
          sequences.delete(target);
        }
        const count2 = previous ? previous.count + 1 : 1;
        const isFinal = count2 >= presses;
        const isHeld = isFinal && (hold || repeat);
        let isActive = !hold;
        let repeats = 0;
        let handlers;
        isPressing.add(target);
        if (previous) {
          handlers = previous.handlers;
        } else {
          const result = onPressStart(target, startEvent);
          handlers = typeof result === "function" ? { onComplete: result } : result || {};
        }
        isFinal && isActive && handlers.onActive?.();
        const repeatTime = secondsToMilliseconds(repeat);
        let length = holdTime || repeatTime;
        let cycleEnd = downTime + length;
        let isCycleStart = true;
        const tick = () => {
          if (eventOptions.signal.aborted)
            return cancelFrame(tick);
          let progress2 = Math.min(1 - (cycleEnd - time.now()) / length, 1);
          if (isCycleStart && progress2 < 1)
            progress2 = 0;
          isCycleStart = false;
          handlers.onHold?.(progress2);
          if (progress2 < 1)
            return;
          if (isActive) {
            handlers.onRepeat?.(++repeats);
          } else {
            isActive = true;
            handlers.onActive?.();
          }
          if (repeat) {
            isCycleStart = true;
            cycleEnd += length = repeatTime;
          } else {
            cancelFrame(tick);
          }
        };
        const endEventOptions = { ...eventOptions, capture: true };
        const onPointerEnd = (endEvent, success) => {
          if (!isPrimaryPointer(endEvent))
            return;
          window.removeEventListener("pointerup", onPointerUp, endEventOptions);
          window.removeEventListener("pointercancel", onPointerCancel, endEventOptions);
          window.removeEventListener("pointermove", onPointerMove, endEventOptions);
          target.removeEventListener("contextmenu", preventDefault);
          cancelFrame(tick);
          isPressing.delete(target);
          if (isDragActive())
            success = false;
          if (success && !isFinal) {
            const end = time.now();
            const expire = (force) => {
              const isAborted = eventOptions.signal.aborted;
              if (isAborted || force === true || time.now() - end > timeout) {
                cancelFrame(expire);
                sequences.delete(target);
                isAborted || handlers.onComplete?.(endEvent, { success: false });
                return true;
              }
            };
            sequences.set(target, {
              count: count2,
              event: startEvent,
              handlers,
              expire
            });
            frame.update(expire, true);
          } else {
            handlers.onComplete?.(endEvent, {
              success: success && isActive
            });
          }
        };
        const onPointerUp = (upEvent) => {
          onPointerEnd(upEvent, target === window || target === document || options.useGlobalTarget || isNodeOrChild(target, upEvent.target));
        };
        const onPointerCancel = (cancelEvent) => {
          onPointerEnd(cancelEvent, false);
        };
        const onPointerMove = (moveEvent) => {
          if (isPrimaryPointer(moveEvent) && ((repeat || !isActive) && exceeds(startEvent, moveEvent, holdSlop) || presses > 1 && isDragActive())) {
            onPointerCancel(moveEvent);
          }
        };
        window.addEventListener("pointerup", onPointerUp, endEventOptions);
        window.addEventListener("pointercancel", onPointerCancel, endEventOptions);
        if (isHeld || presses > 1) {
          window.addEventListener("pointermove", onPointerMove, endEventOptions);
        }
        if (isHeld) {
          frame.update(tick, true);
          target.addEventListener("contextmenu", preventDefault, {
            ...eventOptions,
            passive: false
          });
        }
      };
      targets.forEach((target) => {
        const pointerDownTarget = options.useGlobalTarget ? window : target;
        pointerDownTarget.addEventListener("pointerdown", startPress, eventOptions);
        if (isHTMLElement(target)) {
          target.addEventListener("focus", () => enableKeyboardPress(target, eventOptions), eventOptions);
          if (!isElementKeyboardAccessible(target) && !target.hasAttribute("tabindex")) {
            target.tabIndex = 0;
          }
        }
      });
      return cancelEvents;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/utils/transform.mjs
    function transform(...args) {
      const useImmediate = !Array.isArray(args[0]);
      const argOffset = useImmediate ? 0 : -1;
      const inputValue = args[0 + argOffset];
      const inputRange = args[1 + argOffset];
      const outputRange = args[2 + argOffset];
      const options = args[3 + argOffset];
      const interpolator = interpolate(inputRange, outputRange, options);
      return useImmediate ? interpolator(inputValue) : interpolator;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/animation/FollowAnimation.mjs
    var active = /* @__PURE__ */ new Set();
    var tickAll = ({ timestamp }) => {
      active.forEach((animation) => animation.tick(timestamp));
    };
    var FollowAnimation = class extends WithPromise {
      constructor(options) {
        super();
        this.state = "idle";
        this.startTime = 0;
        this.currentTime = 0;
        this.started = false;
        this.hasNextTarget = false;
        this.nextTarget = 0;
        this.stop = () => {
          if (this.state === "idle")
            return;
          this.teardown();
          this.options.onStop?.();
        };
        this.options = options;
        this.factory = options.type;
        this.generator = this.factory(options);
        const { driver } = options;
        if (driver)
          this.driver = driver((timestamp) => this.tick(timestamp));
        this.startTime = this.now();
        this.state = "running";
        if (this.driver) {
          this.driver.start();
        } else {
          active.size || frame.update(tickAll, true);
          active.add(this);
        }
      }
      /**
       * Aim at a new target from wherever the animation has reached by the
       * next tick. `velocity` fixes the velocity to steer with, otherwise
       * the generator's is used.
       */
      setTarget(target, velocity) {
        this.nextTarget = target;
        this.nextVelocity = velocity;
        this.hasNextTarget = true;
      }
      /**
       * Steer towards new keyframes from the current position and velocity.
       * Springs are updated in place; other generators are recreated.
       */
      retarget(keyframes2, velocity) {
        const { options, generator } = this;
        options.keyframes = keyframes2;
        options.velocity = velocity;
        this.startTime = this.now();
        this.currentTime = 0;
        if (generator.retarget) {
          generator.retarget(keyframes2, velocity);
        } else {
          this.generator = this.factory(options);
        }
      }
      tick(timestamp) {
        const { options, hasNextTarget: retargeted } = this;
        const { delay: delay2 = 0, onUpdate, onPlay } = options;
        if (!this.started) {
          this.startTime = resolveStartTime(this.startTime, timestamp);
        }
        const elapsed = Math.round(timestamp - this.startTime) - delay2;
        const t = this.currentTime = Math.max(0, elapsed);
        const state = this.generator.next(t);
        const value = elapsed < 0 ? options.keyframes[0] : state.value;
        if (retargeted) {
          this.hasNextTarget = false;
          const { keyframes: keyframes2 } = options;
          keyframes2[0] = value;
          keyframes2[1] = this.nextTarget;
          this.retarget(keyframes2, this.nextVelocity ?? this.getGeneratorVelocity());
        }
        if (retargeted || !this.started) {
          this.started = true;
          onPlay?.();
        }
        if (this.state !== "running")
          return;
        onUpdate?.(value);
        if (state.done && elapsed >= 0 && !retargeted && !this.hasNextTarget && this.state === "running") {
          this.notifyFinished();
          this.teardown();
          this.state = "finished";
          options.onComplete?.();
        }
      }
      getGeneratorVelocity() {
        return calcGeneratorVelocity(this.generator, this.currentTime, this.options.velocity);
      }
      now() {
        return this.driver ? this.driver.now() : time.now();
      }
      teardown() {
        this.state = "idle";
        if (this.driver) {
          this.driver.stop();
        } else {
          active.delete(this);
          active.size || cancelFrame(tickAll);
        }
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/utils/follow.mjs
    function follow(value, source, options) {
      const initialValue = value.get();
      let activeAnimation = null;
      let set;
      const unit = typeof initialValue === "string" ? initialValue.replace(/[\d.-]/g, "") : void 0;
      const onUpdate = (v) => set(unit ? v + unit : v);
      const onPlay = () => value["events"].animationStart?.notify();
      const stopAnimation = () => {
        if (activeAnimation) {
          activeAnimation.stop();
          activeAnimation = null;
        }
        value.animation = void 0;
      };
      value.attach((v, safeSet) => {
        set = safeSet;
        const target = asNumber(v);
        if (activeAnimation?.state === "running") {
          activeAnimation.setTarget(target, options.velocity);
          return;
        }
        const current = asNumber(value.get());
        const velocity = activeAnimation ? activeAnimation.getGeneratorVelocity() : value.getVelocity();
        stopAnimation();
        if (current === target)
          return;
        const animationOptions = {
          keyframes: [current, target],
          velocity,
          restDelta: 1e-3,
          restSpeed: 0.01,
          ...options,
          onUpdate
        };
        const animation = activeAnimation = new FollowAnimation({
          ...animationOptions,
          onPlay
        });
        value.animation = animation;
        animation.then(() => {
          if (activeAnimation !== animation)
            return;
          activeAnimation = null;
          value.animation = void 0;
          value["events"].animationComplete?.notify();
        });
      }, stopAnimation);
      if (isMotionValue(source)) {
        let skipNextAnimation = options.skipInitialAnimation === true;
        const onSourceChange = (v) => {
          if (skipNextAnimation) {
            skipNextAnimation = false;
            value.jump(parseValue(v, unit), false);
          } else {
            value.set(parseValue(v, unit));
          }
        };
        const removeSourceOnChange = source.on("change", onSourceChange);
        const latest = source.get();
        if (asNumber(latest) - asNumber(value.get()))
          onSourceChange(latest);
        const removeValueOnDestroy = value.on("destroy", removeSourceOnChange);
        return () => {
          removeSourceOnChange();
          removeValueOnDestroy();
          stopAnimation();
        };
      }
      return stopAnimation;
    }
    function parseValue(v, unit) {
      return unit ? v + unit : v;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/value/spring-value.mjs
    function attachSpring(value, source, options) {
      return follow(value, source, { ...options, type: spring });
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/Feature.mjs
    var Feature = class {
      constructor(node) {
        this.isMounted = false;
        this.node = node;
      }
      update() {
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/camel-case-attrs.mjs
    var camelCaseAttributes = /* @__PURE__ */ new Set([
      "baseFrequency",
      "diffuseConstant",
      "kernelMatrix",
      "kernelUnitLength",
      "keySplines",
      "keyTimes",
      "limitingConeAngle",
      "markerHeight",
      "markerWidth",
      "numOctaves",
      "targetX",
      "targetY",
      "surfaceScale",
      "specularConstant",
      "specularExponent",
      "stdDeviation",
      "tableValues",
      "viewBox",
      "gradientTransform",
      "pathLength",
      "startOffset",
      "textLength",
      "lengthAdjust"
    ]);

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/is-svg-tag.mjs
    var isSVGTag = (tag) => typeof tag === "string" && tag.toLowerCase() === "svg";

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
    function renderSVG(element, renderState, _styleProp, projection) {
      renderHTML(element, renderState, void 0, projection);
      for (const key in renderState.attrs) {
        element.setAttribute(!camelCaseAttributes.has(key) ? camelToDash(key) : key, renderState.attrs[key]);
      }
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
    function scrapeMotionValuesFromProps2(props, prevProps, visualElement) {
      const newValues = scrapeMotionValuesFromProps(props, prevProps, visualElement);
      for (const key in props) {
        if (key !== "children" && (isMotionValue(props[key]) || isMotionValue(prevProps[key]))) {
          const targetKey = transformPropOrder.indexOf(key) !== -1 ? "attr" + key.charAt(0).toUpperCase() + key.substring(1) : key;
          newValues[targetKey] = props[key];
        }
      }
      return newValues;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
    var SVGVisualElement = class extends DOMVisualElement {
      constructor() {
        super(...arguments);
        this.type = "svg";
        this.isSVGTag = false;
        this.measureInstanceViewportBox = createBox;
      }
      getBaseTargetFromProps(props, key) {
        return transformProps.has(key) ? super.getBaseTargetFromProps(props, key) ?? defaultTransformValue(key) : props[key];
      }
      /**
       * An independent transform's origin is never read from the DOM, so it
       * starts from its latest or default value and renders on mount.
       */
      getDefaultValue(key) {
        return transformProps.has(key) ? this.latestValues[key] ?? defaultTransformValue(key) : void 0;
      }
      readValueFromInstance(instance, key) {
        if (transformProps.has(key)) {
          const defaultType = getDefaultValueType(key);
          return defaultType ? defaultType.default || 0 : 0;
        }
        if (cssStyleProperties.includes(key)) {
          const computedStyle = getComputedStyle(instance);
          const value = computedStyle[key];
          if (typeof value === "string" && value)
            return value.trim();
        }
        key = !camelCaseAttributes.has(key) ? camelToDash(key) : key;
        return instance.getAttribute(key);
      }
      scrapeMotionValuesFromProps(props, prevProps, visualElement) {
        return scrapeMotionValuesFromProps2(props, prevProps, visualElement);
      }
      build(renderState, latestValues, props) {
        buildSVGAttrs(renderState, latestValues, this.isSVGTag, props.transformTemplate, props.style);
      }
      renderInstance(instance, renderState, styleProp, projection) {
        renderSVG(instance, renderState, styleProp, projection);
      }
      mount(instance) {
        this.isSVGTag = isSVGTag(instance.tagName);
        super.mount(instance);
      }
    };

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
    function shallowCompare(next, prev) {
      if (!Array.isArray(prev))
        return false;
      const prevLength = prev.length;
      if (prevLength !== next.length)
        return false;
      for (let i = 0; i < prevLength; i++) {
        if (prev[i] !== next[i])
          return false;
      }
      return true;
    }

    // node_modules/.pnpm/motion-dom@14.14.0/node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
    var reversePriorityOrder = [...variantPriorityOrder].reverse();
    var getOutTransition = (transition2) => transition2?.out === true ? transition2 : transition2?.out;
    function createAnimationState(visualElement) {
      let animate2 = (animations2) => Promise.all(animations2.map(({ animation, options }) => animateVisualElement(visualElement, animation, options)));
      let state = createState();
      let isInitialRender = true;
      let wasReset = false;
      function animateChanges(changedActiveType) {
        const { props, parent, manuallyAnimateOnMount } = visualElement;
        const { initial } = props;
        const isMounting = isInitialRender || wasReset;
        const animations2 = [];
        const resolveInitial = (definition = initial) => typeof definition !== "boolean" && resolveVariant(visualElement, Array.isArray(definition) ? definition[0] : definition, visualElement.presenceContext?.custom) || void 0;
        const removedKeys = /* @__PURE__ */ new Map();
        let encounteredKeys = {};
        let removedVariantIndex = Infinity;
        let source = visualElement;
        do
          source = source.props.inherit !== false && source.parent;
        while (source && !source.isControllingVariants);
        const initialOut = isMounting && getOutTransition(resolveInitial(initial ?? (source && source.props.initial))?.transition);
        reversePriorityOrder.forEach((type, i) => {
          const typeState = state[type];
          const ownProp = props[type];
          const inheritedProp = source && source.props[type];
          const prop = ownProp !== void 0 ? ownProp : isVariantLabel(inheritedProp) || inheritedProp === false ? inheritedProp : void 0;
          const propIsVariant = isVariantLabel(prop);
          const activeDelta = type === changedActiveType ? typeState.isActive : null;
          const isInherited = propIsVariant && ownProp === void 0 && !(isMounting && manuallyAnimateOnMount);
          typeState.protectedKeys = { ...encounteredKeys };
          if (!typeState.isActive && activeDelta === null || !prop && !typeState.prevProp || isAnimationControls(prop) || typeof prop === "boolean") {
            return;
          }
          if (activeDelta === false)
            removedVariantIndex = i;
          if (type === "exit" && typeState.isActive && activeDelta !== true) {
            encounteredKeys = {
              ...encounteredKeys,
              ...typeState.prevResolvedValues
            };
            return;
          }
          const variantDidChange = checkVariantsDidChange(typeState.prevProp, prop);
          let shouldAnimateType = variantDidChange || propIsVariant && (activeDelta && !isInherited || i > removedVariantIndex);
          let handledRemovedValues = false;
          const definitionList = Array.isArray(prop) ? prop : [prop];
          let resolvedValues = {};
          let out;
          if (activeDelta !== false) {
            for (const definition of definitionList) {
              const { transition: transition2, transitionEnd, ...target } = resolveVariant(visualElement, definition, getTypeCustom(visualElement, type)) || {};
              resolvedValues = {
                ...resolvedValues,
                ...target,
                ...transitionEnd
              };
              out = getOutTransition(transition2) || out;
            }
          }
          const { prevResolvedValues } = typeState;
          for (const key in { ...prevResolvedValues, ...resolvedValues }) {
            if (key in encounteredKeys)
              continue;
            const next = resolvedValues[key];
            const prev = prevResolvedValues[key];
            const valueHasChanged = Array.isArray(next) && Array.isArray(prev) ? !shallowCompare(next, prev) || variantDidChange : next !== prev;
            let outTransition;
            if (valueHasChanged && (next === void 0 || next === null)) {
              removedKeys.has(key) || removedKeys.set(key, typeState.prevOut);
            } else if (valueHasChanged || next !== void 0 && removedKeys.has(key)) {
              shouldAnimateType = true;
              outTransition = removedKeys.get(key) || initialOut;
              if (removedKeys.delete(key))
                handledRemovedValues = true;
              typeState.needsAnimating[key] = true;
              const motionValue2 = visualElement.getValue(key);
              if (motionValue2)
                motionValue2.liveStyle = false;
            } else {
              typeState.protectedKeys[key] = true;
            }
            typeState.out[key] = outTransition;
          }
          typeState.prevProp = prop;
          typeState.prevResolvedValues = resolvedValues;
          typeState.prevOut = out;
          if (typeState.isActive) {
            encounteredKeys = { ...encounteredKeys, ...resolvedValues };
          }
          if (shouldAnimateType && (!(isInherited && variantDidChange) || handledRemovedValues)) {
            for (const animation of definitionList) {
              const options = { type };
              if (typeof animation === "string" && isMounting && manuallyAnimateOnMount && parent?.enteringChildren) {
                const delayChildren = resolveVariant(parent, animation)?.transition?.delayChildren;
                options.delay = calcChildStagger(parent.enteringChildren, visualElement, delayChildren);
              }
              animations2.push({ animation, options });
            }
          }
        });
        if (removedKeys.size) {
          const fallbackAnimation = {};
          const resolvedInitial = resolveInitial();
          let fallbackTransition = resolvedInitial?.transition;
          removedKeys.forEach((outTransition, key) => {
            if (outTransition) {
              fallbackTransition = {
                ...fallbackTransition || visualElement.getDefaultTransition(),
                [key]: outTransition
              };
            }
            const motionValue2 = visualElement.getValue(key);
            if (motionValue2)
              motionValue2.liveStyle = true;
            const fromInitial = resolvedInitial && !Array.isArray(initial) ? resolvedInitial[key] : void 0;
            const fromProps = visualElement.getBaseTargetFromProps(props, key);
            fallbackAnimation[key] = (fromInitial !== void 0 ? fromInitial : fromProps !== void 0 && !isMotionValue(fromProps) ? fromProps : visualElement.initialValues[key] === void 0 ? visualElement.baseTarget[key] : void 0) ?? null;
            if (false) {
              delete visualElement.initialValues[key];
              motionValue2?.stop();
              visualElement.baseTarget[key] = motionValue2?.get();
            }
          });
          if (fallbackTransition) {
            fallbackAnimation.transition = fallbackTransition;
          }
          animations2.push({ animation: fallbackAnimation });
        }
        const blockAnimation = isMounting && visualElement.blockInitialAnimation || isInitialRender && !manuallyAnimateOnMount && (props.initial === false || props.initial === props.animate);
        isInitialRender = wasReset = false;
        return !blockAnimation && animations2.length ? animate2(animations2) : Promise.resolve();
      }
      function setActive(type, isActive) {
        if (state[type].isActive === isActive)
          return Promise.resolve();
        visualElement.variantChildren?.forEach((child) => child.animationState?.setActive(type, isActive));
        state[type].isActive = isActive;
        const animations2 = animateChanges(type);
        for (const key in state) {
          state[key].protectedKeys = {};
        }
        return animations2;
      }
      return {
        animateChanges,
        setActive,
        /**
         * Allows tests to inject a mocked animate function.
         * @internal
         */
        setAnimateFunction: (makeAnimator) => {
          animate2 = makeAnimator(visualElement);
        },
        getState: () => state,
        reset: () => {
          state = createState();
          wasReset = true;
        }
      };
    }
    function checkVariantsDidChange(prev, next) {
      if (typeof next === "string") {
        return next !== prev;
      } else if (Array.isArray(next)) {
        return !shallowCompare(next, prev);
      }
      return false;
    }
    function createState() {
      const state = {};
      for (const type of variantPriorityOrder) {
        state[type] = {
          isActive: type === "animate",
          protectedKeys: {},
          needsAnimating: {},
          prevResolvedValues: {},
          out: {}
        };
      }
      return state;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
    var React21 = __toESM(require("react"), 1);
    var import_react9 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
    var import_react8 = require("react");
    var MotionConfigContext = /* @__PURE__ */ (0, import_react8.createContext)({
      transformPagePoint: (p) => p,
      isStatic: false,
      reducedMotion: "never"
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
    var React20 = __toESM(require("react"), 1);
    function setRef3(ref, value) {
      if (typeof ref === "function") {
        return ref(value);
      } else if (ref !== null && ref !== void 0) {
        ref.current = value;
      }
    }
    function composeRefs2(...refs) {
      return (node) => {
        let hasCleanup = false;
        const cleanups = refs.map((ref) => {
          const cleanup = setRef3(ref, node);
          if (!hasCleanup && typeof cleanup === "function") {
            hasCleanup = true;
          }
          return cleanup;
        });
        if (hasCleanup) {
          return () => {
            for (let i = 0; i < cleanups.length; i++) {
              const cleanup = cleanups[i];
              if (typeof cleanup === "function") {
                cleanup();
              } else {
                setRef3(refs[i], null);
              }
            }
          };
        }
      };
    }
    function useComposedRefs2(...refs) {
      return React20.useCallback(composeRefs2(...refs), refs);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
    var measureScale = (element) => {
      const { width, height } = element?.getBoundingClientRect() || {};
      return [
        width / element?.offsetWidth || 1,
        height / element?.offsetHeight || 1
      ];
    };
    var measurePoint = (element) => {
      let { left, top } = element.getBoundingClientRect();
      let node = element;
      while (node = node.parentElement || node.parentNode?.host) {
        const { scrollLeft, scrollTop } = node;
        if (scrollLeft || scrollTop) {
          const [x2, y2] = measureScale(node);
          left += scrollLeft * x2;
          top += scrollTop * y2;
        }
        if (getComputedStyle(node).position === "fixed")
          break;
      }
      const [x, y] = measureScale(element.offsetParent);
      return [left / x, top / y];
    };
    var PopChildMeasure = class extends React21.Component {
      getSnapshotBeforeUpdate(prevProps) {
        const element = this.props.getElement();
        if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
          const parent = element.offsetParent;
          const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
          const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
          const computedStyle = getComputedStyle(element);
          const size = this.props.sizeRef.current;
          size.height = parseFloat(computedStyle.height);
          size.width = parseFloat(computedStyle.width);
          size.top = element.offsetTop;
          size.left = element.offsetLeft;
          size.right = parentWidth - size.width - size.left;
          size.bottom = parentHeight - size.height - size.top;
          size.direction = computedStyle.direction;
          size.point = measurePoint(element);
        }
        return null;
      }
      /**
       * Required with getSnapshotBeforeUpdate to stop React complaining.
       */
      componentDidUpdate() {
      }
      render() {
        return this.props.children;
      }
    };
    function PopChild({ children, isPresent, anchorX, anchorY, root, pop, popNode }) {
      const id3 = (0, import_react9.useId)();
      const ref = (0, import_react9.useRef)(null);
      const size = (0, import_react9.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        direction: "ltr"
      });
      const { nonce } = (0, import_react9.useContext)(MotionConfigContext);
      const childRef = pop !== false ? children.props?.ref ?? children?.ref : void 0;
      const composedRef = useComposedRefs2(ref, childRef);
      const getElement = () => ref.current || popNode?.current?.current;
      const insertPopRule = (sheet) => {
        const { width, height, top, left, right, bottom, direction } = size.current;
        const isRTL = direction === "rtl";
        const x = anchorX === "left" ? isRTL ? `right:${right}` : `left:${left}` : isRTL ? `left:${left}` : `right:${right}`;
        const y = anchorY === "bottom" ? `bottom:${bottom}` : `top:${top}`;
        sheet?.insertRule(`[data-motion-pop-id="${id3}"]{position:absolute!important;width:${width}px!important;height:${height}px!important;${x}px!important;${y}px!important}`);
      };
      (0, import_react9.useInsertionEffect)(() => {
        const { width, height } = size.current;
        const element = getElement();
        if (isPresent || pop === false || !element || !width || !height)
          return;
        element.dataset.motionPopId = id3;
        const doc = element.ownerDocument;
        const style = doc.createElement("style");
        if (nonce)
          style.nonce = nonce;
        const parent = root ?? doc.head;
        parent.appendChild(style);
        insertPopRule(style.sheet);
        let dx = 0;
        let dy = 0;
        microtask.setup(() => {
          const [x, y] = measurePoint(element);
          dx = size.current.point[0] - x;
          dy = size.current.point[1] - y;
        });
        microtask.read(() => {
          const { sheet } = style;
          if (!sheet || !dx && !dy)
            return;
          const s = size.current;
          s.left += dx;
          s.right -= dx;
          s.top += dy;
          s.bottom -= dy;
          sheet.deleteRule(0);
          insertPopRule(sheet);
        });
        return () => {
          element.removeAttribute("data-motion-pop-id");
          if (parent.contains(style)) {
            parent.removeChild(style);
          }
        };
      }, [isPresent]);
      return (0, import_jsx_runtime11.jsx)(PopChildMeasure, { isPresent, getElement, sizeRef: size, pop, children: pop === false ? children : React21.cloneElement(children, { ref: composedRef }) });
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
    var PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
      const presenceChildren = useConstant(newChildrenMap);
      const id3 = (0, import_react10.useId)();
      const popNode = (0, import_react10.useRef)();
      const isPresentRef = (0, import_react10.useRef)(isPresent);
      const onExitCompleteRef = (0, import_react10.useRef)(onExitComplete);
      useIsomorphicLayoutEffect(() => {
        isPresentRef.current = isPresent;
        onExitCompleteRef.current = onExitComplete;
      });
      let isReusedContext = true;
      let context = (0, import_react10.useMemo)(() => {
        isReusedContext = false;
        return {
          id: id3,
          initial,
          isPresent,
          custom,
          onExitComplete: (childId) => {
            presenceChildren.set(childId, true);
            for (const isComplete of presenceChildren.values()) {
              if (!isComplete)
                return;
            }
            onExitComplete && onExitComplete();
          },
          register: (childId, node) => {
            presenceChildren.set(childId, false);
            if (node && node.parent?.presenceContext?.id !== id3) {
              popNode.current = node;
            }
            return () => {
              presenceChildren.delete(childId);
              !isPresentRef.current && !presenceChildren.size && onExitCompleteRef.current?.();
            };
          }
        };
      }, [isPresent, presenceChildren, onExitComplete]);
      if (presenceAffectsLayout && isReusedContext) {
        context = { ...context };
      }
      (0, import_react10.useMemo)(() => {
        presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
      }, [isPresent]);
      React27.useEffect(() => {
        !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
      }, [isPresent]);
      children = (0, import_jsx_runtime12.jsx)(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, popNode, children });
      return (0, import_jsx_runtime12.jsx)(PresenceContext.Provider, { value: context, children });
    };
    function newChildrenMap() {
      return /* @__PURE__ */ new Map();
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
    var import_react11 = require("react");
    function usePresence2(subscribe2 = true) {
      const context = (0, import_react11.useContext)(PresenceContext);
      if (context === null)
        return [true, null];
      const { isPresent, onExitComplete, register } = context;
      const id3 = (0, import_react11.useId)();
      (0, import_react11.useEffect)(() => {
        if (subscribe2) {
          return register(id3);
        }
      }, [subscribe2]);
      const safeToRemove = (0, import_react11.useCallback)(() => subscribe2 && onExitComplete && onExitComplete(id3), [id3, onExitComplete, subscribe2]);
      return !isPresent && onExitComplete ? [false, safeToRemove] : [true];
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
    var import_react12 = require("react");
    var getChildKey = (child) => child.key || "";
    function onlyElements(children) {
      const filtered = [];
      import_react12.Children.forEach(children, (child) => {
        if ((0, import_react12.isValidElement)(child))
          filtered.push(child);
      });
      return filtered;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
    var AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
      const [isParentPresent, safeToRemove] = usePresence2(propagate);
      const presentChildren = (0, import_react13.useMemo)(() => onlyElements(children), [children]);
      const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
      const isInitialRender = (0, import_react13.useRef)(true);
      const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
      const exitingComponents = (0, import_react13.useRef)(/* @__PURE__ */ new Set());
      const [diffedChildren, setDiffedChildren] = (0, import_react13.useState)(presentChildren);
      const [renderedChildren, setRenderedChildren] = (0, import_react13.useState)(presentChildren);
      useIsomorphicLayoutEffect(() => {
        if (propagate && !isParentPresent && !renderedChildren.length) {
          safeToRemove?.();
        }
      }, [isParentPresent, propagate, renderedChildren.length, safeToRemove]);
      const pendingExitComplete = (0, import_react13.useRef)();
      (0, import_react13.useEffect)(() => () => {
        const callback = pendingExitComplete.current;
        pendingExitComplete.current = void 0;
        callback?.();
      }, [renderedChildren]);
      useIsomorphicLayoutEffect(() => {
        isInitialRender.current = false;
        for (let i = 0; i < renderedChildren.length; i++) {
          const key = getChildKey(renderedChildren[i]);
          if (!presentKeys.includes(key)) {
            if (exitComplete.get(key) !== true) {
              exitComplete.set(key, false);
            }
          } else {
            exitComplete.delete(key);
            exitingComponents.current.delete(key);
          }
        }
      }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
      const exitingChildren = [];
      if (presentChildren !== diffedChildren) {
        let nextChildren = [...presentChildren];
        let insertionIndex = 0;
        for (const child of renderedChildren) {
          const presentIndex = presentKeys.indexOf(getChildKey(child));
          if (presentIndex === -1) {
            nextChildren.splice(insertionIndex++, 0, child);
            exitingChildren.push(child);
          } else {
            insertionIndex = presentIndex + exitingChildren.length + 1;
          }
        }
        if (exitingChildren.every((child) => exitComplete.get(getChildKey(child)))) {
          nextChildren = presentChildren;
        } else if (mode === "wait") {
          nextChildren = exitingChildren;
        }
        setRenderedChildren(onlyElements(nextChildren));
        setDiffedChildren(presentChildren);
        return null;
      }
      if (false) {
        console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
      }
      const { forceRender } = (0, import_react13.useContext)(LayoutGroupContext);
      return (0, import_jsx_runtime13.jsx)(import_jsx_runtime13.Fragment, { children: renderedChildren.map((child) => {
        const key = getChildKey(child);
        const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
        const onExit = () => {
          if (exitingComponents.current.has(key)) {
            return;
          }
          if (exitComplete.has(key)) {
            exitingComponents.current.add(key);
            exitComplete.set(key, true);
          } else {
            return;
          }
          let isEveryExitComplete = true;
          exitComplete.forEach((isExitComplete) => {
            if (!isExitComplete)
              isEveryExitComplete = false;
          });
          if (isEveryExitComplete) {
            forceRender?.();
            setDiffedChildren([]);
            propagate && safeToRemove?.();
            pendingExitComplete.current = onExitComplete;
          }
        };
        return (0, import_jsx_runtime13.jsx)(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
      }) });
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/LazyContext.mjs
    var import_react14 = require("react");
    var LazyContext = /* @__PURE__ */ (0, import_react14.createContext)({
      strict: false
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/definitions.mjs
    var featureProps = {
      animation: ["variants", ...variantPriorityOrder],
      exit: ["exit"],
      drag: ["drag", "dragControls"],
      focus: ["whileFocus"],
      hover: ["whileHover", "onHoverStart", "onHoverEnd"],
      tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
      pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
      inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
      layout: ["layout", "layoutId"]
    };
    var isInitialized = false;
    function initFeatureDefinitions() {
      if (isInitialized)
        return;
      const initialFeatureDefinitions = {};
      for (const key in featureProps) {
        initialFeatureDefinitions[key] = {
          isEnabled: (props) => featureProps[key].some((name) => !!props[name])
        };
      }
      setFeatureDefinitions(initialFeatureDefinitions);
      isInitialized = true;
    }
    function getInitializedFeatureDefinitions() {
      initFeatureDefinitions();
      return getFeatureDefinitions();
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/load-features.mjs
    function loadFeatures(features) {
      const featureDefinitions2 = getInitializedFeatureDefinitions();
      for (const key in features) {
        featureDefinitions2[key] = {
          ...featureDefinitions2[key],
          ...features[key]
        };
      }
      setFeatureDefinitions(featureDefinitions2);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs
    var import_jsx_runtime14 = require("react/jsx-runtime");
    var import_react15 = require("react");
    function MotionConfig({ children, ...config }) {
      const parentConfig = (0, import_react15.useContext)(MotionConfigContext);
      config = { ...parentConfig, ...config };
      config.transition = resolveTransition(config.transition, parentConfig.transition);
      config.isStatic = useConstant(() => config.isStatic);
      const context = (0, import_react15.useMemo)(() => config, [
        JSON.stringify(config.transition),
        config.transformPagePoint,
        config.reducedMotion,
        config.skipAnimations,
        config.isValidProp
      ]);
      return (0, import_jsx_runtime14.jsx)(MotionConfigContext.Provider, { value: context, children });
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/index.mjs
    var import_jsx_runtime15 = require("react/jsx-runtime");
    var import_react25 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
    var import_react16 = require("react");
    var MotionContext = /* @__PURE__ */ (0, import_react16.createContext)({});

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
    var import_react17 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
    function getCurrentTreeVariants(props, context) {
      if (isControllingVariants(props)) {
        const { initial, animate: animate2 } = props;
        return {
          initial: initial === false || isVariantLabel(initial) ? initial : void 0,
          animate: isVariantLabel(animate2) ? animate2 : void 0
        };
      }
      return props.inherit !== false ? context : {};
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
    function useCreateMotionContext(props) {
      const { initial, animate: animate2 } = getCurrentTreeVariants(props, (0, import_react17.useContext)(MotionContext));
      return (0, import_react17.useMemo)(() => ({ initial, animate: animate2 }), [variantLabelsAsDependency(initial), variantLabelsAsDependency(animate2)]);
    }
    function variantLabelsAsDependency(prop) {
      return Array.isArray(prop) ? prop.join(" ") : prop;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/dom/use-render.mjs
    var import_react20 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/html/use-props.mjs
    var import_react18 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
    var createHtmlRenderState = () => ({
      style: {},
      transform: {},
      transformOrigin: {},
      vars: {}
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/html/use-props.mjs
    function copyRawValuesOnly(target, source, props) {
      for (const key in source) {
        if (!isMotionValue(source[key]) && !isForcedMotionValue(key, props)) {
          target[key] = source[key];
        }
      }
    }
    function useInitialMotionValues({ transformTemplate }, visualState) {
      return (0, import_react18.useMemo)(() => {
        const state = createHtmlRenderState();
        buildHTMLStyles(state, visualState, transformTemplate);
        return Object.assign({}, state.vars, state.style);
      }, [visualState]);
    }
    function useStyle(props, visualState) {
      const styleProp = props.style || {};
      const style = {};
      copyRawValuesOnly(style, styleProp, props);
      Object.assign(style, useInitialMotionValues(props, visualState));
      return style;
    }
    function useHTMLProps(props, visualState) {
      const htmlProps = {};
      const style = useStyle(props, visualState);
      if (props.drag && props.dragListener !== false) {
        htmlProps.draggable = false;
        style.userSelect = style.WebkitUserSelect = style.WebkitTouchCallout = "none";
        style.touchAction = props.drag === true ? "none" : `pan-${props.drag === "x" ? "y" : "x"}`;
      }
      if (props.tabIndex === void 0 && (props.onTap || props.onTapStart || props.whileTap)) {
        htmlProps.tabIndex = 0;
      }
      htmlProps.style = style;
      return htmlProps;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/svg/use-props.mjs
    var import_react19 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
    var createSvgRenderState = () => ({
      ...createHtmlRenderState(),
      attrs: {}
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/svg/use-props.mjs
    function useSVGProps(props, visualState, _isStatic, Component3) {
      const visualProps = (0, import_react19.useMemo)(() => {
        const state = createSvgRenderState();
        buildSVGAttrs(state, visualState, isSVGTag(Component3), props.transformTemplate, props.style);
        return {
          ...state.attrs,
          style: { ...state.style }
        };
      }, [visualState]);
      if (props.style) {
        const style = {};
        copyRawValuesOnly(style, props.style, props);
        return { ...visualProps, style: { ...style, ...visualProps.style } };
      }
      return visualProps;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
    var validMotionProps = /* @__PURE__ */ new Set([
      "animate",
      "exit",
      "variants",
      "initial",
      "style",
      "values",
      "transition",
      "transformTemplate",
      "custom",
      "inherit",
      "onBeforeLayoutMeasure",
      "onAnimationStart",
      "onAnimationComplete",
      "onUpdate",
      "onDragStart",
      "onDrag",
      "onDragEnd",
      "onMeasureDragConstraints",
      "onDirectionLock",
      "onDragTransitionEnd",
      "_dragX",
      "_dragY",
      "onHoverStart",
      "onHoverEnd",
      "onViewportEnter",
      "onViewportLeave",
      "globalTapTarget",
      "tap",
      "propagate",
      "ignoreStrict",
      "viewport",
      "pinch"
    ]);
    function isValidMotionProp(key) {
      return key.startsWith("while") || key.startsWith("drag") && key !== "draggable" || key.startsWith("layout") || key.startsWith("onTap") || key.startsWith("onPan") || key.startsWith("onLayout") || validMotionProps.has(key);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
    function shouldForward(key, isValidProp) {
      return key.startsWith("on") ? !isValidMotionProp(key) : isValidProp?.(key) ?? !isValidMotionProp(key);
    }
    function filterProps(props, isDom, forwardMotionProps, isValidProp) {
      const filteredProps = {};
      for (const key in props) {
        if (key === "values" && typeof props.values === "object")
          continue;
        if (isMotionValue(props[key]))
          continue;
        if (key === "fx") {
          if (props.fx)
            filteredProps.fx = "";
          continue;
        }
        if (shouldForward(key, isValidProp) || forwardMotionProps === true && isValidMotionProp(key) || !isDom && !isValidMotionProp(key) || // If trying to use native HTML drag events, forward drag listeners
        props["draggable"] && key.startsWith("onDrag")) {
          filteredProps[key] = props[key];
        }
      }
      return filteredProps;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
    var lowercaseSVGElements = [
      "animate",
      "circle",
      "defs",
      "desc",
      "ellipse",
      "g",
      "image",
      "line",
      "filter",
      "marker",
      "mask",
      "metadata",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "rect",
      "stop",
      "switch",
      "symbol",
      "svg",
      "text",
      "tspan",
      "use",
      "view"
    ];

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
    function isSVGComponent(Component3) {
      if (
        /**
         * If it's not a string, it's a custom React component. Currently we only support
         * HTML custom React components.
         */
        typeof Component3 !== "string" || /**
         * If it contains a dash, the element is a custom HTML webcomponent.
         */
        Component3.includes("-")
      ) {
        return false;
      } else if (
        /**
         * If it's in our list of lowercase SVG tags, it's an SVG component
         */
        lowercaseSVGElements.indexOf(Component3) > -1 || /**
         * If it contains a capital letter, it's an SVG component
         */
        /[A-Z]/u.test(Component3)
      ) {
        return true;
      }
      return false;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/dom/use-render.mjs
    function useRender(Component3, props, ref, { latestValues }, isStatic, forwardMotionProps = false, isSVG, isValidProp) {
      const useVisualProps = isSVG ?? isSVGComponent(Component3) ? useSVGProps : useHTMLProps;
      const visualProps = useVisualProps(props, latestValues, isStatic, Component3);
      const filteredProps = filterProps(props, typeof Component3 === "string", forwardMotionProps, isValidProp);
      const elementProps = Component3 !== import_react20.Fragment ? { ...filteredProps, ...visualProps, ref } : {};
      const { children } = props;
      const renderedChildren = (0, import_react20.useMemo)(() => isMotionValue(children) ? children.get() : children, [children]);
      return (0, import_react20.createElement)(Component3, {
        ...elementProps,
        children: renderedChildren
      });
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
    var import_react21 = require("react");
    function makeState({ scrapeMotionValuesFromProps: scrapeMotionValuesFromProps3, createRenderState }, props, context, presenceContext) {
      const state = {
        latestValues: makeLatestValues(props, context, presenceContext, scrapeMotionValuesFromProps3),
        renderState: createRenderState()
      };
      return state;
    }
    function makeLatestValues(props, context, presenceContext, scrapeMotionValues) {
      const values = {};
      const motionValues = scrapeMotionValues(props, {});
      for (const key in motionValues) {
        values[key] = resolveMotionValue(motionValues[key]);
      }
      let { initial, animate: animate2 } = props;
      const isControllingVariants$1 = isControllingVariants(props);
      const isVariantNode$1 = isVariantNode(props);
      if (context && isVariantNode$1 && !isControllingVariants$1 && props.inherit !== false) {
        if (initial === void 0)
          initial = context.initial;
        if (animate2 === void 0)
          animate2 = context.animate;
      }
      let isInitialAnimationBlocked = presenceContext ? presenceContext.initial === false : false;
      isInitialAnimationBlocked = isInitialAnimationBlocked || initial === false;
      const variantToSet = isInitialAnimationBlocked ? animate2 : initial;
      if (variantToSet && typeof variantToSet !== "boolean" && !isAnimationControls(variantToSet)) {
        const list = Array.isArray(variantToSet) ? variantToSet : [variantToSet];
        for (let i = 0; i < list.length; i++) {
          const resolved = resolveVariantFromProps(props, list[i]);
          if (resolved) {
            const { transitionEnd, transition: transition2, ...target } = resolved;
            for (const key in target) {
              let valueTarget = target[key];
              if (Array.isArray(valueTarget)) {
                const index = isInitialAnimationBlocked ? valueTarget.length - 1 : 0;
                valueTarget = valueTarget[index];
              }
              if (valueTarget !== null) {
                values[key] = valueTarget;
              }
            }
            for (const key in transitionEnd) {
              values[key] = transitionEnd[key];
            }
          }
        }
      }
      return values;
    }
    var makeUseVisualState = (config) => (props, isStatic) => {
      const context = (0, import_react21.useContext)(MotionContext);
      const presenceContext = (0, import_react21.useContext)(PresenceContext);
      const make = () => makeState(config, props, context, presenceContext);
      return isStatic ? make() : useConstant(make);
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/html/use-html-visual-state.mjs
    var useHTMLVisualState = /* @__PURE__ */ makeUseVisualState({
      scrapeMotionValuesFromProps,
      createRenderState: createHtmlRenderState
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/svg/use-svg-visual-state.mjs
    var useSVGVisualState = /* @__PURE__ */ makeUseVisualState({
      scrapeMotionValuesFromProps: scrapeMotionValuesFromProps2,
      createRenderState: createSvgRenderState
    });

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/symbol.mjs
    var motionComponentSymbol = /* @__PURE__ */ Symbol.for("motionComponentSymbol");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
    var import_react22 = require("react");
    function useMotionRef(visualState, visualElement, externalRef) {
      const externalRefContainer = (0, import_react22.useRef)(externalRef);
      (0, import_react22.useInsertionEffect)(() => {
        externalRefContainer.current = externalRef;
      });
      const refCleanup = (0, import_react22.useRef)(null);
      return (0, import_react22.useCallback)((instance) => {
        if (instance) {
          visualState.onMount?.(instance);
        }
        if (visualElement) {
          instance ? visualElement.mount(instance) : visualElement.unmount();
        }
        const ref = externalRefContainer.current;
        if (typeof ref === "function") {
          if (instance) {
            const cleanup = ref(instance);
            if (typeof cleanup === "function") {
              refCleanup.current = cleanup;
            }
          } else if (refCleanup.current) {
            refCleanup.current();
            refCleanup.current = null;
          } else {
            ref(instance);
          }
        } else if (ref) {
          ref.current = instance;
        }
      }, [visualElement]);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
    var import_react24 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
    var import_react23 = require("react");
    var SwitchLayoutGroupContext = /* @__PURE__ */ (0, import_react23.createContext)({});

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
    function useVisualElement(Component3, visualState, props, createVisualElement, ProjectionNodeConstructor, isSVG) {
      const { visualElement: parent } = (0, import_react24.useContext)(MotionContext);
      const lazyContext = (0, import_react24.useContext)(LazyContext);
      const presenceContext = (0, import_react24.useContext)(PresenceContext);
      const motionConfig = (0, import_react24.useContext)(MotionConfigContext);
      const reducedMotionConfig = motionConfig.reducedMotion;
      const skipAnimations = motionConfig.skipAnimations;
      const visualElementRef = (0, import_react24.useRef)(null);
      const hasMountedOnce = (0, import_react24.useRef)(false);
      createVisualElement = createVisualElement || lazyContext.renderer;
      if (!visualElementRef.current && createVisualElement) {
        visualElementRef.current = createVisualElement(Component3, {
          visualState,
          parent,
          props,
          presenceContext,
          blockInitialAnimation: presenceContext ? presenceContext.initial === false : false,
          reducedMotionConfig,
          skipAnimations,
          isSVG
        });
        if (hasMountedOnce.current && visualElementRef.current) {
          visualElementRef.current.manuallyAnimateOnMount = true;
        }
      }
      const visualElement = visualElementRef.current;
      const initialLayoutGroupConfig = (0, import_react24.useContext)(SwitchLayoutGroupContext);
      if (visualElement && !visualElement.projection && ProjectionNodeConstructor && (visualElement.type === "html" || visualElement.type === "svg")) {
        ProjectionNodeConstructor.create(visualElement, props, initialLayoutGroupConfig);
      }
      (0, import_react24.useInsertionEffect)(() => {
        if (visualElement && visualElement.props !== props) {
          visualElement.update(props, presenceContext);
        }
      });
      const optimisedAppearId = props[optimizedAppearDataAttribute];
      const wantsHandoff = (0, import_react24.useRef)(Boolean(optimisedAppearId) && typeof window !== "undefined" && !window.MotionHandoffIsComplete?.(optimisedAppearId) && window.MotionHasOptimisedAnimation?.(optimisedAppearId));
      useIsomorphicLayoutEffect(() => {
        if (!hasMountedOnce.current || !visualElement)
          return;
        visualElement.animationState?.animateChanges();
        visualElement.enteringChildren = void 0;
      }, []);
      useIsomorphicLayoutEffect(() => {
        hasMountedOnce.current = true;
        if (!visualElement)
          return;
        window.MotionIsMounted = true;
        visualElement.updateFeatures();
        visualElement.scheduleRenderMicrotask();
        if (wantsHandoff.current && visualElement.animationState) {
          visualElement.animationState.animateChanges();
        }
      });
      (0, import_react24.useEffect)(() => {
        if (!visualElement)
          return;
        if (!wantsHandoff.current && visualElement.animationState) {
          visualElement.animationState.animateChanges();
        }
        if (wantsHandoff.current) {
          queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(optimisedAppearId);
          });
          wantsHandoff.current = false;
        }
        visualElement.enteringChildren = void 0;
      });
      return visualElement;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/index.mjs
    function createMotionComponent(Component3, { forwardMotionProps = false, type } = {}, preloadedFeatures, createVisualElement) {
      preloadedFeatures && loadFeatures(preloadedFeatures);
      const isSVG = type ? type === "svg" : isSVGComponent(Component3);
      const useVisualState = isSVG ? useSVGVisualState : useHTMLVisualState;
      function MotionDOMComponent(props, externalRef) {
        let MeasureLayout2;
        const layoutId = useLayoutId(props);
        if (useConstant(() => !!rootProjectionNode.current?.sharedNodes.get(layoutId)?.lead && props.initial)) {
          props = { ...props, initial: false };
        }
        const configAndProps = {
          ...(0, import_react25.useContext)(MotionConfigContext),
          ...props,
          layoutId
        };
        const { isStatic, isValidProp } = configAndProps;
        const context = useCreateMotionContext(props);
        const visualState = useVisualState(props, isStatic);
        if (!isStatic && typeof window !== "undefined") {
          useStrictMode(configAndProps, preloadedFeatures);
          const layoutProjection = getProjectionFunctionality(configAndProps);
          context.visualElement = useVisualElement(Component3, visualState, configAndProps, createVisualElement, layoutProjection.ProjectionNode, isSVG);
          if (layoutProjection.isEnabled || context.visualElement?.projection?.options.layoutId)
            MeasureLayout2 = layoutProjection.MeasureLayout;
        }
        return (0, import_jsx_runtime15.jsxs)(MotionContext.Provider, { value: context, children: [MeasureLayout2 && context.visualElement ? (0, import_jsx_runtime15.jsx)(MeasureLayout2, { visualElement: context.visualElement, ...configAndProps }) : null, useRender(Component3, props, useMotionRef(visualState, context.visualElement, externalRef), visualState, isStatic, forwardMotionProps, isSVG, isValidProp)] });
      }
      MotionDOMComponent.displayName = `motion.${typeof Component3 === "string" ? Component3 : `create(${Component3.displayName ?? Component3.name ?? ""})`}`;
      const ForwardRefMotionComponent = (0, import_react25.forwardRef)(MotionDOMComponent);
      ForwardRefMotionComponent[motionComponentSymbol] = Component3;
      return ForwardRefMotionComponent;
    }
    function useLayoutId({ layoutId }) {
      const layoutGroupId = (0, import_react25.useContext)(LayoutGroupContext).id;
      return layoutGroupId && layoutId !== void 0 ? layoutGroupId + "-" + layoutId : layoutId;
    }
    function useStrictMode(configAndProps, preloadedFeatures) {
      const isStrict = (0, import_react25.useContext)(LazyContext).strict;
      if (false) {
        const strictMessage = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead";
        configAndProps.ignoreStrict ? warnOnce(false, strictMessage + '. For Reorder, import it from "motion/react-m"', "lazy-strict-mode") : invariant(false, strictMessage, "lazy-strict-mode");
      }
    }
    function getProjectionFunctionality(props) {
      const featureDefinitions2 = getInitializedFeatureDefinitions();
      const { drag: drag2, layout: layout2 } = featureDefinitions2;
      if (!drag2 && !layout2)
        return {};
      const combined = { ...drag2, ...layout2 };
      return {
        MeasureLayout: combined.MeasureLayout,
        isEnabled: drag2?.isEnabled(props) || layout2?.isEnabled(props),
        ProjectionNode: combined.ProjectionNode
      };
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
    function createMotionProxy(preloadedFeatures, createVisualElement) {
      if (typeof Proxy === "undefined") {
        return createMotionComponent;
      }
      const componentCache = /* @__PURE__ */ new Map();
      const factory = (Component3, options) => {
        return createMotionComponent(Component3, options, preloadedFeatures, createVisualElement);
      };
      const deprecatedFactoryFunction = (Component3, options) => {
        if (false) {
          warnOnce(false, "motion() is deprecated. Use motion.create() instead.");
        }
        return factory(Component3, options);
      };
      return new Proxy(deprecatedFactoryFunction, {
        /**
         * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
         * The prop name is passed through as `key` and we can use that to generate a `motion`
         * DOM component with that name.
         */
        get: (_target, key) => {
          if (key === "create")
            return factory;
          if (!componentCache.has(key)) {
            componentCache.set(key, createMotionComponent(key, void 0, preloadedFeatures, createVisualElement));
          }
          return componentCache.get(key);
        }
      });
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
    var import_react26 = require("react");
    var createDomVisualElement = (Component3, options) => {
      const isSVG = options.isSVG ?? isSVGComponent(Component3);
      return isSVG ? new SVGVisualElement(options) : new HTMLVisualElement(options, {
        allowProjection: Component3 !== import_react26.Fragment
      });
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/animation/index.mjs
    var AnimationFeature = class extends Feature {
      /**
       * We dynamically generate the AnimationState manager as it contains a reference
       * to the underlying animation library. We only want to load that if we load this,
       * so people can optionally code split it out using the `m` component.
       */
      constructor(node) {
        super(node);
        node.animationState || (node.animationState = createAnimationState(node));
      }
      updateAnimationControlsSubscription() {
        const { animate: animate2 } = this.node.getProps();
        if (isAnimationControls(animate2)) {
          this.unmountControls = animate2.subscribe(this.node);
        }
      }
      /**
       * Subscribe any provided AnimationControls to the component's VisualElement
       */
      mount() {
        this.updateAnimationControlsSubscription();
      }
      update() {
        if (this.node.getProps().animate !== this.node.prevProps?.animate) {
          this.updateAnimationControlsSubscription();
        }
      }
      unmount() {
        this.node.animationState.reset();
        this.unmountControls?.();
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/animation/exit.mjs
    var id2 = 0;
    var ExitAnimationFeature = class extends Feature {
      constructor() {
        super(...arguments);
        this.id = id2++;
      }
      update() {
        const { presenceContext, animationState } = this.node;
        if (!presenceContext || !animationState)
          return;
        const { isPresent, onExitComplete } = presenceContext;
        if (isPresent === !this.exit)
          return;
        if (isPresent) {
          if (this.exit === true) {
            const { initial } = this.node.getProps();
            if (initial && !Array.isArray(initial)) {
              const { transition: transition2, transitionEnd, ...target } = resolveVariant(this.node, initial) || {};
              for (const key in target) {
                this.node.getValue(key)?.jump(target[key]);
              }
            }
            this.node.blockInitialAnimation = false;
            animationState.reset();
            animationState.animateChanges();
          } else {
            animationState.setActive("exit", false);
          }
          this.exit = void 0;
          return;
        }
        const exit = this.exit = animationState.setActive("exit", true);
        if (onExitComplete) {
          exit.then(() => {
            if (this.exit !== exit)
              return;
            this.exit = true;
            onExitComplete(this.id);
          });
        }
      }
      mount() {
        const { register } = this.node.presenceContext || {};
        if (register) {
          this.unmount = register(this.id, this.node);
        }
        this.update();
      }
      unmount() {
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/animations.mjs
    var animations = {
      animation: {
        Feature: AnimationFeature
      },
      exit: {
        Feature: ExitAnimationFeature
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/gestures/drag/index.mjs
    var DragGesture = class extends Feature {
      constructor(node) {
        super(node);
        this.removeGroupControls = noop;
        this.removeListeners = noop;
        this.controls = new VisualElementDragControls(node);
      }
      mount() {
        const { dragControls } = this.node.getProps();
        if (dragControls) {
          this.removeGroupControls = dragControls.subscribe(this.controls);
        }
        this.removeListeners = this.controls.addListeners() || noop;
      }
      update() {
        const { dragControls, drag: drag2 } = this.node.getProps();
        const { dragControls: prevDragControls, drag: prevDrag } = this.node.prevProps || {};
        if (dragControls !== prevDragControls) {
          this.removeGroupControls();
          if (dragControls) {
            this.removeGroupControls = dragControls.subscribe(this.controls);
          }
        }
        if (prevDrag && !drag2)
          this.controls.stop(void 0, void 0, prevDrag);
      }
      unmount() {
        this.removeGroupControls();
        this.removeListeners();
        if (!this.controls.isDragging) {
          this.controls.endPanSession();
        }
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/gestures/pan/index.mjs
    var asyncHandler = (handler) => (event, info) => {
      if (handler) {
        frame.update(() => handler(event, info), false, true);
      }
    };
    var PanGesture = class extends Feature {
      constructor() {
        super(...arguments);
        this.removePointerDownListener = noop;
      }
      onPointerDown(pointerDownEvent) {
        this.session = new PanSession(pointerDownEvent, this.createPanHandlers(), {
          transformPagePoint: this.node.getTransformPagePoint(),
          // Fixes https://github.com/motiondivision/motion/issues/2270
          contextWindow: this.node.current?.ownerDocument.defaultView
        });
      }
      createPanHandlers() {
        const { onPanSessionStart, onPanStart, onPan, onPanEnd } = this.node.getProps();
        return {
          onSessionStart: asyncHandler(onPanSessionStart),
          onStart: asyncHandler(onPanStart),
          onMove: asyncHandler(onPan),
          onEnd: (event, info) => {
            delete this.session;
            if (onPanEnd) {
              frame.postRender(() => onPanEnd(event, info));
            }
          }
        };
      }
      mount() {
        this.removePointerDownListener = addPointerEvent(this.node.current, "pointerdown", (event) => this.onPointerDown(event));
      }
      update() {
        this.session?.updateHandlers(this.createPanHandlers());
      }
      unmount() {
        this.removePointerDownListener();
        this.session?.end();
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/layout/MeasureLayout.mjs
    var import_jsx_runtime16 = require("react/jsx-runtime");
    var import_react27 = require("react");
    var hasTakenAnySnapshot = false;
    var layoutOptions = ({ layout: layout2, layoutDependency, layoutAnchor }) => ({
      layout: layout2,
      layoutDependency,
      layoutAnchor,
      animationType: typeof layout2 === "string" ? layout2 : "both"
    });
    var switchLayoutId = (projection, layoutId) => {
      const { snapshot } = projection;
      const stack = projection.getStack();
      stack?.remove(projection);
      const lead = stack?.lead;
      if (stack?.prevLead === projection && lead.resumeFrom === projection)
        lead.resumeFrom = lead.currentAnimation = projection.resumingFrom = void 0;
      projection.options.layoutId = layoutId;
      if (!layoutId) {
        projection.needsShow = true;
        return;
      }
      projection.root.registerSharedNode(layoutId, projection);
      return () => {
        const { resumeFrom } = projection;
        if (resumeFrom?.isPresent !== false && projection.getStack().members.includes(resumeFrom)) {
          resumeFrom.hide();
          projection.resumeFrom = void 0;
          projection.snapshot = snapshot;
        }
      };
    };
    var MeasureLayoutWithContext = class extends import_react27.Component {
      /**
       * This only mounts projection nodes for components that
       * need measuring, we might want to do it for all components
       * in order to incorporate transforms
       */
      componentDidMount() {
        const { visualElement, layoutGroup, switchLayoutGroup, layoutId } = this.props;
        const { projection } = visualElement;
        if (projection) {
          layoutGroup.group?.add(projection);
          layoutId && switchLayoutGroup?.register?.(projection);
          if (hasTakenAnySnapshot) {
            projection.root.didUpdate();
          }
          if (projection.options.layoutId !== layoutId)
            switchLayoutId(projection, layoutId)?.();
          projection.addEventListener("animationComplete", () => this.safeToRemove());
          projection.setOptions({
            ...projection.options,
            ...layoutOptions(this.props),
            onExitComplete: () => this.safeToRemove()
          });
        }
        globalProjectionState.hasEverUpdated = true;
      }
      getSnapshotBeforeUpdate(prevProps) {
        const { layoutDependency, layoutId, visualElement, drag: drag2, isPresent } = this.props;
        const { projection } = visualElement;
        if (!projection)
          return null;
        projection.isPresent = isPresent;
        this.takeOver = prevProps.layoutId !== layoutId ? (projection.willUpdate(), switchLayoutId(projection, layoutId)) : void 0;
        projection.setOptions({
          ...projection.options,
          ...layoutOptions(this.props)
        });
        hasTakenAnySnapshot = true;
        if (drag2 || prevProps.layoutDependency !== layoutDependency || layoutDependency === void 0 || prevProps.isPresent !== isPresent) {
          projection.willUpdate();
        } else {
          this.safeToRemove();
        }
        if (prevProps.isPresent !== isPresent) {
          if (isPresent) {
            projection.promote();
          } else if (!projection.relegate()) {
            frame.postRender(() => {
              projection.getStack()?.members.length || this.safeToRemove();
            });
          }
        }
        return null;
      }
      componentDidUpdate() {
        const { projection } = this.props.visualElement;
        if (projection) {
          this.takeOver?.();
          projection.root.didUpdate();
          microtask.postRender(() => {
            if (!projection.currentAnimation && projection.isLead()) {
              this.safeToRemove();
            }
          });
        }
      }
      componentWillUnmount() {
        const { visualElement, layoutGroup, switchLayoutGroup: promoteContext } = this.props;
        const { projection } = visualElement;
        hasTakenAnySnapshot = true;
        if (projection) {
          projection.scheduleCheckAfterUnmount();
          layoutGroup.group?.remove(projection);
          promoteContext?.deregister?.(projection);
        }
      }
      safeToRemove() {
        this.props.safeToRemove?.();
      }
      render() {
        return null;
      }
    };
    function MeasureLayout(props) {
      const [isPresent, safeToRemove] = usePresence2();
      const layoutGroup = (0, import_react27.useContext)(LayoutGroupContext);
      return (0, import_jsx_runtime16.jsx)(MeasureLayoutWithContext, { ...props, layoutGroup, switchLayoutGroup: (0, import_react27.useContext)(SwitchLayoutGroupContext), isPresent, safeToRemove });
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/drag.mjs
    var drag = {
      pan: {
        Feature: PanGesture
      },
      drag: {
        Feature: DragGesture,
        ProjectionNode: HTMLProjectionNode,
        MeasureLayout
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/gestures/hover.mjs
    function handleGestureEvent(node, event, gesture, lifecycle, isRepeat) {
      const { props } = node;
      const whileKey = "while" + gesture;
      if (!isRepeat && node.animationState && props[whileKey]) {
        node.animationState.setActive(whileKey, lifecycle === "Start");
      }
      const callback = props["on" + gesture + lifecycle];
      if (callback) {
        frame.postRender(() => callback(event, extractEventInfo(event)));
      }
    }
    var HoverGesture = class extends Feature {
      mount() {
        const { current } = this.node;
        if (!current)
          return;
        this.unmount = hover(current, (_element, startEvent) => {
          handleGestureEvent(this.node, startEvent, "Hover", "Start");
          return (endEvent) => handleGestureEvent(this.node, endEvent, "Hover", "End");
        });
      }
      unmount() {
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/gestures/focus.mjs
    var FocusGesture = class extends Feature {
      constructor() {
        super(...arguments);
        this.isActive = false;
      }
      onFocus() {
        let isFocusVisible = false;
        try {
          isFocusVisible = this.node.current.matches(":focus-visible");
        } catch (e) {
          isFocusVisible = true;
        }
        if (!isFocusVisible || !this.node.animationState)
          return;
        this.node.animationState.setActive("whileFocus", true);
        this.isActive = true;
      }
      onBlur() {
        if (!this.isActive || !this.node.animationState)
          return;
        this.node.animationState.setActive("whileFocus", false);
        this.isActive = false;
      }
      mount() {
        this.unmount = pipe(addDomEvent(this.node.current, "focus", () => this.onFocus()), addDomEvent(this.node.current, "blur", () => this.onBlur()));
      }
      unmount() {
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/gestures/press.mjs
    function handlePressEvent(node, event, lifecycle, isRepeat) {
      if (node.current instanceof HTMLButtonElement && node.current.disabled) {
        return;
      }
      handleGestureEvent(node, event, "Tap", lifecycle, isRepeat);
    }
    var PressGesture = class extends Feature {
      constructor() {
        super(...arguments);
        this.options = {};
      }
      mount() {
        const { current } = this.node;
        if (!current)
          return;
        this.update();
        this.unmount = press(current, (_element, startEvent) => {
          handlePressEvent(this.node, startEvent, "Start");
          return {
            onComplete: (endEvent, { success }) => handlePressEvent(this.node, endEvent, success ? "" : "Cancel"),
            onRepeat: () => handlePressEvent(this.node, startEvent, "", true)
          };
        }, this.options);
      }
      update() {
        const { options, node } = this;
        const { globalTapTarget, propagate, tap } = node.props;
        for (const key in options)
          delete options[key];
        Object.assign(options, tap, {
          useGlobalTarget: globalTapTarget,
          stopPropagation: propagate?.tap === false
        });
      }
      unmount() {
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/viewport/observers.mjs
    var observerCallbacks = /* @__PURE__ */ new WeakMap();
    var observers = /* @__PURE__ */ new WeakMap();
    var fireObserverCallback = (entry) => {
      const callback = observerCallbacks.get(entry.target);
      callback && callback(entry);
    };
    var fireAllObserverCallbacks = (entries) => {
      entries.forEach(fireObserverCallback);
    };
    function initIntersectionObserver({ root, ...options }) {
      const lookupRoot = root || document;
      if (!observers.has(lookupRoot)) {
        observers.set(lookupRoot, {});
      }
      const rootObservers = observers.get(lookupRoot);
      const key = JSON.stringify(options);
      if (!rootObservers[key]) {
        rootObservers[key] = new IntersectionObserver(fireAllObserverCallbacks, { root, ...options });
      }
      return rootObservers[key];
    }
    function observeIntersection(element, options, callback) {
      const rootInteresectionObserver = initIntersectionObserver(options);
      observerCallbacks.set(element, callback);
      rootInteresectionObserver.observe(element);
      return () => {
        observerCallbacks.delete(element);
        rootInteresectionObserver.unobserve(element);
      };
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
    var thresholdNames = {
      some: 0,
      all: 1
    };
    var InViewFeature = class extends Feature {
      constructor() {
        super(...arguments);
        this.hasEnteredView = false;
        this.isInView = false;
      }
      startObserver() {
        this.stopObserver?.();
        const { viewport = {} } = this.node.getProps();
        const { root, margin: rootMargin, amount = "some", once } = viewport;
        const options = {
          root: root ? root.current : void 0,
          rootMargin,
          threshold: typeof amount === "number" ? amount : thresholdNames[amount]
        };
        const onIntersectionUpdate = (entry) => {
          const { isIntersecting } = entry;
          if (this.isInView === isIntersecting)
            return;
          this.isInView = isIntersecting;
          if (once && !isIntersecting && this.hasEnteredView) {
            return;
          } else if (isIntersecting) {
            this.hasEnteredView = true;
          }
          if (this.node.animationState) {
            this.node.animationState.setActive("whileInView", isIntersecting);
          }
          const { onViewportEnter, onViewportLeave } = this.node.getProps();
          const callback = isIntersecting ? onViewportEnter : onViewportLeave;
          callback && callback(entry);
        };
        this.stopObserver = observeIntersection(this.node.current, options, onIntersectionUpdate);
      }
      mount() {
        this.startObserver();
      }
      update() {
        if (typeof IntersectionObserver === "undefined")
          return;
        const { props, prevProps } = this.node;
        const hasOptionsChanged = ["amount", "margin", "root"].some(hasViewportOptionChanged(props, prevProps));
        if (hasOptionsChanged) {
          this.startObserver();
        }
      }
      unmount() {
        this.stopObserver?.();
        this.hasEnteredView = false;
        this.isInView = false;
      }
    };
    function hasViewportOptionChanged({ viewport = {} }, { viewport: prevViewport = {} } = {}) {
      return (name) => viewport[name] !== prevViewport[name];
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/gestures.mjs
    var gestureAnimations = {
      inView: {
        Feature: InViewFeature
      },
      tap: {
        Feature: PressGesture
      },
      focus: {
        Feature: FocusGesture
      },
      hover: {
        Feature: HoverGesture
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/motion/features/layout.mjs
    var layout = {
      layout: {
        ProjectionNode: HTMLProjectionNode,
        MeasureLayout
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/components/motion/feature-bundle.mjs
    var featureBundle = /* @__PURE__ */ Object.assign({}, animations, gestureAnimations, drag, layout);

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
    var motion = /* @__PURE__ */ createMotionProxy(featureBundle, createDomVisualElement);

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/use-motion-value-event.mjs
    var import_react28 = require("react");
    function useMotionValueEvent(value, event, callback) {
      (0, import_react28.useInsertionEffect)(() => value.on(event, callback), [value, event, callback]);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-motion-value.mjs
    var import_react29 = require("react");
    function useMotionValue(initial) {
      const value = useConstant(() => motionValue(initial));
      const { isStatic } = (0, import_react29.useContext)(MotionConfigContext);
      if (isStatic) {
        const [, setLatest] = (0, import_react29.useState)(initial);
        (0, import_react29.useEffect)(() => value.on("change", setLatest), []);
      }
      return value;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-combine-values.mjs
    function useCombineMotionValues(values, combineValues) {
      const value = useMotionValue(combineValues());
      const updateValue = () => value.set(combineValues());
      updateValue();
      useIsomorphicLayoutEffect(() => {
        const scheduleUpdate = () => frame.preRender(updateValue, false, true);
        const subscriptions = values.map((v) => v.on("change", scheduleUpdate));
        updateValue();
        return () => {
          subscriptions.forEach((unsubscribe) => unsubscribe());
          cancelFrame(updateValue);
        };
      });
      return value;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-follow-value.mjs
    var import_react30 = require("react");

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-computed.mjs
    function useComputed(compute) {
      collectMotionValues.current = [];
      compute();
      const value = useCombineMotionValues(collectMotionValues.current, compute);
      collectMotionValues.current = void 0;
      return value;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-follow-value.mjs
    function useFollow(source, options, attach) {
      const { isStatic } = (0, import_react30.useContext)(MotionConfigContext);
      const getFromSource = () => isMotionValue(source) ? source.get() : source;
      if (isStatic) {
        return useComputed(getFromSource);
      }
      const value = useMotionValue(getFromSource());
      (0, import_react30.useInsertionEffect)(() => {
        return attach(value, source, options);
      }, [value, JSON.stringify(options)]);
      return value;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-spring.mjs
    function useSpring(source, options = {}) {
      return useFollow(source, options, attachSpring);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/value/use-transform.mjs
    function useTransform(input, inputRangeOrTransformer, outputRangeOrMap, options) {
      if (typeof input === "function") {
        return useComputed(input);
      }
      const isOutputMap = outputRangeOrMap !== void 0 && !Array.isArray(outputRangeOrMap) && typeof inputRangeOrTransformer !== "function";
      if (isOutputMap) {
        return useMapTransform(input, inputRangeOrTransformer, outputRangeOrMap, options);
      }
      const outputRange = outputRangeOrMap;
      const transformer = typeof inputRangeOrTransformer === "function" ? inputRangeOrTransformer : transform(inputRangeOrTransformer, outputRange, options);
      const result = Array.isArray(input) ? useListTransform(input, transformer) : useListTransform([input], ([latest]) => transformer(latest));
      const inputAccelerate = !Array.isArray(input) ? input.accelerate : void 0;
      if (inputAccelerate && !inputAccelerate.isTransformed && typeof inputRangeOrTransformer !== "function" && Array.isArray(outputRangeOrMap) && options?.clamp !== false && // WAAPI can't call a mixer
      !options?.mixer) {
        const ease2 = options?.ease;
        result.accelerate = {
          ...inputAccelerate,
          times: [0, ...inputRangeOrTransformer, 1],
          keyframes: [
            outputRangeOrMap[0],
            ...outputRangeOrMap,
            outputRangeOrMap[outputRangeOrMap.length - 1]
          ],
          isTransformed: true,
          ...ease2 ? { ease: Array.isArray(ease2) ? [ease2[0], ...ease2] : ease2 } : {}
        };
      }
      return result;
    }
    function useListTransform(values, transformer) {
      const latest = useConstant(() => []);
      return useCombineMotionValues(values, () => {
        latest.length = 0;
        const numValues = values.length;
        for (let i = 0; i < numValues; i++) {
          latest[i] = values[i].get();
        }
        return transformer(latest);
      });
    }
    function useMapTransform(inputValue, inputRange, outputMap, options) {
      const keys = useConstant(() => Object.keys(outputMap));
      const output = useConstant(() => ({}));
      for (const key of keys) {
        output[key] = useTransform(inputValue, inputRange, outputMap[key], options);
      }
      return output;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs
    var import_react31 = require("react");
    function useReducedMotion() {
      !hasReducedMotionListener.current && initPrefersReducedMotion();
      const [shouldReduceMotion] = (0, import_react31.useState)(prefersReducedMotion.current);
      if (false) {
        warnOnce(shouldReduceMotion !== true, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled");
      }
      return shouldReduceMotion;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/utils/is-dom-keyframes.mjs
    function isDOMKeyframes(keyframes2) {
      return typeof keyframes2 === "object" && !Array.isArray(keyframes2);
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/animate/resolve-subjects.mjs
    function resolveSubjects(subject, keyframes2, scope, selectorCache) {
      if (subject == null) {
        return [];
      }
      if (typeof subject === "string" && isDOMKeyframes(keyframes2)) {
        return resolveElements(subject, scope, selectorCache);
      } else if (subject instanceof NodeList) {
        return Array.from(subject);
      } else if (Array.isArray(subject)) {
        return subject.filter((s) => s != null);
      } else {
        return [subject];
      }
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-repeat-duration.mjs
    function calculateRepeatDuration(duration, repeat, repeatDelay) {
      return duration * (repeat + 1) + repeatDelay * repeat;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/utils/calc-time.mjs
    function calcLabelTime(position, labels) {
      if (labels.has(position))
        return labels.get(position);
      const [, name, offset] = position.match(/^(.+?)([+-][\d.]+)$/) || [];
      return labels.has(name) ? Math.max(0, labels.get(name) + parseFloat(offset)) : void 0;
    }
    function calcNextTime(current, next, prev, labels) {
      if (typeof next === "number") {
        return next;
      } else if (next.startsWith("-") || next.startsWith("+")) {
        return Math.max(0, current + parseFloat(next));
      } else if (next === "<") {
        return prev;
      } else if (next.startsWith("<")) {
        return Math.max(0, prev + parseFloat(next.slice(1)));
      } else {
        return calcLabelTime(next, labels) ?? current;
      }
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/utils/edit.mjs
    function eraseKeyframes(sequence, startTime, endTime) {
      for (let i = 0; i < sequence.length; i++) {
        const keyframe = sequence[i];
        if (keyframe.at > startTime && keyframe.at < endTime) {
          removeItem(sequence, keyframe);
          i--;
        }
      }
    }
    function addKeyframes(sequence, keyframes2, easing, offset, startTime, endTime) {
      eraseKeyframes(sequence, startTime, endTime);
      for (let i = 0; i < keyframes2.length; i++) {
        sequence.push({
          value: keyframes2[i],
          at: mixNumber(startTime, endTime, offset[i]),
          easing: getEasingForSegment(easing, i)
        });
      }
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/utils/normalize-times.mjs
    function normalizeTimes(times, repeat, repeatDelayUnits = 0) {
      const totalUnits = repeat + 1 + repeat * repeatDelayUnits;
      for (let i = 0; i < times.length; i++) {
        times[i] = times[i] / totalUnits;
      }
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/utils/sort.mjs
    function compareByTime(a, b) {
      if (a.at === b.at) {
        if (a.value === null)
          return 1;
        if (b.value === null)
          return -1;
        return 0;
      } else {
        return a.at - b.at;
      }
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/sequence/create.mjs
    var defaultSegmentEasing = "easeInOut";
    var MAX_REPEAT = 20;
    function createAnimationsFromSequence(sequence, { defaultTransition = {}, ...sequenceTransition } = {}, scope, generators, info) {
      const defaultDuration2 = defaultTransition.duration || 0.3;
      const animationDefinitions = /* @__PURE__ */ new Map();
      const sequences = /* @__PURE__ */ new Map();
      const elementCache = {};
      const timeLabels = /* @__PURE__ */ new Map();
      let prevTime = 0;
      let currentTime = 0;
      let totalDuration = 0;
      const resolveSequence = (sequence2, base) => {
        let sequenceEnd = base;
        const resolveTime = (at2) => typeof at2 === "number" ? base + at2 : calcNextTime(currentTime, at2, prevTime, timeLabels);
        for (let i = 0; i < sequence2.length; i++) {
          const segment = sequence2[i];
          if (typeof segment === "string") {
            timeLabels.set(segment, currentTime);
            continue;
          } else if (!Array.isArray(segment)) {
            const start = segment.at === void 0 ? currentTime : resolveTime(segment.at);
            if ("sequence" in segment) {
              prevTime = currentTime = start;
              currentTime = resolveSequence(segment.sequence, start);
              prevTime = start;
              sequenceEnd = Math.max(sequenceEnd, currentTime);
            } else {
              timeLabels.set(segment.name, start);
            }
            continue;
          }
          let [subject, keyframes2, transition2 = {}] = segment;
          if (transition2.at !== void 0) {
            currentTime = resolveTime(transition2.at);
          }
          let maxDuration2 = 0;
          const resolveValueSequence = (valueKeyframes, valueTransition, valueSequence, elementIndex = 0, numSubjects = 0) => {
            const valueKeyframesAsList = keyframesAsList(valueKeyframes);
            const { delay: delay2 = 0, times = defaultOffset(valueKeyframesAsList), type = defaultTransition.type || "keyframes", repeat, repeatType, repeatDelay = 0, ...remainingTransition } = valueTransition;
            let { ease: ease2 = defaultTransition.ease || "easeOut", duration } = valueTransition;
            valueSequence.mixer || (valueSequence.mixer = valueTransition.mixer);
            const calculatedDelay = typeof delay2 === "function" ? delay2(elementIndex, numSubjects) : delay2;
            const numKeyframes = valueKeyframesAsList.length;
            const createGenerator = isGenerator(type) ? type : generators?.[type || "keyframes"];
            if (numKeyframes <= 2 && createGenerator) {
              let absoluteDelta = 100;
              if (numKeyframes === 2 && isNumberKeyframesArray(valueKeyframesAsList)) {
                const delta = valueKeyframesAsList[1] - valueKeyframesAsList[0];
                absoluteDelta = Math.abs(delta);
              }
              const springTransition = {
                ...defaultTransition,
                ...remainingTransition
              };
              if (duration !== void 0) {
                springTransition.duration = secondsToMilliseconds(duration);
              }
              const springEasing = createGeneratorEasing(springTransition, absoluteDelta, createGenerator);
              ease2 = springEasing.ease;
              duration = springEasing.duration;
            }
            duration ?? (duration = defaultDuration2);
            const startTime = currentTime + calculatedDelay;
            if (times.length === 1 && times[0] === 0) {
              times[1] = 1;
            }
            const remainder = times.length - valueKeyframesAsList.length;
            remainder > 0 && fillOffset(times, remainder);
            valueKeyframesAsList.length === 1 && valueKeyframesAsList.unshift(null);
            if (repeat) {
              typeof process !== "undefined" && false;
            }
            if (repeat && repeat < MAX_REPEAT) {
              const repeatDelayUnits = duration > 0 ? repeatDelay / duration : 0;
              duration = calculateRepeatDuration(duration, repeat, repeatDelay);
              const originalKeyframes = [...valueKeyframesAsList];
              const originalTimes = [...times];
              ease2 = Array.isArray(ease2) ? [...ease2] : [ease2];
              const originalEase = [...ease2];
              const isFlipping = repeatType === "reverse" || repeatType === "mirror";
              let flippedKeyframes = originalKeyframes;
              let flippedEases = originalEase;
              if (isFlipping) {
                flippedKeyframes = [...originalKeyframes].reverse();
                if (repeatType === "reverse") {
                  flippedEases = [...originalEase].reverse().map((e) => typeof e === "function" ? reverseEasing(e) : e);
                }
              }
              for (let repeatIndex = 0; repeatIndex < repeat; repeatIndex++) {
                const isFlipped = isFlipping && repeatIndex % 2 === 0;
                const iterKeyframes = isFlipped ? flippedKeyframes : originalKeyframes;
                const iterEase = isFlipped ? flippedEases : originalEase;
                const iterStartOffset = (repeatIndex + 1) * (1 + repeatDelayUnits);
                if (repeatDelayUnits > 0) {
                  valueKeyframesAsList.push(valueKeyframesAsList[valueKeyframesAsList.length - 1]);
                  times.push(iterStartOffset);
                  ease2.push("linear");
                }
                valueKeyframesAsList.push(...iterKeyframes);
                for (let keyframeIndex = 0; keyframeIndex < iterKeyframes.length; keyframeIndex++) {
                  times.push(originalTimes[keyframeIndex] + iterStartOffset);
                  ease2.push(keyframeIndex === 0 ? "linear" : getEasingForSegment(iterEase, keyframeIndex - 1));
                }
              }
              normalizeTimes(times, repeat, repeatDelayUnits);
            }
            const targetTime = startTime + duration;
            addKeyframes(valueSequence, valueKeyframesAsList, ease2, times, startTime, targetTime);
            maxDuration2 = Math.max(calculatedDelay + duration, maxDuration2);
            totalDuration = Math.max(targetTime, totalDuration);
          };
          if (isMotionValue(subject)) {
            const subjectSequence = getSubjectSequence(subject, sequences);
            resolveValueSequence(keyframes2, transition2, getValueSequence("default", subjectSequence));
          } else {
            const subjects = resolveSubjects(subject, keyframes2, scope, elementCache);
            const numSubjects = subjects.length;
            for (let subjectIndex = 0; subjectIndex < numSubjects; subjectIndex++) {
              keyframes2 = keyframes2;
              transition2 = transition2;
              const thisSubject = subjects[subjectIndex];
              const subjectSequence = getSubjectSequence(thisSubject, sequences);
              for (const key in keyframes2) {
                resolveValueSequence(keyframes2[key], getValueTransition2(transition2, key), getValueSequence(key, subjectSequence), subjectIndex, numSubjects);
              }
            }
          }
          prevTime = currentTime;
          currentTime += maxDuration2;
          sequenceEnd = Math.max(sequenceEnd, currentTime);
        }
        return sequenceEnd;
      };
      resolveSequence(sequence, 0);
      if (info) {
        info.duration = totalDuration;
        info.labels = timeLabels;
      }
      const { type: _type, ...remainingDefaultTransition } = defaultTransition;
      sequences.forEach((valueSequences, element) => {
        for (const key in valueSequences) {
          const valueSequence = valueSequences[key];
          valueSequence.sort(compareByTime);
          const keyframes2 = [];
          const valueOffset = [];
          const valueEasing = [];
          for (let i = 0; i < valueSequence.length; i++) {
            const { at: at2, value, easing } = valueSequence[i];
            keyframes2.push(value);
            valueOffset.push(progress(0, totalDuration, at2));
            valueEasing.push(easing || "easeOut");
          }
          if (valueOffset[0] !== 0) {
            valueOffset.unshift(0);
            keyframes2.unshift(keyframes2[0]);
            valueEasing.unshift(defaultSegmentEasing);
          }
          if (valueOffset[valueOffset.length - 1] !== 1) {
            valueOffset.push(1);
            keyframes2.push(null);
          }
          if (!animationDefinitions.has(element)) {
            animationDefinitions.set(element, {
              keyframes: {},
              transition: {}
            });
          }
          const definition = animationDefinitions.get(element);
          definition.keyframes[key] = keyframes2;
          definition.transition[key] = {
            ...remainingDefaultTransition,
            duration: totalDuration,
            ease: valueEasing,
            times: valueOffset,
            mixer: valueSequence.mixer || defaultTransition.mixer,
            ...sequenceTransition
          };
        }
      });
      return animationDefinitions;
    }
    function getSubjectSequence(subject, sequences) {
      !sequences.has(subject) && sequences.set(subject, {});
      return sequences.get(subject);
    }
    function getValueSequence(name, sequences) {
      if (!sequences[name])
        sequences[name] = [];
      return sequences[name];
    }
    function keyframesAsList(keyframes2) {
      return Array.isArray(keyframes2) ? keyframes2 : [keyframes2];
    }
    function getValueTransition2(transition2, key) {
      return transition2 && transition2[key] ? {
        ...transition2,
        ...transition2[key]
      } : { ...transition2 };
    }
    var isNumber = (keyframe) => typeof keyframe === "number";
    var isNumberKeyframesArray = (keyframes2) => keyframes2.every(isNumber);

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/animate/subject.mjs
    function isSingleValue(subject, keyframes2) {
      return isMotionValue(subject) || typeof subject === "number" || typeof subject === "string" && !isDOMKeyframes(keyframes2);
    }
    function animateSubject(subject, keyframes2, options, scope) {
      const animations2 = [];
      if (isSingleValue(subject, keyframes2)) {
        animations2.push(animateSingleValue(subject, isDOMKeyframes(keyframes2) ? keyframes2.default || keyframes2 : keyframes2, options ? options.default || options : options));
      } else {
        if (subject == null) {
          return animations2;
        }
        const subjects = resolveSubjects(subject, keyframes2, scope);
        const numSubjects = subjects.length;
        for (let i = 0; i < numSubjects; i++) {
          const thisSubject = subjects[i];
          const transition2 = { ...options };
          if ("delay" in transition2 && typeof transition2.delay === "function") {
            transition2.delay = transition2.delay(i, numSubjects);
          }
          if (thisSubject instanceof Element) {
            animations2.push(...animateElement(thisSubject, keyframes2, transition2, visualElementStore.get(thisSubject)));
          } else {
            animations2.push(...animateEffectSubject(findEffect(thisSubject) ?? propEffect, thisSubject, keyframes2, transition2));
          }
        }
      }
      return animations2;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/animate/sequence.mjs
    function animateSequence(sequence, options, scope, info) {
      const animations2 = [];
      const processedSequence = sequence.map((segment) => {
        if (Array.isArray(segment) && typeof segment[0] === "function") {
          const callback = segment[0];
          const mv = motionValue(0);
          mv.on("change", callback);
          if (segment.length === 1) {
            return [mv, [0, 1]];
          } else if (segment.length === 2) {
            return [mv, [0, 1], segment[1]];
          } else {
            return [mv, segment[1], segment[2]];
          }
        }
        return segment;
      });
      const animationDefinitions = createAnimationsFromSequence(processedSequence, options, scope, { spring }, info);
      const reduceMotion = options?.reduceMotion ?? options?.defaultTransition?.reduceMotion;
      animationDefinitions.forEach(({ keyframes: keyframes2, transition: transition2 }, subject) => {
        animations2.push(...animateSubject(subject, keyframes2, {
          ...transition2,
          reduceMotion
        }));
      });
      return animations2;
    }

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/timeline/index.mjs
    var markerId = 0;
    function inRepeat({ repeat = 0, repeatDelay = 0, repeatType = "loop", delay: delay2 = 0 }, duration, time2, index) {
      const cycle = duration + repeatDelay;
      const isSplit = index === void 0;
      if (isSplit) {
        const t = Math.max(0, time2 - delay2);
        index = cycle && t > 0 ? Math.min(repeat, Math.ceil(t / cycle - 1e-9) - 1) : 0;
        time2 = Math.min(t - index * cycle, duration);
      }
      if (repeatType !== "loop" && index % 2)
        time2 = duration - time2;
      return [index, isSplit ? time2 : delay2 + index * cycle + time2];
    }
    function withAt(segment, at2) {
      const copy = [...segment];
      const i = typeof copy[0] === "function" ? Math.max(1, copy.length - 1) : 2;
      copy[i] = { ...copy[i], at: at2 };
      return copy;
    }
    var label = (name, at2) => at2 === void 0 ? name : { name, at: at2 };
    function rewind(animation) {
      animation.pause();
      animation.time = 0;
      animation.stop();
    }
    var Timeline = class _Timeline {
      /**
       * `animations` are already running animations of `items`, as
       * animate() makes them. The timeline plays these until it's first
       * changed, so it costs nothing over the animations themselves until
       * then.
       */
      constructor(items = [], options = {}, animations2) {
        this.options = options;
        this.entries = [];
        this.repeatIndex = 0;
        this.prevTime = 0;
        this.markers = [];
        this.labels = /* @__PURE__ */ new Map();
        this.totalDuration = 0;
        this.isDirty = false;
        this.isDone = false;
        this.isRebuilding = false;
        this.playbackSpeed = 1;
        this.motionScope = activeScope.current;
        this.isKilled = false;
        this.isWrapped = false;
        this.stop = () => {
          this.flush();
          this.group?.stop();
        };
        this.isPaused = options.autoplay === false;
        this.newFinished();
        items.forEach((item) => this.add(item));
        if (animations2) {
          this.isDirty = false;
          this.isWrapped = true;
          this.group = new GroupAnimationWithThen(animations2);
          this.watch();
        } else {
          this.invalidate();
          this.flush();
        }
      }
      /**
       * Add a segment, label or timeline. `at` overrides any `at` already
       * on the segment. The item itself is the handle for `move()` and
       * `remove()`.
       */
      add(item, at2) {
        if (item instanceof _Timeline)
          item.adopt(this);
        return this.push({ item, at: at2 });
      }
      /**
       * Fire a callback when the playhead crosses `at`, in either direction.
       * It receives the direction: 1 forwards, -1 backwards.
       */
      call(callback, at2) {
        return this.push({
          item: callback,
          at: at2,
          marker: { name: "_m" + markerId++, time: 0, callback }
        });
      }
      /**
       * Pause when the playhead reaches `at`.
       */
      addPause(at2, callback) {
        return this.push({
          item: callback || {},
          at: at2,
          marker: { name: "_m" + markerId++, time: 0, callback, pause: true }
        });
      }
      /**
       * Change where an item starts.
       */
      move(item, at2) {
        this.entries.forEach((entry) => {
          if (entry.item === item)
            entry.at = at2;
        });
        return this.invalidate();
      }
      /**
       * Remove a segment, label, callback or timeline.
       */
      remove(item) {
        if (item instanceof _Timeline)
          item.parent = void 0;
        this.entries = this.entries.filter((entry) => entry.item !== item);
        return this.invalidate();
      }
      clear() {
        this.entries = [];
        return this.invalidate();
      }
      /**
       * The time of a label in seconds, or `undefined` if there's no label
       * with this name.
       */
      getLabelTime(name) {
        this.flush();
        return this.labels.get(name);
      }
      /**
       * Jump to a time in seconds or a label.
       */
      seek(position) {
        this.time = this.resolve(position);
        return this;
      }
      /**
       * Play forwards or backwards to a time or label, then pause there.
       */
      playTo(position) {
        const stopAt = this.resolve(position);
        const duration = this.iterationDuration;
        const time2 = this.time;
        const [index] = inRepeat(this.options, duration, time2);
        const target = inRepeat(this.options, duration, stopAt, index)[1];
        const speed = Math.abs(this.speed);
        this.speed = target < time2 ? -speed : speed;
        this.stopAt = stopAt;
        this.clock || this.invalidate();
        this.play();
        return this;
      }
      reverse() {
        this.speed = -this.speed;
        this.play();
        return this;
      }
      get progress() {
        return this.duration ? this.time / this.duration : 0;
      }
      set progress(progress2) {
        this.time = progress2 * this.duration;
      }
      get time() {
        return this.active()?.time ?? 0;
      }
      set time(time2) {
        this.flush();
        this.prevTime = time2;
        this.group && (this.group.time = time2);
        this.repeatIndex = this.currentRepeat();
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(speed) {
        this.playbackSpeed = speed;
        this.group && (this.group.speed = speed);
      }
      get duration() {
        this.flush();
        return this.isWrapped ? this.group.duration : this.totalDuration;
      }
      get iterationDuration() {
        this.flush();
        return this.isWrapped ? this.group.iterationDuration : this.totalDuration;
      }
      get state() {
        return this.active()?.state ?? "idle";
      }
      get startTime() {
        return this.active()?.startTime ?? null;
      }
      play() {
        this.flush();
        this.isPaused = false;
        this.group?.play();
        if (this.isDone) {
          this.newFinished();
          this.watch();
        }
      }
      pause() {
        this.flush();
        this.isPaused = true;
        this.group?.pause();
      }
      cancel() {
        this.flush();
        this.group?.cancel();
      }
      complete() {
        this.flush();
        this.group?.complete();
      }
      attachTimeline(timeline) {
        this.flush();
        this.scrollTimeline = timeline;
        this.detachScroll = this.group?.attachTimeline(timeline);
        return () => {
          this.scrollTimeline = void 0;
          this.detachScroll?.();
        };
      }
      then(onResolve, onReject) {
        return this.finished.then(onResolve, onReject);
      }
      /**
       * The current animations, if any are running. Skipped animations
       * (skipAnimations, reduced motion) can leave the group empty.
       */
      active() {
        this.flush();
        return this.group?.animations.length ? this.group : void 0;
      }
      push(entry) {
        this.entries.push(entry);
        return this.invalidate();
      }
      /**
       * Schedule a rebuild. A nested timeline passes changes up, as it's
       * built as part of its parent.
       */
      invalidate() {
        if (this.parent) {
          this.parent.invalidate();
        } else if (!this.isDirty) {
          this.isDirty = true;
          queueMicrotask(() => this.flush());
        }
        return this;
      }
      /**
       * Apply pending changes now, so reads straight after a change
       * reflect it.
       */
      flush() {
        this.isDirty && !this.parent && !this.isKilled && this.build();
      }
      adopt(parent) {
        if (this.group) {
          rewind(this.group);
          this.group = void 0;
        }
        this.isDirty = false;
        this.parent = parent;
      }
      build() {
        const prevDuration = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
        this.isDirty = false;
        this.isWrapped = false;
        const prev = this.group;
        let time2 = 0;
        if (prev) {
          this.isRebuilding = true;
          if (this.scrollTimeline) {
            this.detachScroll?.();
            prev.cancel();
          } else {
            time2 = prev.animations.length ? prev.time : 0;
            rewind(prev);
          }
          this.isRebuilding = false;
        }
        const { defaultTransition, onComplete, onUpdate, onRepeat, onReverseComplete, autoplay, scope, ...options } = this.options;
        const playback = {};
        if (scope?.reduceMotion !== void 0) {
          playback.reduceMotion = scope.reduceMotion;
        }
        if (scope?.skipAnimations !== void 0) {
          playback.skipAnimations = scope.skipAnimations;
        }
        Object.assign(playback, options);
        const markers = /* @__PURE__ */ new Map();
        const info = {};
        const prevScope = activeScope.current;
        activeScope.current = this.motionScope;
        let animations2;
        try {
          animations2 = animateSequence(this.toSequence(markers), { defaultTransition, ...playback }, scope, info);
        } finally {
          activeScope.current = prevScope;
        }
        const labels = info.labels;
        let duration = playback.duration ?? info.duration;
        const scale2 = info.duration ? duration / info.duration : 1;
        labels.forEach((time3, name) => labels.set(name, time3 * scale2));
        this.markers = [];
        markers.forEach((marker, name) => {
          marker.time = labels.get(name);
          labels.delete(name);
          duration = Math.max(duration, marker.time);
          this.markers.push(marker);
        });
        this.markers.sort((a, b) => a.time - b.time);
        this.labels = labels;
        this.totalDuration = duration;
        this.clock = this.clockAnimation = void 0;
        if (this.markers.length || this.stopAt !== void 0 || onUpdate || onRepeat) {
          const clock = this.clock = motionValue(0);
          clock.on("change", (t) => clock === this.clock && this.onClock(t));
          animations2.unshift(this.clockAnimation = animateSingleValue(clock, [0, duration], {
            ...playback,
            duration,
            ease: "linear"
          }));
        }
        const group = this.group = new GroupAnimationWithThen(animations2);
        const { delay: delay2 = 0, repeat = 0, repeatDelay = 0 } = this.options;
        const [index, position] = inRepeat(this.options, prevDuration, time2);
        if (time2 > delay2) {
          time2 = inRepeat(this.options, duration, Math.min(position, duration), index)[1];
        }
        if (this.isDone && time2 < delay2 + (repeat + 1) * (duration + repeatDelay) - repeatDelay) {
          this.newFinished();
        }
        if (this.scrollTimeline) {
          this.detachScroll = group.attachTimeline(this.scrollTimeline);
        } else {
          group.speed = this.playbackSpeed;
          if (this.isPaused)
            group.pause();
          if (time2)
            group.time = time2;
        }
        this.repeatIndex = this.currentRepeat();
        this.prevTime = time2 || -1;
        this.watch();
      }
      toSequence(markers) {
        return this.entries.map(({ item, at: at2, marker }) => {
          if (marker) {
            markers.set(marker.name, marker);
            return label(marker.name, at2);
          }
          if (item instanceof _Timeline) {
            return { sequence: item.toSequence(markers), at: at2 };
          }
          if (typeof item === "string")
            return label(item, at2);
          if (at2 === void 0)
            return item;
          return Array.isArray(item) ? withAt(item, at2) : { ...item, at: at2 };
        });
      }
      resolve(position) {
        this.flush();
        return typeof position === "number" ? position : calcLabelTime(position, this.labels) ?? this.time;
      }
      /**
       * The repeat the clock is in, from its time across all repeats.
       */
      currentRepeat() {
        return inRepeat(this.options, this.totalDuration, this.clockAnimation?.time ?? 0)[0];
      }
      onClock(time2) {
        let prevTime = this.prevTime;
        this.prevTime = time2;
        if (this.isRebuilding)
          return;
        const { onUpdate, onRepeat, repeatType = "loop" } = this.options;
        onUpdate?.(time2);
        const repeatIndex = this.currentRepeat();
        const step = repeatIndex > this.repeatIndex ? 1 : -1;
        while (repeatIndex !== this.repeatIndex) {
          const isForward = this.speed > 0 === (repeatType === "loop" || !(this.repeatIndex % 2));
          const edge = isForward ? this.totalDuration : 0;
          if (this.cross(prevTime, edge))
            return;
          this.repeatIndex += step;
          onRepeat?.();
          prevTime = repeatType === "loop" ? isForward ? -1 : Infinity : edge;
        }
        this.cross(prevTime, time2);
      }
      /**
       * Fire markers between two playhead times. Returns `true` if it
       * paused.
       */
      cross(from, to) {
        if (from === to)
          return;
        const isForward = to > from;
        const crossed = (t) => isForward ? t > from && t <= to : t < from && t >= to;
        const markers = isForward ? this.markers : [...this.markers].reverse();
        for (const marker of markers) {
          if (!crossed(marker.time))
            continue;
          marker.callback?.(isForward ? 1 : -1);
          if (marker.pause)
            return this.pauseAt(marker.time);
        }
        if (this.stopAt !== void 0 && crossed(this.stopAt)) {
          this.pauseAt(this.stopAt);
          this.stopAt = void 0;
          return true;
        }
      }
      /**
       * Pause at a playhead position in the current repeat.
       */
      pauseAt(position) {
        this.pause();
        this.time = inRepeat(this.options, this.totalDuration, position, this.repeatIndex)[1];
        return true;
      }
      watch() {
        const group = this.group;
        group.finished.then(() => {
          if (group !== this.group || this.isDone)
            return;
          this.isDone = true;
          const { onComplete, onReverseComplete } = this.options;
          const callback = this.speed < 0 && onReverseComplete || onComplete;
          const resolve = this.resolveFinished;
          callback?.();
          resolve();
        });
      }
      newFinished() {
        this.isDone = false;
        this.finished = new Promise((resolve) => {
          this.resolveFinished = resolve;
        });
        const { scope } = this.options;
        const remove = this.motionScope?.add(() => {
          this.isKilled = true;
          this.stop();
        });
        scope?.animations.push(this);
        this.finished.then(() => {
          remove?.();
          scope && removeItem(scope.animations, this);
        });
      }
    };

    // node_modules/.pnpm/framer-motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/framer-motion/dist/es/animation/animate/index.mjs
    function isSequence(value) {
      return Array.isArray(value) && value.some((item) => Array.isArray(item) || item?.sequence);
    }
    function createScopedAnimate(options = {}) {
      const { scope, reduceMotion, skipAnimations } = options;
      function scopedAnimate(subjectOrSequence, optionsOrKeyframes, options2) {
        const scopeTransition = activeScope.current?.transition;
        const inherited = {};
        if (reduceMotion !== void 0)
          inherited.reduceMotion = reduceMotion;
        if (skipAnimations !== void 0)
          inherited.skipAnimations = skipAnimations;
        let timeline;
        if (isSequence(subjectOrSequence)) {
          const sequenceOptions = {
            ...inherited,
            ...optionsOrKeyframes,
            scope
          };
          if (scopeTransition) {
            sequenceOptions.defaultTransition = {
              ...scopeTransition,
              ...sequenceOptions.defaultTransition
            };
          }
          sequenceOptions.reduceMotion = optionsOrKeyframes?.reduceMotion ?? sequenceOptions.defaultTransition?.reduceMotion ?? reduceMotion;
          timeline = new Timeline(subjectOrSequence, sequenceOptions);
        } else {
          const { onComplete, ...rest } = options2 || {};
          const transition2 = {
            ...inherited,
            ...scopeTransition,
            ...rest
          };
          const { onUpdate } = rest;
          const segment = typeof subjectOrSequence === "number" || typeof subjectOrSequence === "string" && (typeof optionsOrKeyframes === "string" || Array.isArray(optionsOrKeyframes)) ? [
            onUpdate || (() => {
            }),
            Array.isArray(optionsOrKeyframes) ? optionsOrKeyframes : [subjectOrSequence, optionsOrKeyframes],
            { ...transition2, onUpdate: void 0 }
          ] : [subjectOrSequence, optionsOrKeyframes, transition2];
          timeline = new Timeline([segment], { ...inherited, onComplete, scope }, animateSubject(subjectOrSequence, optionsOrKeyframes, transition2, scope));
        }
        return timeline;
      }
      return scopedAnimate;
    }
    var animate = /* @__PURE__ */ Object.assign(
      /* @__PURE__ */ createScopedAnimate(),
      {
        /**
         * Register an effect so `animate()` can animate the subjects it
         * claims, for instance `animate.addEffect(threeEffect)`. The most
         * recently added effect is tested first. DOM elements are always
         * animated directly.
         */
        addEffect,
        removeEffect
      }
    );

    // node_modules/.pnpm/motion@14.14.0_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/motion/dist/es/react.mjs
    var motion2 = motion;

    // src/client/beui/components/motion/button/base.tsx
    var import_react35 = require("react");

    // src/client/beui/lib/ease.ts
    var EASE_OUT = [0.16, 1, 0.3, 1];
    var SPRING_PRESS = {
      type: "spring",
      stiffness: 500,
      damping: 30,
      mass: 0.6
    };
    var SPRING_SWAP = {
      type: "spring",
      stiffness: 460,
      damping: 30,
      mass: 0.55
    };

    // src/client/beui/lib/hooks/use-hover-capable.ts
    var import_react32 = require("react");
    function useHoverCapable() {
      const [canHover, setCanHover] = (0, import_react32.useState)(false);
      (0, import_react32.useEffect)(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
        const update = () => setCanHover(mq.matches);
        update();
        mq.addEventListener?.("change", update);
        return () => mq.removeEventListener?.("change", update);
      }, []);
      return canHover;
    }

    // node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
    function r(e) {
      var t, f, n = "";
      if ("string" == typeof e || "number" == typeof e) n += e;
      else if ("object" == typeof e) if (Array.isArray(e)) {
        var o = e.length;
        for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
      } else for (f in e) e[f] && (n && (n += " "), n += f);
      return n;
    }
    function clsx() {
      for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
      return n;
    }

    // node_modules/.pnpm/tailwind-merge@3.7.3/node_modules/tailwind-merge/dist/bundle-mjs.mjs
    var concatArrays = (array1, array2) => {
      const combinedArray = new Array(array1.length + array2.length);
      for (let i = 0; i < array1.length; i++) {
        combinedArray[i] = array1[i];
      }
      for (let i = 0; i < array2.length; i++) {
        combinedArray[array1.length + i] = array2[i];
      }
      return combinedArray;
    };
    var createClassValidatorObject = (classGroupId, validator) => ({
      classGroupId,
      validator
    });
    var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
      nextPart,
      validators,
      classGroupId
    });
    var CLASS_PART_SEPARATOR = "-";
    var EMPTY_CONFLICTS = [];
    var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
    var createClassGroupUtils = (config) => {
      const classMap = createClassMap(config);
      const {
        conflictingClassGroups,
        conflictingClassGroupModifiers
      } = config;
      const getClassGroupId = (className) => {
        if (className.startsWith("[") && className.endsWith("]")) {
          return getGroupIdForArbitraryProperty(className);
        }
        const classParts = className.split(CLASS_PART_SEPARATOR);
        const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
        return getGroupRecursive(classParts, startIndex, classMap);
      };
      const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
        if (hasPostfixModifier) {
          const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
          const baseConflicts = conflictingClassGroups[classGroupId];
          if (modifierConflicts) {
            if (baseConflicts) {
              return concatArrays(baseConflicts, modifierConflicts);
            }
            return modifierConflicts;
          }
          return baseConflicts || EMPTY_CONFLICTS;
        }
        return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
      };
      return {
        getClassGroupId,
        getConflictingClassGroupIds
      };
    };
    var getGroupRecursive = (classParts, startIndex, classPartObject) => {
      const classPathsLength = classParts.length - startIndex;
      if (classPathsLength === 0) {
        return classPartObject.classGroupId;
      }
      const currentClassPart = classParts[startIndex];
      const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
      if (nextClassPartObject) {
        const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
        if (result) return result;
      }
      const validators = classPartObject.validators;
      if (validators === null) {
        return void 0;
      }
      const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
      const validatorsLength = validators.length;
      for (let i = 0; i < validatorsLength; i++) {
        const validatorObj = validators[i];
        if (validatorObj.validator(classRest)) {
          return validatorObj.classGroupId;
        }
      }
      return void 0;
    };
    var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
      const content = className.slice(1, -1);
      const colonIndex = content.indexOf(":");
      const property = content.slice(0, colonIndex);
      return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
    })();
    var createClassMap = (config) => {
      const {
        theme,
        classGroups
      } = config;
      return processClassGroups(classGroups, theme);
    };
    var processClassGroups = (classGroups, theme) => {
      const classMap = createClassPartObject();
      for (const classGroupId in classGroups) {
        const group = classGroups[classGroupId];
        processClassesRecursively(group, classMap, classGroupId, theme);
      }
      return classMap;
    };
    var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
      const len = classGroup.length;
      for (let i = 0; i < len; i++) {
        const classDefinition = classGroup[i];
        processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
      }
    };
    var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
      if (typeof classDefinition === "string") {
        processStringDefinition(classDefinition, classPartObject, classGroupId);
        return;
      }
      if (typeof classDefinition === "function") {
        processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
        return;
      }
      processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
    };
    var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
      const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
      classPartObjectToEdit.classGroupId = classGroupId;
    };
    var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
      if (isThemeGetter(classDefinition)) {
        processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
        return;
      }
      if (classPartObject.validators === null) {
        classPartObject.validators = [];
      }
      classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
    };
    var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
      const entries = Object.entries(classDefinition);
      const len = entries.length;
      for (let i = 0; i < len; i++) {
        const [key, value] = entries[i];
        processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
      }
    };
    var getPart = (classPartObject, path) => {
      let current = classPartObject;
      const parts = path.split(CLASS_PART_SEPARATOR);
      const len = parts.length;
      for (let i = 0; i < len; i++) {
        const part = parts[i];
        let next = current.nextPart.get(part);
        if (!next) {
          next = createClassPartObject();
          current.nextPart.set(part, next);
        }
        current = next;
      }
      return current;
    };
    var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
    var createLruCache = (maxCacheSize) => {
      if (maxCacheSize < 1) {
        return {
          get: () => void 0,
          set: () => {
          }
        };
      }
      let cacheSize = 0;
      let cache = /* @__PURE__ */ Object.create(null);
      let previousCache = /* @__PURE__ */ Object.create(null);
      const update = (key, value) => {
        cache[key] = value;
        cacheSize++;
        if (cacheSize > maxCacheSize) {
          cacheSize = 0;
          previousCache = cache;
          cache = /* @__PURE__ */ Object.create(null);
        }
      };
      return {
        get(key) {
          let value = cache[key];
          if (value !== void 0) {
            return value;
          }
          if ((value = previousCache[key]) !== void 0) {
            update(key, value);
            return value;
          }
        },
        set(key, value) {
          if (key in cache) {
            cache[key] = value;
          } else {
            update(key, value);
          }
        }
      };
    };
    var IMPORTANT_MODIFIER = "!";
    var MODIFIER_SEPARATOR = ":";
    var EMPTY_MODIFIERS = [];
    var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
      modifiers,
      hasImportantModifier,
      baseClassName,
      maybePostfixModifierPosition,
      isExternal
    });
    var createParseClassName = (config) => {
      const {
        prefix,
        experimentalParseClassName
      } = config;
      let parseClassName = (className) => {
        const modifiers = [];
        let bracketDepth = 0;
        let parenDepth = 0;
        let modifierStart = 0;
        let postfixModifierPosition;
        const len = className.length;
        for (let index = 0; index < len; index++) {
          const currentCharacter = className[index];
          if (bracketDepth === 0 && parenDepth === 0) {
            if (currentCharacter === MODIFIER_SEPARATOR) {
              modifiers.push(className.slice(modifierStart, index));
              modifierStart = index + 1;
              continue;
            }
            if (currentCharacter === "/") {
              postfixModifierPosition = index;
              continue;
            }
          }
          if (currentCharacter === "[") bracketDepth++;
          else if (currentCharacter === "]") bracketDepth--;
          else if (currentCharacter === "(") parenDepth++;
          else if (currentCharacter === ")") parenDepth--;
          else if (currentCharacter === "\\") index++;
          else if (currentCharacter === '"' || currentCharacter === "'") {
            while (++index < len) {
              const quotedCharacter = className[index];
              if (quotedCharacter === "\\") index++;
              else if (quotedCharacter === currentCharacter) break;
            }
          }
        }
        const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
        let baseClassName = baseClassNameWithImportantModifier;
        let hasImportantModifier = false;
        if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
          baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
          hasImportantModifier = true;
        } else if (
          /**
           * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
           * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
           */
          baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
        ) {
          baseClassName = baseClassNameWithImportantModifier.slice(1);
          hasImportantModifier = true;
        }
        const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? IMPORTANT_MODIFIER.length : 0;
        const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
        return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
      };
      if (prefix) {
        const fullPrefix = prefix + MODIFIER_SEPARATOR;
        const parseClassNameOriginal = parseClassName;
        parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
      }
      if (experimentalParseClassName) {
        const parseClassNameOriginal = parseClassName;
        parseClassName = (className) => experimentalParseClassName({
          className,
          parseClassName: parseClassNameOriginal
        });
      }
      return parseClassName;
    };
    var createSortModifiers = (config) => {
      const modifierWeights = /* @__PURE__ */ new Map();
      config.orderSensitiveModifiers.forEach((mod, index) => {
        modifierWeights.set(mod, 1e6 + index);
      });
      return (modifiers) => {
        const result = [];
        let currentSegment = [];
        for (let i = 0; i < modifiers.length; i++) {
          const modifier = modifiers[i];
          const isArbitrary = modifier[0] === "[";
          const isOrderSensitive = modifierWeights.has(modifier);
          if (isArbitrary || isOrderSensitive) {
            if (currentSegment.length > 0) {
              currentSegment.sort();
              result.push(...currentSegment);
              currentSegment = [];
            }
            result.push(modifier);
          } else {
            currentSegment.push(modifier);
          }
        }
        if (currentSegment.length > 0) {
          currentSegment.sort();
          result.push(...currentSegment);
        }
        return result;
      };
    };
    var createConfigUtils = (config) => ({
      cache: createLruCache(config.cacheSize),
      parseClassName: createParseClassName(config),
      sortModifiers: createSortModifiers(config),
      postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
      ...createClassGroupUtils(config)
    });
    var createPostfixLookupClassGroupIds = (config) => {
      const lookup = /* @__PURE__ */ Object.create(null);
      const classGroupIds = config.postfixLookupClassGroups;
      if (classGroupIds) {
        for (let i = 0; i < classGroupIds.length; i++) {
          lookup[classGroupIds[i]] = true;
        }
      }
      return lookup;
    };
    var SPLIT_CLASSES_REGEX = /\s+/;
    var mergeClassList = (classList, configUtils) => {
      const {
        parseClassName,
        getClassGroupId,
        getConflictingClassGroupIds,
        sortModifiers,
        postfixLookupClassGroupIds
      } = configUtils;
      const classGroupsInConflict = [];
      const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
      let result = "";
      for (let index = classNames.length - 1; index >= 0; index -= 1) {
        const originalClassName = classNames[index];
        const {
          isExternal,
          modifiers,
          hasImportantModifier,
          baseClassName,
          maybePostfixModifierPosition
        } = parseClassName(originalClassName);
        if (isExternal) {
          result = originalClassName + (result.length > 0 ? " " + result : result);
          continue;
        }
        let hasPostfixModifier = !!maybePostfixModifierPosition;
        let classGroupId;
        if (hasPostfixModifier) {
          const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
          classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
          const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
          if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
            classGroupId = classGroupIdWithPostfix;
            hasPostfixModifier = false;
          }
        } else {
          classGroupId = getClassGroupId(baseClassName);
        }
        if (!classGroupId) {
          if (!hasPostfixModifier) {
            result = originalClassName + (result.length > 0 ? " " + result : result);
            continue;
          }
          classGroupId = getClassGroupId(baseClassName);
          if (!classGroupId) {
            result = originalClassName + (result.length > 0 ? " " + result : result);
            continue;
          }
          hasPostfixModifier = false;
        }
        const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
        const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
        const classId = modifierId + classGroupId;
        if (classGroupsInConflict.indexOf(classId) > -1) {
          continue;
        }
        classGroupsInConflict.push(classId);
        const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
        for (let i = 0; i < conflictGroups.length; ++i) {
          const group = conflictGroups[i];
          classGroupsInConflict.push(modifierId + group);
        }
        result = originalClassName + (result.length > 0 ? " " + result : result);
      }
      return result;
    };
    var twJoin = (...classLists) => {
      let index = 0;
      let argument;
      let resolvedValue;
      let string = "";
      while (index < classLists.length) {
        if (argument = classLists[index++]) {
          if (resolvedValue = toValue(argument)) {
            string && (string += " ");
            string += resolvedValue;
          }
        }
      }
      return string;
    };
    var toValue = (mix2) => {
      if (typeof mix2 === "string") {
        return mix2;
      }
      let resolvedValue;
      let string = "";
      for (let k = 0; k < mix2.length; k++) {
        if (mix2[k]) {
          if (resolvedValue = toValue(mix2[k])) {
            string && (string += " ");
            string += resolvedValue;
          }
        }
      }
      return string;
    };
    var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
      let configUtils;
      let cacheGet;
      let cacheSet;
      let functionToCall;
      const initTailwindMerge = (classList) => {
        const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
        configUtils = createConfigUtils(config);
        cacheGet = configUtils.cache.get;
        cacheSet = configUtils.cache.set;
        functionToCall = tailwindMerge;
        return tailwindMerge(classList);
      };
      const tailwindMerge = (classList) => {
        const cachedResult = cacheGet(classList);
        if (cachedResult) {
          return cachedResult;
        }
        const result = mergeClassList(classList, configUtils);
        cacheSet(classList, result);
        return result;
      };
      functionToCall = initTailwindMerge;
      return (...args) => functionToCall(twJoin(...args));
    };
    var fallbackThemeArr = [];
    var fromTheme = (key) => {
      const themeGetter = (theme) => theme[key] || fallbackThemeArr;
      themeGetter.isThemeGetter = true;
      themeGetter.themeKey = key;
      return themeGetter;
    };
    var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
    var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
    var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
    var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
    var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
    var fontRelativeLengthRegex = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/;
    var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
    var maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
    var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
    var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
    var isFraction = (value) => fractionRegex.test(value);
    var isNumber2 = (value) => !!value && !Number.isNaN(Number(value));
    var isInteger = (value) => !!value && Number.isInteger(Number(value));
    var isPercent = (value) => value.endsWith("%") && isNumber2(value.slice(0, -1));
    var isTshirtSize = (value) => tshirtUnitRegex.test(value);
    var isAny = () => true;
    var isLengthOnly = (value) => (
      // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
      // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
      // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
      (lengthUnitRegex.test(value) || fontRelativeLengthRegex.test(value)) && !colorFunctionRegex.test(value)
    );
    var isMaskPosition = (value) => (
      // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
      maskPositionRegex.test(value) && !colorFunctionRegex.test(value)
    );
    var isNever = () => false;
    var isShadow = (value) => shadowRegex.test(value);
    var isImage = (value) => imageRegex.test(value);
    var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
    var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
    var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
    var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
    var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
    var isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
    var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber2);
    var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
    var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
    var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
    var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
    var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
    var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
    var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
    var isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
    var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
    var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
    var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
    var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
    var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
    var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
    var getIsArbitraryValue = (value, testLabel, testValue) => {
      const result = arbitraryValueRegex.exec(value);
      if (result) {
        if (result[1]) {
          return testLabel(result[1]);
        }
        return testValue(result[2]);
      }
      return false;
    };
    var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
      const result = arbitraryVariableRegex.exec(value);
      if (result) {
        if (result[1]) {
          return testLabel(result[1]);
        }
        return shouldMatchNoLabel;
      }
      return false;
    };
    var isLabelPosition = (label2) => label2 === "position" || label2 === "percentage";
    var isLabelImage = (label2) => label2 === "image" || label2 === "url";
    var isLabelSize = (label2) => label2 === "length" || label2 === "size" || label2 === "bg-size";
    var isLabelLength = (label2) => label2 === "length";
    var isLabelMaskPosition = (label2) => label2 !== "color";
    var isLabelNumber = (label2) => label2 === "number";
    var isLabelFamilyName = (label2) => label2 === "family-name";
    var isLabelWeight = (label2) => label2 === "number" || label2 === "weight";
    var isLabelShadow = (label2) => label2 === "shadow";
    var getDefaultConfig = () => {
      const themeColor = fromTheme("color");
      const themeFont = fromTheme("font");
      const themeText = fromTheme("text");
      const themeFontWeight = fromTheme("font-weight");
      const themeTracking = fromTheme("tracking");
      const themeLeading = fromTheme("leading");
      const themeBreakpoint = fromTheme("breakpoint");
      const themeContainer = fromTheme("container");
      const themeSpacing = fromTheme("spacing");
      const themeRadius = fromTheme("radius");
      const themeShadow = fromTheme("shadow");
      const themeInsetShadow = fromTheme("inset-shadow");
      const themeTextShadow = fromTheme("text-shadow");
      const themeDropShadow = fromTheme("drop-shadow");
      const themeBlur = fromTheme("blur");
      const themePerspective = fromTheme("perspective");
      const themeAspect = fromTheme("aspect");
      const themeEase = fromTheme("ease");
      const themeAnimate = fromTheme("animate");
      const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
      const scalePosition = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
        "left-top",
        "top-right",
        // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
        "right-top",
        "bottom-right",
        // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
        "right-bottom",
        "bottom-left",
        // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
        "left-bottom"
      ];
      const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
      const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
      const scaleOverscroll = () => ["auto", "contain", "none"];
      const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
      const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
      const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
      const scaleGridColRowStartAndEnd = () => ["auto", {
        span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
      }, isInteger, isArbitraryVariable, isArbitraryValue];
      const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
      const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isNumber2, isArbitraryVariable, isArbitraryValue];
      const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
      const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
      const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
      const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
      const scaleSizingInline = () => [themeContainer, isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
      const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
      const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
      const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
        position: [isArbitraryVariable, isArbitraryValue]
      }];
      const scaleBgRepeat = () => ["no-repeat", {
        repeat: ["", "x", "y", "space", "round"]
      }];
      const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
        size: [isArbitraryVariable, isArbitraryValue]
      }];
      const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
      const scaleRadius = () => [
        // Deprecated since Tailwind CSS v4.0.0
        "",
        "none",
        "full",
        themeRadius,
        isArbitraryVariable,
        isArbitraryValue
      ];
      const scaleBorderWidth = () => ["", isNumber2, isArbitraryVariableLength, isArbitraryLength];
      const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
      const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
      const scaleMaskImagePosition = () => [isNumber2, isPercent, isArbitraryVariableMaskPosition, isArbitraryMaskPosition];
      const scaleBlur = () => [
        // Deprecated since Tailwind CSS v4.0.0
        "",
        "none",
        themeBlur,
        isArbitraryVariable,
        isArbitraryValue
      ];
      const scaleRotate = () => ["none", isNumber2, isArbitraryVariable, isArbitraryValue];
      const scaleScale = () => ["none", isNumber2, isArbitraryVariable, isArbitraryValue];
      const scaleSkew = () => [isNumber2, isArbitraryVariable, isArbitraryValue];
      const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
      return {
        cacheSize: 500,
        theme: {
          animate: ["spin", "ping", "pulse", "bounce"],
          aspect: ["video"],
          blur: [isTshirtSize],
          breakpoint: [isTshirtSize],
          color: [isAny],
          container: [isTshirtSize],
          "drop-shadow": [isTshirtSize],
          ease: ["in", "out", "in-out"],
          font: [isAnyNonArbitrary],
          "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
          "inset-shadow": [isTshirtSize],
          leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
          perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
          radius: [isTshirtSize],
          shadow: [isTshirtSize],
          spacing: ["px", isNumber2],
          text: [isTshirtSize],
          "text-shadow": [isTshirtSize],
          tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
        },
        classGroups: {
          // --------------
          // --- Layout ---
          // --------------
          /**
           * Aspect Ratio
           * @see https://tailwindcss.com/docs/aspect-ratio
           */
          aspect: [{
            aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
          }],
          /**
           * Container
           * @see https://tailwindcss.com/docs/container
           * @deprecated since Tailwind CSS v4.0.0
           */
          container: ["container"],
          /**
           * Container Type
           * @see https://tailwindcss.com/docs/responsive-design#container-queries
           */
          "container-type": [{
            "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Container Name
           * @see https://tailwindcss.com/docs/responsive-design#named-containers
           */
          "container-named": [isNamedContainerQuery],
          /**
           * Columns
           * @see https://tailwindcss.com/docs/columns
           */
          columns: [{
            columns: [isNumber2, "auto", isArbitraryValue, isArbitraryVariable, themeContainer]
          }],
          /**
           * Break After
           * @see https://tailwindcss.com/docs/break-after
           */
          "break-after": [{
            "break-after": scaleBreak()
          }],
          /**
           * Break Before
           * @see https://tailwindcss.com/docs/break-before
           */
          "break-before": [{
            "break-before": scaleBreak()
          }],
          /**
           * Break Inside
           * @see https://tailwindcss.com/docs/break-inside
           */
          "break-inside": [{
            "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
          }],
          /**
           * Box Decoration Break
           * @see https://tailwindcss.com/docs/box-decoration-break
           */
          "box-decoration": [{
            "box-decoration": ["slice", "clone"]
          }],
          /**
           * Box Sizing
           * @see https://tailwindcss.com/docs/box-sizing
           */
          box: [{
            box: ["border", "content"]
          }],
          /**
           * Display
           * @see https://tailwindcss.com/docs/display
           */
          display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
          /**
           * Screen Reader Only
           * @see https://tailwindcss.com/docs/display#screen-reader-only
           */
          sr: ["sr-only"],
          /**
           * Not Screen Reader Only
           * @see https://tailwindcss.com/docs/display#screen-reader-only
           */
          "not-sr": ["not-sr-only"],
          /**
           * Floats
           * @see https://tailwindcss.com/docs/float
           */
          float: [{
            float: ["right", "left", "none", "start", "end"]
          }],
          /**
           * Clear
           * @see https://tailwindcss.com/docs/clear
           */
          clear: [{
            clear: ["left", "right", "both", "none", "start", "end"]
          }],
          /**
           * Isolation
           * @see https://tailwindcss.com/docs/isolation
           */
          isolation: ["isolate", "isolation-auto"],
          /**
           * Contain
           * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
           */
          contain: [{
            contain: ["none", "content", "strict", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Contain Size
           * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
           */
          "contain-size": [{
            contain: ["size", "inline-size"]
          }],
          /**
           * Contain Layout
           * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
           */
          "contain-layout": ["contain-layout"],
          /**
           * Contain Paint
           * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
           */
          "contain-paint": ["contain-paint"],
          /**
           * Contain Style
           * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
           */
          "contain-style": ["contain-style"],
          /**
           * Object Fit
           * @see https://tailwindcss.com/docs/object-fit
           */
          "object-fit": [{
            object: ["contain", "cover", "fill", "none", "scale-down"]
          }],
          /**
           * Object Position
           * @see https://tailwindcss.com/docs/object-position
           */
          "object-position": [{
            object: scalePositionWithArbitrary()
          }],
          /**
           * Overflow
           * @see https://tailwindcss.com/docs/overflow
           */
          overflow: [{
            overflow: scaleOverflow()
          }],
          /**
           * Overflow X
           * @see https://tailwindcss.com/docs/overflow
           */
          "overflow-x": [{
            "overflow-x": scaleOverflow()
          }],
          /**
           * Overflow Y
           * @see https://tailwindcss.com/docs/overflow
           */
          "overflow-y": [{
            "overflow-y": scaleOverflow()
          }],
          /**
           * Overscroll Behavior
           * @see https://tailwindcss.com/docs/overscroll-behavior
           */
          overscroll: [{
            overscroll: scaleOverscroll()
          }],
          /**
           * Overscroll Behavior X
           * @see https://tailwindcss.com/docs/overscroll-behavior
           */
          "overscroll-x": [{
            "overscroll-x": scaleOverscroll()
          }],
          /**
           * Overscroll Behavior Y
           * @see https://tailwindcss.com/docs/overscroll-behavior
           */
          "overscroll-y": [{
            "overscroll-y": scaleOverscroll()
          }],
          /**
           * Position
           * @see https://tailwindcss.com/docs/position
           */
          position: ["static", "fixed", "absolute", "relative", "sticky"],
          /**
           * Inset
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          inset: [{
            inset: scaleInset()
          }],
          /**
           * Inset Inline
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          "inset-x": [{
            "inset-x": scaleInset()
          }],
          /**
           * Inset Block
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          "inset-y": [{
            "inset-y": scaleInset()
          }],
          /**
           * Inset Inline Start
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           * @todo class group will be renamed to `inset-s` in next major release
           */
          start: [{
            "inset-s": scaleInset(),
            /**
             * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
             * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
             */
            start: scaleInset()
          }],
          /**
           * Inset Inline End
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           * @todo class group will be renamed to `inset-e` in next major release
           */
          end: [{
            "inset-e": scaleInset(),
            /**
             * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
             * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
             */
            end: scaleInset()
          }],
          /**
           * Inset Block Start
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          "inset-bs": [{
            "inset-bs": scaleInset()
          }],
          /**
           * Inset Block End
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          "inset-be": [{
            "inset-be": scaleInset()
          }],
          /**
           * Top
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          top: [{
            top: scaleInset()
          }],
          /**
           * Right
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          right: [{
            right: scaleInset()
          }],
          /**
           * Bottom
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          bottom: [{
            bottom: scaleInset()
          }],
          /**
           * Left
           * @see https://tailwindcss.com/docs/top-right-bottom-left
           */
          left: [{
            left: scaleInset()
          }],
          /**
           * Visibility
           * @see https://tailwindcss.com/docs/visibility
           */
          visibility: ["visible", "invisible", "collapse"],
          /**
           * Z-Index
           * @see https://tailwindcss.com/docs/z-index
           */
          z: [{
            z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
          }],
          // ------------------------
          // --- Flexbox and Grid ---
          // ------------------------
          /**
           * Flex Basis
           * @see https://tailwindcss.com/docs/flex-basis
           */
          basis: [{
            basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
          }],
          /**
           * Flex Direction
           * @see https://tailwindcss.com/docs/flex-direction
           */
          "flex-direction": [{
            flex: ["row", "row-reverse", "col", "col-reverse"]
          }],
          /**
           * Flex Wrap
           * @see https://tailwindcss.com/docs/flex-wrap
           */
          "flex-wrap": [{
            flex: ["nowrap", "wrap", "wrap-reverse"]
          }],
          /**
           * Flex
           * @see https://tailwindcss.com/docs/flex
           */
          flex: [{
            flex: [isNumber2, isFraction, "auto", "initial", "none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Flex Grow
           * @see https://tailwindcss.com/docs/flex-grow
           */
          grow: [{
            grow: ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Flex Shrink
           * @see https://tailwindcss.com/docs/flex-shrink
           */
          shrink: [{
            shrink: ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Order
           * @see https://tailwindcss.com/docs/order
           */
          order: [{
            order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Grid Template Columns
           * @see https://tailwindcss.com/docs/grid-template-columns
           */
          "grid-cols": [{
            "grid-cols": scaleGridTemplateColsRows()
          }],
          /**
           * Grid Column Start / End
           * @see https://tailwindcss.com/docs/grid-column
           */
          "col-start-end": [{
            col: scaleGridColRowStartAndEnd()
          }],
          /**
           * Grid Column Start
           * @see https://tailwindcss.com/docs/grid-column
           */
          "col-start": [{
            "col-start": scaleGridColRowStartOrEnd()
          }],
          /**
           * Grid Column End
           * @see https://tailwindcss.com/docs/grid-column
           */
          "col-end": [{
            "col-end": scaleGridColRowStartOrEnd()
          }],
          /**
           * Grid Template Rows
           * @see https://tailwindcss.com/docs/grid-template-rows
           */
          "grid-rows": [{
            "grid-rows": scaleGridTemplateColsRows()
          }],
          /**
           * Grid Row Start / End
           * @see https://tailwindcss.com/docs/grid-row
           */
          "row-start-end": [{
            row: scaleGridColRowStartAndEnd()
          }],
          /**
           * Grid Row Start
           * @see https://tailwindcss.com/docs/grid-row
           */
          "row-start": [{
            "row-start": scaleGridColRowStartOrEnd()
          }],
          /**
           * Grid Row End
           * @see https://tailwindcss.com/docs/grid-row
           */
          "row-end": [{
            "row-end": scaleGridColRowStartOrEnd()
          }],
          /**
           * Grid Auto Flow
           * @see https://tailwindcss.com/docs/grid-auto-flow
           */
          "grid-flow": [{
            "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
          }],
          /**
           * Grid Auto Columns
           * @see https://tailwindcss.com/docs/grid-auto-columns
           */
          "auto-cols": [{
            "auto-cols": scaleGridAutoColsRows()
          }],
          /**
           * Grid Auto Rows
           * @see https://tailwindcss.com/docs/grid-auto-rows
           */
          "auto-rows": [{
            "auto-rows": scaleGridAutoColsRows()
          }],
          /**
           * Gap
           * @see https://tailwindcss.com/docs/gap
           */
          gap: [{
            gap: scaleUnambiguousSpacing()
          }],
          /**
           * Gap X
           * @see https://tailwindcss.com/docs/gap
           */
          "gap-x": [{
            "gap-x": scaleUnambiguousSpacing()
          }],
          /**
           * Gap Y
           * @see https://tailwindcss.com/docs/gap
           */
          "gap-y": [{
            "gap-y": scaleUnambiguousSpacing()
          }],
          /**
           * Justify Content
           * @see https://tailwindcss.com/docs/justify-content
           */
          "justify-content": [{
            justify: [...scaleAlignPrimaryAxis(), "normal"]
          }],
          /**
           * Justify Items
           * @see https://tailwindcss.com/docs/justify-items
           */
          "justify-items": [{
            "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
          }],
          /**
           * Justify Self
           * @see https://tailwindcss.com/docs/justify-self
           */
          "justify-self": [{
            "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
          }],
          /**
           * Align Content
           * @see https://tailwindcss.com/docs/align-content
           */
          "align-content": [{
            content: ["normal", ...scaleAlignPrimaryAxis()]
          }],
          /**
           * Align Items
           * @see https://tailwindcss.com/docs/align-items
           */
          "align-items": [{
            items: [...scaleAlignSecondaryAxis(), {
              baseline: ["", "last"]
            }]
          }],
          /**
           * Align Self
           * @see https://tailwindcss.com/docs/align-self
           */
          "align-self": [{
            self: ["auto", ...scaleAlignSecondaryAxis(), {
              baseline: ["", "last"]
            }]
          }],
          /**
           * Place Content
           * @see https://tailwindcss.com/docs/place-content
           */
          "place-content": [{
            "place-content": scaleAlignPrimaryAxis()
          }],
          /**
           * Place Items
           * @see https://tailwindcss.com/docs/place-items
           */
          "place-items": [{
            "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
          }],
          /**
           * Place Self
           * @see https://tailwindcss.com/docs/place-self
           */
          "place-self": [{
            "place-self": ["auto", ...scaleAlignSecondaryAxis()]
          }],
          // Spacing
          /**
           * Padding
           * @see https://tailwindcss.com/docs/padding
           */
          p: [{
            p: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Inline
           * @see https://tailwindcss.com/docs/padding
           */
          px: [{
            px: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Block
           * @see https://tailwindcss.com/docs/padding
           */
          py: [{
            py: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Inline Start
           * @see https://tailwindcss.com/docs/padding
           */
          ps: [{
            ps: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Inline End
           * @see https://tailwindcss.com/docs/padding
           */
          pe: [{
            pe: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Block Start
           * @see https://tailwindcss.com/docs/padding
           */
          pbs: [{
            pbs: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Block End
           * @see https://tailwindcss.com/docs/padding
           */
          pbe: [{
            pbe: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Top
           * @see https://tailwindcss.com/docs/padding
           */
          pt: [{
            pt: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Right
           * @see https://tailwindcss.com/docs/padding
           */
          pr: [{
            pr: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Bottom
           * @see https://tailwindcss.com/docs/padding
           */
          pb: [{
            pb: scaleUnambiguousSpacing()
          }],
          /**
           * Padding Left
           * @see https://tailwindcss.com/docs/padding
           */
          pl: [{
            pl: scaleUnambiguousSpacing()
          }],
          /**
           * Margin
           * @see https://tailwindcss.com/docs/margin
           */
          m: [{
            m: scaleMargin()
          }],
          /**
           * Margin Inline
           * @see https://tailwindcss.com/docs/margin
           */
          mx: [{
            mx: scaleMargin()
          }],
          /**
           * Margin Block
           * @see https://tailwindcss.com/docs/margin
           */
          my: [{
            my: scaleMargin()
          }],
          /**
           * Margin Inline Start
           * @see https://tailwindcss.com/docs/margin
           */
          ms: [{
            ms: scaleMargin()
          }],
          /**
           * Margin Inline End
           * @see https://tailwindcss.com/docs/margin
           */
          me: [{
            me: scaleMargin()
          }],
          /**
           * Margin Block Start
           * @see https://tailwindcss.com/docs/margin
           */
          mbs: [{
            mbs: scaleMargin()
          }],
          /**
           * Margin Block End
           * @see https://tailwindcss.com/docs/margin
           */
          mbe: [{
            mbe: scaleMargin()
          }],
          /**
           * Margin Top
           * @see https://tailwindcss.com/docs/margin
           */
          mt: [{
            mt: scaleMargin()
          }],
          /**
           * Margin Right
           * @see https://tailwindcss.com/docs/margin
           */
          mr: [{
            mr: scaleMargin()
          }],
          /**
           * Margin Bottom
           * @see https://tailwindcss.com/docs/margin
           */
          mb: [{
            mb: scaleMargin()
          }],
          /**
           * Margin Left
           * @see https://tailwindcss.com/docs/margin
           */
          ml: [{
            ml: scaleMargin()
          }],
          /**
           * Space Between X
           * @see https://tailwindcss.com/docs/margin#adding-space-between-children
           */
          "space-x": [{
            "space-x": scaleUnambiguousSpacing()
          }],
          /**
           * Space Between X Reverse
           * @see https://tailwindcss.com/docs/margin#adding-space-between-children
           */
          "space-x-reverse": ["space-x-reverse"],
          /**
           * Space Between Y
           * @see https://tailwindcss.com/docs/margin#adding-space-between-children
           */
          "space-y": [{
            "space-y": scaleUnambiguousSpacing()
          }],
          /**
           * Space Between Y Reverse
           * @see https://tailwindcss.com/docs/margin#adding-space-between-children
           */
          "space-y-reverse": ["space-y-reverse"],
          // --------------
          // --- Sizing ---
          // --------------
          /**
           * Size
           * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
           */
          size: [{
            size: scaleSizing()
          }],
          /**
           * Inline Size
           * @see https://tailwindcss.com/docs/inline-size
           */
          "inline-size": [{
            inline: ["auto", ...scaleSizingInline()]
          }],
          /**
           * Min-Inline Size
           * @see https://tailwindcss.com/docs/min-inline-size
           */
          "min-inline-size": [{
            "min-inline": ["auto", ...scaleSizingInline()]
          }],
          /**
           * Max-Inline Size
           * @see https://tailwindcss.com/docs/max-inline-size
           */
          "max-inline-size": [{
            "max-inline": ["none", ...scaleSizingInline()]
          }],
          /**
           * Block Size
           * @see https://tailwindcss.com/docs/block-size
           */
          "block-size": [{
            block: ["auto", ...scaleSizingBlock()]
          }],
          /**
           * Min-Block Size
           * @see https://tailwindcss.com/docs/min-block-size
           */
          "min-block-size": [{
            "min-block": ["auto", ...scaleSizingBlock()]
          }],
          /**
           * Max-Block Size
           * @see https://tailwindcss.com/docs/max-block-size
           */
          "max-block-size": [{
            "max-block": ["none", ...scaleSizingBlock()]
          }],
          /**
           * Width
           * @see https://tailwindcss.com/docs/width
           */
          w: [{
            w: [themeContainer, "screen", ...scaleSizing()]
          }],
          /**
           * Min-Width
           * @see https://tailwindcss.com/docs/min-width
           */
          "min-w": [{
            "min-w": [
              themeContainer,
              "screen",
              /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
              "none",
              ...scaleSizing()
            ]
          }],
          /**
           * Max-Width
           * @see https://tailwindcss.com/docs/max-width
           */
          "max-w": [{
            "max-w": [
              themeContainer,
              "screen",
              "none",
              /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
              "prose",
              /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
              {
                screen: [themeBreakpoint]
              },
              ...scaleSizing()
            ]
          }],
          /**
           * Height
           * @see https://tailwindcss.com/docs/height
           */
          h: [{
            h: ["screen", "lh", ...scaleSizing()]
          }],
          /**
           * Min-Height
           * @see https://tailwindcss.com/docs/min-height
           */
          "min-h": [{
            "min-h": ["screen", "lh", "none", ...scaleSizing()]
          }],
          /**
           * Max-Height
           * @see https://tailwindcss.com/docs/max-height
           */
          "max-h": [{
            "max-h": ["screen", "lh", "none", ...scaleSizing()]
          }],
          // ------------------
          // --- Typography ---
          // ------------------
          /**
           * Font Size
           * @see https://tailwindcss.com/docs/font-size
           */
          "font-size": [{
            text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
          }],
          /**
           * Font Smoothing
           * @see https://tailwindcss.com/docs/font-smoothing
           */
          "font-smoothing": ["antialiased", "subpixel-antialiased"],
          /**
           * Font Style
           * @see https://tailwindcss.com/docs/font-style
           */
          "font-style": ["italic", "not-italic"],
          /**
           * Font Weight
           * @see https://tailwindcss.com/docs/font-weight
           */
          "font-weight": [{
            font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
          }],
          /**
           * Font Stretch
           * @see https://tailwindcss.com/docs/font-stretch
           */
          "font-stretch": [{
            "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Font Family
           * @see https://tailwindcss.com/docs/font-family
           */
          "font-family": [{
            font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
          }],
          /**
           * Font Feature Settings
           * @see https://tailwindcss.com/docs/font-feature-settings
           */
          "font-features": [{
            "font-features": [isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-normal": ["normal-nums"],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-ordinal": ["ordinal"],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-slashed-zero": ["slashed-zero"],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-figure": ["lining-nums", "oldstyle-nums"],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-spacing": ["proportional-nums", "tabular-nums"],
          /**
           * Font Variant Numeric
           * @see https://tailwindcss.com/docs/font-variant-numeric
           */
          "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
          /**
           * Letter Spacing
           * @see https://tailwindcss.com/docs/letter-spacing
           */
          tracking: [{
            tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Line Clamp
           * @see https://tailwindcss.com/docs/line-clamp
           */
          "line-clamp": [{
            "line-clamp": [isNumber2, "none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Line Height
           * @see https://tailwindcss.com/docs/line-height
           */
          leading: [{
            leading: [
              "none",
              /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
              themeLeading,
              ...scaleUnambiguousSpacing()
            ]
          }],
          /**
           * List Style Image
           * @see https://tailwindcss.com/docs/list-style-image
           */
          "list-image": [{
            "list-image": ["none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * List Style Position
           * @see https://tailwindcss.com/docs/list-style-position
           */
          "list-style-position": [{
            list: ["inside", "outside"]
          }],
          /**
           * List Style Type
           * @see https://tailwindcss.com/docs/list-style-type
           */
          "list-style-type": [{
            list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Text Alignment
           * @see https://tailwindcss.com/docs/text-align
           */
          "text-alignment": [{
            text: ["left", "center", "right", "justify", "start", "end"]
          }],
          /**
           * Placeholder Color
           * @deprecated since Tailwind CSS v3.0.0
           * @see https://v3.tailwindcss.com/docs/placeholder-color
           */
          "placeholder-color": [{
            placeholder: scaleColor()
          }],
          /**
           * Text Color
           * @see https://tailwindcss.com/docs/text-color
           */
          "text-color": [{
            text: scaleColor()
          }],
          /**
           * Text Decoration
           * @see https://tailwindcss.com/docs/text-decoration
           */
          "text-decoration": ["underline", "overline", "line-through", "no-underline"],
          /**
           * Text Decoration Style
           * @see https://tailwindcss.com/docs/text-decoration-style
           */
          "text-decoration-style": [{
            decoration: [...scaleLineStyle(), "wavy"]
          }],
          /**
           * Text Decoration Thickness
           * @see https://tailwindcss.com/docs/text-decoration-thickness
           */
          "text-decoration-thickness": [{
            decoration: [isNumber2, "from-font", "auto", isArbitraryVariableLength, isArbitraryVariablePosition, isArbitraryLength]
          }],
          /**
           * Text Decoration Color
           * @see https://tailwindcss.com/docs/text-decoration-color
           */
          "text-decoration-color": [{
            decoration: scaleColor()
          }],
          /**
           * Text Underline Offset
           * @see https://tailwindcss.com/docs/text-underline-offset
           */
          "underline-offset": [{
            "underline-offset": [isNumber2, "auto", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Text Transform
           * @see https://tailwindcss.com/docs/text-transform
           */
          "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
          /**
           * Text Overflow
           * @see https://tailwindcss.com/docs/text-overflow
           */
          "text-overflow": ["text-ellipsis", "text-clip"],
          /**
           * Truncate
           * @see https://tailwindcss.com/docs/text-overflow
           */
          truncate: ["truncate"],
          /**
           * Text Wrap
           * @see https://tailwindcss.com/docs/text-wrap
           */
          "text-wrap": [{
            text: ["wrap", "nowrap", "balance", "pretty"]
          }],
          /**
           * Text Indent
           * @see https://tailwindcss.com/docs/text-indent
           */
          indent: [{
            indent: scaleUnambiguousSpacing()
          }],
          /**
           * Tab Size
           * @see https://tailwindcss.com/docs/tab-size
           */
          "tab-size": [{
            tab: [isInteger, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Vertical Alignment
           * @see https://tailwindcss.com/docs/vertical-align
           */
          "vertical-align": [{
            align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Whitespace
           * @see https://tailwindcss.com/docs/whitespace
           */
          whitespace: [{
            whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
          }],
          /**
           * Word Break
           * @see https://tailwindcss.com/docs/word-break
           */
          break: [{
            break: ["normal", "words", "all", "keep"]
          }],
          /**
           * Overflow Wrap
           * @see https://tailwindcss.com/docs/overflow-wrap
           */
          wrap: [{
            wrap: ["break-word", "anywhere", "normal"]
          }],
          /**
           * Hyphens
           * @see https://tailwindcss.com/docs/hyphens
           */
          hyphens: [{
            hyphens: ["none", "manual", "auto"]
          }],
          /**
           * Content
           * @see https://tailwindcss.com/docs/content
           */
          content: [{
            content: ["none", isArbitraryVariable, isArbitraryValue]
          }],
          // -------------------
          // --- Backgrounds ---
          // -------------------
          /**
           * Background Attachment
           * @see https://tailwindcss.com/docs/background-attachment
           */
          "bg-attachment": [{
            bg: ["fixed", "local", "scroll"]
          }],
          /**
           * Background Clip
           * @see https://tailwindcss.com/docs/background-clip
           */
          "bg-clip": [{
            "bg-clip": ["border", "padding", "content", "text"]
          }],
          /**
           * Background Origin
           * @see https://tailwindcss.com/docs/background-origin
           */
          "bg-origin": [{
            "bg-origin": ["border", "padding", "content"]
          }],
          /**
           * Background Position
           * @see https://tailwindcss.com/docs/background-position
           */
          "bg-position": [{
            bg: scaleBgPosition()
          }],
          /**
           * Background Repeat
           * @see https://tailwindcss.com/docs/background-repeat
           */
          "bg-repeat": [{
            bg: scaleBgRepeat()
          }],
          /**
           * Background Size
           * @see https://tailwindcss.com/docs/background-size
           */
          "bg-size": [{
            bg: scaleBgSize()
          }],
          /**
           * Background Image
           * @see https://tailwindcss.com/docs/background-image
           */
          "bg-image": [{
            bg: ["none", {
              linear: [{
                to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
              }, isInteger, isArbitraryVariable, isArbitraryValue],
              radial: ["", isArbitraryVariable, isArbitraryValue],
              conic: ["", isInteger, isArbitraryVariable, isArbitraryValue]
            }, isArbitraryVariableImage, isArbitraryImage]
          }],
          /**
           * Background Color
           * @see https://tailwindcss.com/docs/background-color
           */
          "bg-color": [{
            bg: scaleColor()
          }],
          /**
           * Gradient Color Stops From Position
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-from-pos": [{
            from: scaleGradientStopPosition()
          }],
          /**
           * Gradient Color Stops Via Position
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-via-pos": [{
            via: scaleGradientStopPosition()
          }],
          /**
           * Gradient Color Stops To Position
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-to-pos": [{
            to: scaleGradientStopPosition()
          }],
          /**
           * Gradient Color Stops From
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-from": [{
            from: scaleColor()
          }],
          /**
           * Gradient Color Stops Via
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-via": [{
            via: scaleColor()
          }],
          /**
           * Gradient Color Stops To
           * @see https://tailwindcss.com/docs/gradient-color-stops
           */
          "gradient-to": [{
            to: scaleColor()
          }],
          // ---------------
          // --- Borders ---
          // ---------------
          /**
           * Border Radius
           * @see https://tailwindcss.com/docs/border-radius
           */
          rounded: [{
            rounded: scaleRadius()
          }],
          /**
           * Border Radius Start
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-s": [{
            "rounded-s": scaleRadius()
          }],
          /**
           * Border Radius End
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-e": [{
            "rounded-e": scaleRadius()
          }],
          /**
           * Border Radius Top
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-t": [{
            "rounded-t": scaleRadius()
          }],
          /**
           * Border Radius Right
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-r": [{
            "rounded-r": scaleRadius()
          }],
          /**
           * Border Radius Bottom
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-b": [{
            "rounded-b": scaleRadius()
          }],
          /**
           * Border Radius Left
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-l": [{
            "rounded-l": scaleRadius()
          }],
          /**
           * Border Radius Start Start
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-ss": [{
            "rounded-ss": scaleRadius()
          }],
          /**
           * Border Radius Start End
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-se": [{
            "rounded-se": scaleRadius()
          }],
          /**
           * Border Radius End End
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-ee": [{
            "rounded-ee": scaleRadius()
          }],
          /**
           * Border Radius End Start
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-es": [{
            "rounded-es": scaleRadius()
          }],
          /**
           * Border Radius Top Left
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-tl": [{
            "rounded-tl": scaleRadius()
          }],
          /**
           * Border Radius Top Right
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-tr": [{
            "rounded-tr": scaleRadius()
          }],
          /**
           * Border Radius Bottom Right
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-br": [{
            "rounded-br": scaleRadius()
          }],
          /**
           * Border Radius Bottom Left
           * @see https://tailwindcss.com/docs/border-radius
           */
          "rounded-bl": [{
            "rounded-bl": scaleRadius()
          }],
          /**
           * Border Width
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w": [{
            border: scaleBorderWidth()
          }],
          /**
           * Border Width Inline
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-x": [{
            "border-x": scaleBorderWidth()
          }],
          /**
           * Border Width Block
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-y": [{
            "border-y": scaleBorderWidth()
          }],
          /**
           * Border Width Inline Start
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-s": [{
            "border-s": scaleBorderWidth()
          }],
          /**
           * Border Width Inline End
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-e": [{
            "border-e": scaleBorderWidth()
          }],
          /**
           * Border Width Block Start
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-bs": [{
            "border-bs": scaleBorderWidth()
          }],
          /**
           * Border Width Block End
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-be": [{
            "border-be": scaleBorderWidth()
          }],
          /**
           * Border Width Top
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-t": [{
            "border-t": scaleBorderWidth()
          }],
          /**
           * Border Width Right
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-r": [{
            "border-r": scaleBorderWidth()
          }],
          /**
           * Border Width Bottom
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-b": [{
            "border-b": scaleBorderWidth()
          }],
          /**
           * Border Width Left
           * @see https://tailwindcss.com/docs/border-width
           */
          "border-w-l": [{
            "border-l": scaleBorderWidth()
          }],
          /**
           * Divide Width X
           * @see https://tailwindcss.com/docs/border-width#between-children
           */
          "divide-x": [{
            "divide-x": scaleBorderWidth()
          }],
          /**
           * Divide Width X Reverse
           * @see https://tailwindcss.com/docs/border-width#between-children
           */
          "divide-x-reverse": ["divide-x-reverse"],
          /**
           * Divide Width Y
           * @see https://tailwindcss.com/docs/border-width#between-children
           */
          "divide-y": [{
            "divide-y": scaleBorderWidth()
          }],
          /**
           * Divide Width Y Reverse
           * @see https://tailwindcss.com/docs/border-width#between-children
           */
          "divide-y-reverse": ["divide-y-reverse"],
          /**
           * Border Style
           * @see https://tailwindcss.com/docs/border-style
           */
          "border-style": [{
            border: [...scaleLineStyle(), "hidden", "none"]
          }],
          /**
           * Divide Style
           * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
           */
          "divide-style": [{
            divide: [...scaleLineStyle(), "hidden", "none"]
          }],
          /**
           * Border Color
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color": [{
            border: scaleColor()
          }],
          /**
           * Border Color Inline
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-x": [{
            "border-x": scaleColor()
          }],
          /**
           * Border Color Block
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-y": [{
            "border-y": scaleColor()
          }],
          /**
           * Border Color Inline Start
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-s": [{
            "border-s": scaleColor()
          }],
          /**
           * Border Color Inline End
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-e": [{
            "border-e": scaleColor()
          }],
          /**
           * Border Color Block Start
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-bs": [{
            "border-bs": scaleColor()
          }],
          /**
           * Border Color Block End
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-be": [{
            "border-be": scaleColor()
          }],
          /**
           * Border Color Top
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-t": [{
            "border-t": scaleColor()
          }],
          /**
           * Border Color Right
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-r": [{
            "border-r": scaleColor()
          }],
          /**
           * Border Color Bottom
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-b": [{
            "border-b": scaleColor()
          }],
          /**
           * Border Color Left
           * @see https://tailwindcss.com/docs/border-color
           */
          "border-color-l": [{
            "border-l": scaleColor()
          }],
          /**
           * Divide Color
           * @see https://tailwindcss.com/docs/divide-color
           */
          "divide-color": [{
            divide: scaleColor()
          }],
          /**
           * Outline Style
           * @see https://tailwindcss.com/docs/outline-style
           */
          "outline-style": [{
            outline: [...scaleLineStyle(), "none", "hidden"]
          }],
          /**
           * Outline Offset
           * @see https://tailwindcss.com/docs/outline-offset
           */
          "outline-offset": [{
            "outline-offset": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Outline Width
           * @see https://tailwindcss.com/docs/outline-width
           */
          "outline-w": [{
            outline: ["", isNumber2, isArbitraryVariableLength, isArbitraryLength]
          }],
          /**
           * Outline Color
           * @see https://tailwindcss.com/docs/outline-color
           */
          "outline-color": [{
            outline: scaleColor()
          }],
          // ---------------
          // --- Effects ---
          // ---------------
          /**
           * Box Shadow
           * @see https://tailwindcss.com/docs/box-shadow
           */
          shadow: [{
            shadow: [
              // Deprecated since Tailwind CSS v4.0.0
              "",
              // Deprecated since Tailwind CSS v4.0.0
              "inner",
              "none",
              themeShadow,
              isArbitraryVariableShadow,
              isArbitraryShadow
            ]
          }],
          /**
           * Box Shadow Color
           * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
           */
          "shadow-color": [{
            shadow: scaleColor()
          }],
          /**
           * Inset Box Shadow
           * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
           */
          "inset-shadow": [{
            "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
          }],
          /**
           * Inset Box Shadow Color
           * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
           */
          "inset-shadow-color": [{
            "inset-shadow": scaleColor()
          }],
          /**
           * Ring Width
           * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
           */
          "ring-w": [{
            ring: scaleBorderWidth()
          }],
          /**
           * Ring Width Inset
           * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
           * @deprecated since Tailwind CSS v4.0.0
           * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
           */
          "ring-w-inset": ["ring-inset"],
          /**
           * Ring Color
           * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
           */
          "ring-color": [{
            ring: scaleColor()
          }],
          /**
           * Ring Offset Width
           * @see https://v3.tailwindcss.com/docs/ring-offset-width
           * @deprecated since Tailwind CSS v4.0.0
           * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
           */
          "ring-offset-w": [{
            "ring-offset": [isNumber2, isArbitraryLength]
          }],
          /**
           * Ring Offset Color
           * @see https://v3.tailwindcss.com/docs/ring-offset-color
           * @deprecated since Tailwind CSS v4.0.0
           * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
           */
          "ring-offset-color": [{
            "ring-offset": scaleColor()
          }],
          /**
           * Inset Ring Width
           * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
           */
          "inset-ring-w": [{
            "inset-ring": scaleBorderWidth()
          }],
          /**
           * Inset Ring Color
           * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
           */
          "inset-ring-color": [{
            "inset-ring": scaleColor()
          }],
          /**
           * Text Shadow
           * @see https://tailwindcss.com/docs/text-shadow
           */
          "text-shadow": [{
            "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
          }],
          /**
           * Text Shadow Color
           * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
           */
          "text-shadow-color": [{
            "text-shadow": scaleColor()
          }],
          /**
           * Opacity
           * @see https://tailwindcss.com/docs/opacity
           */
          opacity: [{
            opacity: [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Mix Blend Mode
           * @see https://tailwindcss.com/docs/mix-blend-mode
           */
          "mix-blend": [{
            "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
          }],
          /**
           * Background Blend Mode
           * @see https://tailwindcss.com/docs/background-blend-mode
           */
          "bg-blend": [{
            "bg-blend": scaleBlendMode()
          }],
          /**
           * Mask Clip
           * @see https://tailwindcss.com/docs/mask-clip
           */
          "mask-clip": [{
            "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
          }, "mask-no-clip"],
          /**
           * Mask Composite
           * @see https://tailwindcss.com/docs/mask-composite
           */
          "mask-composite": [{
            mask: ["add", "subtract", "intersect", "exclude"]
          }],
          /**
           * Mask Image
           * @see https://tailwindcss.com/docs/mask-image
           */
          "mask-image-linear-pos": [{
            "mask-linear": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          "mask-image-linear-from-pos": [{
            "mask-linear-from": scaleMaskImagePosition()
          }],
          "mask-image-linear-to-pos": [{
            "mask-linear-to": scaleMaskImagePosition()
          }],
          "mask-image-linear-from-color": [{
            "mask-linear-from": scaleColor()
          }],
          "mask-image-linear-to-color": [{
            "mask-linear-to": scaleColor()
          }],
          "mask-image-t-from-pos": [{
            "mask-t-from": scaleMaskImagePosition()
          }],
          "mask-image-t-to-pos": [{
            "mask-t-to": scaleMaskImagePosition()
          }],
          "mask-image-t-from-color": [{
            "mask-t-from": scaleColor()
          }],
          "mask-image-t-to-color": [{
            "mask-t-to": scaleColor()
          }],
          "mask-image-r-from-pos": [{
            "mask-r-from": scaleMaskImagePosition()
          }],
          "mask-image-r-to-pos": [{
            "mask-r-to": scaleMaskImagePosition()
          }],
          "mask-image-r-from-color": [{
            "mask-r-from": scaleColor()
          }],
          "mask-image-r-to-color": [{
            "mask-r-to": scaleColor()
          }],
          "mask-image-b-from-pos": [{
            "mask-b-from": scaleMaskImagePosition()
          }],
          "mask-image-b-to-pos": [{
            "mask-b-to": scaleMaskImagePosition()
          }],
          "mask-image-b-from-color": [{
            "mask-b-from": scaleColor()
          }],
          "mask-image-b-to-color": [{
            "mask-b-to": scaleColor()
          }],
          "mask-image-l-from-pos": [{
            "mask-l-from": scaleMaskImagePosition()
          }],
          "mask-image-l-to-pos": [{
            "mask-l-to": scaleMaskImagePosition()
          }],
          "mask-image-l-from-color": [{
            "mask-l-from": scaleColor()
          }],
          "mask-image-l-to-color": [{
            "mask-l-to": scaleColor()
          }],
          "mask-image-x-from-pos": [{
            "mask-x-from": scaleMaskImagePosition()
          }],
          "mask-image-x-to-pos": [{
            "mask-x-to": scaleMaskImagePosition()
          }],
          "mask-image-x-from-color": [{
            "mask-x-from": scaleColor()
          }],
          "mask-image-x-to-color": [{
            "mask-x-to": scaleColor()
          }],
          "mask-image-y-from-pos": [{
            "mask-y-from": scaleMaskImagePosition()
          }],
          "mask-image-y-to-pos": [{
            "mask-y-to": scaleMaskImagePosition()
          }],
          "mask-image-y-from-color": [{
            "mask-y-from": scaleColor()
          }],
          "mask-image-y-to-color": [{
            "mask-y-to": scaleColor()
          }],
          "mask-image-radial": [{
            "mask-radial": [isArbitraryVariable, isArbitraryValue]
          }],
          "mask-image-radial-from-pos": [{
            "mask-radial-from": scaleMaskImagePosition()
          }],
          "mask-image-radial-to-pos": [{
            "mask-radial-to": scaleMaskImagePosition()
          }],
          "mask-image-radial-from-color": [{
            "mask-radial-from": scaleColor()
          }],
          "mask-image-radial-to-color": [{
            "mask-radial-to": scaleColor()
          }],
          "mask-image-radial-shape": [{
            mask: ["circle", "ellipse"]
          }],
          "mask-image-radial-size": [{
            "mask-radial": [{
              closest: ["side", "corner"],
              farthest: ["side", "corner"]
            }]
          }],
          "mask-image-radial-pos": [{
            "mask-radial-at": scalePositionWithArbitrary()
          }],
          "mask-image-conic-pos": [{
            "mask-conic": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          "mask-image-conic-from-pos": [{
            "mask-conic-from": scaleMaskImagePosition()
          }],
          "mask-image-conic-to-pos": [{
            "mask-conic-to": scaleMaskImagePosition()
          }],
          "mask-image-conic-from-color": [{
            "mask-conic-from": scaleColor()
          }],
          "mask-image-conic-to-color": [{
            "mask-conic-to": scaleColor()
          }],
          /**
           * Mask Mode
           * @see https://tailwindcss.com/docs/mask-mode
           */
          "mask-mode": [{
            mask: ["alpha", "luminance", "match"]
          }],
          /**
           * Mask Origin
           * @see https://tailwindcss.com/docs/mask-origin
           */
          "mask-origin": [{
            "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
          }],
          /**
           * Mask Position
           * @see https://tailwindcss.com/docs/mask-position
           */
          "mask-position": [{
            mask: scaleBgPosition()
          }],
          /**
           * Mask Repeat
           * @see https://tailwindcss.com/docs/mask-repeat
           */
          "mask-repeat": [{
            mask: scaleBgRepeat()
          }],
          /**
           * Mask Size
           * @see https://tailwindcss.com/docs/mask-size
           */
          "mask-size": [{
            mask: scaleBgSize()
          }],
          /**
           * Mask Type
           * @see https://tailwindcss.com/docs/mask-type
           */
          "mask-type": [{
            "mask-type": ["alpha", "luminance"]
          }],
          /**
           * Mask Image
           * @see https://tailwindcss.com/docs/mask-image
           */
          "mask-image": [{
            mask: ["none", isArbitraryVariable, isArbitraryValue]
          }],
          // ---------------
          // --- Filters ---
          // ---------------
          /**
           * Filter
           * @see https://tailwindcss.com/docs/filter
           */
          filter: [{
            filter: [
              // Deprecated since Tailwind CSS v3.0.0
              "",
              "none",
              isArbitraryVariable,
              isArbitraryValue
            ]
          }],
          /**
           * Blur
           * @see https://tailwindcss.com/docs/blur
           */
          blur: [{
            blur: scaleBlur()
          }],
          /**
           * Brightness
           * @see https://tailwindcss.com/docs/brightness
           */
          brightness: [{
            brightness: [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Contrast
           * @see https://tailwindcss.com/docs/contrast
           */
          contrast: [{
            contrast: [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Drop Shadow
           * @see https://tailwindcss.com/docs/drop-shadow
           */
          "drop-shadow": [{
            "drop-shadow": [
              // Deprecated since Tailwind CSS v4.0.0
              "",
              "none",
              themeDropShadow,
              isArbitraryVariableShadow,
              isArbitraryShadow
            ]
          }],
          /**
           * Drop Shadow Color
           * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
           */
          "drop-shadow-color": [{
            "drop-shadow": scaleColor()
          }],
          /**
           * Grayscale
           * @see https://tailwindcss.com/docs/grayscale
           */
          grayscale: [{
            grayscale: ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Hue Rotate
           * @see https://tailwindcss.com/docs/hue-rotate
           */
          "hue-rotate": [{
            "hue-rotate": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Invert
           * @see https://tailwindcss.com/docs/invert
           */
          invert: [{
            invert: ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Saturate
           * @see https://tailwindcss.com/docs/saturate
           */
          saturate: [{
            saturate: [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Sepia
           * @see https://tailwindcss.com/docs/sepia
           */
          sepia: [{
            sepia: ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Filter
           * @see https://tailwindcss.com/docs/backdrop-filter
           */
          "backdrop-filter": [{
            "backdrop-filter": [
              // Deprecated since Tailwind CSS v3.0.0
              "",
              "none",
              isArbitraryVariable,
              isArbitraryValue
            ]
          }],
          /**
           * Backdrop Blur
           * @see https://tailwindcss.com/docs/backdrop-blur
           */
          "backdrop-blur": [{
            "backdrop-blur": scaleBlur()
          }],
          /**
           * Backdrop Brightness
           * @see https://tailwindcss.com/docs/backdrop-brightness
           */
          "backdrop-brightness": [{
            "backdrop-brightness": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Contrast
           * @see https://tailwindcss.com/docs/backdrop-contrast
           */
          "backdrop-contrast": [{
            "backdrop-contrast": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Grayscale
           * @see https://tailwindcss.com/docs/backdrop-grayscale
           */
          "backdrop-grayscale": [{
            "backdrop-grayscale": ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Hue Rotate
           * @see https://tailwindcss.com/docs/backdrop-hue-rotate
           */
          "backdrop-hue-rotate": [{
            "backdrop-hue-rotate": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Invert
           * @see https://tailwindcss.com/docs/backdrop-invert
           */
          "backdrop-invert": [{
            "backdrop-invert": ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Opacity
           * @see https://tailwindcss.com/docs/backdrop-opacity
           */
          "backdrop-opacity": [{
            "backdrop-opacity": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Saturate
           * @see https://tailwindcss.com/docs/backdrop-saturate
           */
          "backdrop-saturate": [{
            "backdrop-saturate": [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Backdrop Sepia
           * @see https://tailwindcss.com/docs/backdrop-sepia
           */
          "backdrop-sepia": [{
            "backdrop-sepia": ["", isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          // --------------
          // --- Tables ---
          // --------------
          /**
           * Border Collapse
           * @see https://tailwindcss.com/docs/border-collapse
           */
          "border-collapse": [{
            border: ["collapse", "separate"]
          }],
          /**
           * Border Spacing
           * @see https://tailwindcss.com/docs/border-spacing
           */
          "border-spacing": [{
            "border-spacing": scaleUnambiguousSpacing()
          }],
          /**
           * Border Spacing X
           * @see https://tailwindcss.com/docs/border-spacing
           */
          "border-spacing-x": [{
            "border-spacing-x": scaleUnambiguousSpacing()
          }],
          /**
           * Border Spacing Y
           * @see https://tailwindcss.com/docs/border-spacing
           */
          "border-spacing-y": [{
            "border-spacing-y": scaleUnambiguousSpacing()
          }],
          /**
           * Table Layout
           * @see https://tailwindcss.com/docs/table-layout
           */
          "table-layout": [{
            table: ["auto", "fixed"]
          }],
          /**
           * Caption Side
           * @see https://tailwindcss.com/docs/caption-side
           */
          caption: [{
            caption: ["top", "bottom"]
          }],
          // ---------------------------------
          // --- Transitions and Animation ---
          // ---------------------------------
          /**
           * Transition Property
           * @see https://tailwindcss.com/docs/transition-property
           */
          transition: [{
            transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Transition Behavior
           * @see https://tailwindcss.com/docs/transition-behavior
           */
          "transition-behavior": [{
            transition: ["normal", "discrete"]
          }],
          /**
           * Transition Duration
           * @see https://tailwindcss.com/docs/transition-duration
           */
          duration: [{
            duration: [isNumber2, "initial", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Transition Timing Function
           * @see https://tailwindcss.com/docs/transition-timing-function
           */
          ease: [{
            ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Transition Delay
           * @see https://tailwindcss.com/docs/transition-delay
           */
          delay: [{
            delay: [isNumber2, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Animation
           * @see https://tailwindcss.com/docs/animation
           */
          animate: [{
            animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
          }],
          // ------------------
          // --- Transforms ---
          // ------------------
          /**
           * Backface Visibility
           * @see https://tailwindcss.com/docs/backface-visibility
           */
          backface: [{
            backface: ["hidden", "visible"]
          }],
          /**
           * Perspective
           * @see https://tailwindcss.com/docs/perspective
           */
          perspective: [{
            perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Perspective Origin
           * @see https://tailwindcss.com/docs/perspective-origin
           */
          "perspective-origin": [{
            "perspective-origin": scalePositionWithArbitrary()
          }],
          /**
           * Rotate
           * @see https://tailwindcss.com/docs/rotate
           */
          rotate: [{
            rotate: scaleRotate()
          }],
          /**
           * Rotate X
           * @see https://tailwindcss.com/docs/rotate
           */
          "rotate-x": [{
            "rotate-x": scaleRotate()
          }],
          /**
           * Rotate Y
           * @see https://tailwindcss.com/docs/rotate
           */
          "rotate-y": [{
            "rotate-y": scaleRotate()
          }],
          /**
           * Rotate Z
           * @see https://tailwindcss.com/docs/rotate
           */
          "rotate-z": [{
            "rotate-z": scaleRotate()
          }],
          /**
           * Scale
           * @see https://tailwindcss.com/docs/scale
           */
          scale: [{
            scale: scaleScale()
          }],
          /**
           * Scale X
           * @see https://tailwindcss.com/docs/scale
           */
          "scale-x": [{
            "scale-x": scaleScale()
          }],
          /**
           * Scale Y
           * @see https://tailwindcss.com/docs/scale
           */
          "scale-y": [{
            "scale-y": scaleScale()
          }],
          /**
           * Scale Z
           * @see https://tailwindcss.com/docs/scale
           */
          "scale-z": [{
            "scale-z": scaleScale()
          }],
          /**
           * Scale 3D
           * @see https://tailwindcss.com/docs/scale
           */
          "scale-3d": ["scale-3d"],
          /**
           * Skew
           * @see https://tailwindcss.com/docs/skew
           */
          skew: [{
            skew: scaleSkew()
          }],
          /**
           * Skew X
           * @see https://tailwindcss.com/docs/skew
           */
          "skew-x": [{
            "skew-x": scaleSkew()
          }],
          /**
           * Skew Y
           * @see https://tailwindcss.com/docs/skew
           */
          "skew-y": [{
            "skew-y": scaleSkew()
          }],
          /**
           * Transform
           * @see https://tailwindcss.com/docs/transform
           */
          transform: [{
            transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
          }],
          /**
           * Transform Origin
           * @see https://tailwindcss.com/docs/transform-origin
           */
          "transform-origin": [{
            origin: scalePositionWithArbitrary()
          }],
          /**
           * Transform Style
           * @see https://tailwindcss.com/docs/transform-style
           */
          "transform-style": [{
            transform: ["3d", "flat"]
          }],
          /**
           * Transform Box
           * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
           */
          "transform-box": [{
            transform: ["content", "border", "fill", "stroke", "view"]
          }],
          /**
           * Translate
           * @see https://tailwindcss.com/docs/translate
           */
          translate: [{
            translate: scaleTranslate()
          }],
          /**
           * Translate X
           * @see https://tailwindcss.com/docs/translate
           */
          "translate-x": [{
            "translate-x": scaleTranslate()
          }],
          /**
           * Translate Y
           * @see https://tailwindcss.com/docs/translate
           */
          "translate-y": [{
            "translate-y": scaleTranslate()
          }],
          /**
           * Translate Z
           * @see https://tailwindcss.com/docs/translate
           */
          "translate-z": [{
            "translate-z": scaleTranslate()
          }],
          /**
           * Translate None
           * @see https://tailwindcss.com/docs/translate
           */
          "translate-none": ["translate-none"],
          /**
           * Translate 3D
           * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
           */
          "translate-3d": ["translate-3d"],
          /**
           * Zoom
           * @see https://tailwindcss.com/docs/zoom
           */
          zoom: [{
            zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
          }],
          // ---------------------
          // --- Interactivity ---
          // ---------------------
          /**
           * Accent Color
           * @see https://tailwindcss.com/docs/accent-color
           */
          accent: [{
            accent: scaleColor()
          }],
          /**
           * Appearance
           * @see https://tailwindcss.com/docs/appearance
           */
          appearance: [{
            appearance: ["none", "auto"]
          }],
          /**
           * Caret Color
           * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
           */
          "caret-color": [{
            caret: scaleColor()
          }],
          /**
           * Color Scheme
           * @see https://tailwindcss.com/docs/color-scheme
           */
          "color-scheme": [{
            scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
          }],
          /**
           * Cursor
           * @see https://tailwindcss.com/docs/cursor
           */
          cursor: [{
            cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
          }],
          /**
           * Field Sizing
           * @see https://tailwindcss.com/docs/field-sizing
           */
          "field-sizing": [{
            "field-sizing": ["fixed", "content"]
          }],
          /**
           * Pointer Events
           * @see https://tailwindcss.com/docs/pointer-events
           */
          "pointer-events": [{
            "pointer-events": ["auto", "none"]
          }],
          /**
           * Resize
           * @see https://tailwindcss.com/docs/resize
           */
          resize: [{
            resize: ["none", "", "y", "x"]
          }],
          /**
           * Scroll Behavior
           * @see https://tailwindcss.com/docs/scroll-behavior
           */
          "scroll-behavior": [{
            scroll: ["auto", "smooth"]
          }],
          /**
           * Scrollbar Thumb Color
           * @see https://tailwindcss.com/docs/scrollbar-color
           */
          "scrollbar-thumb-color": [{
            "scrollbar-thumb": scaleColor()
          }],
          /**
           * Scrollbar Track Color
           * @see https://tailwindcss.com/docs/scrollbar-color
           */
          "scrollbar-track-color": [{
            "scrollbar-track": scaleColor()
          }],
          /**
           * Scrollbar Gutter
           * @see https://tailwindcss.com/docs/scrollbar-gutter
           */
          "scrollbar-gutter": [{
            "scrollbar-gutter": ["auto", "stable", "both"]
          }],
          /**
           * Scrollbar Width
           * @see https://tailwindcss.com/docs/scrollbar-width
           */
          "scrollbar-w": [{
            scrollbar: ["auto", "thin", "none"]
          }],
          /**
           * Scroll Margin
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-m": [{
            "scroll-m": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Inline
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mx": [{
            "scroll-mx": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Block
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-my": [{
            "scroll-my": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Inline Start
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-ms": [{
            "scroll-ms": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Inline End
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-me": [{
            "scroll-me": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Block Start
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mbs": [{
            "scroll-mbs": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Block End
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mbe": [{
            "scroll-mbe": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Top
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mt": [{
            "scroll-mt": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Right
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mr": [{
            "scroll-mr": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Bottom
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-mb": [{
            "scroll-mb": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Margin Left
           * @see https://tailwindcss.com/docs/scroll-margin
           */
          "scroll-ml": [{
            "scroll-ml": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-p": [{
            "scroll-p": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Inline
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-px": [{
            "scroll-px": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Block
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-py": [{
            "scroll-py": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Inline Start
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-ps": [{
            "scroll-ps": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Inline End
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pe": [{
            "scroll-pe": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Block Start
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pbs": [{
            "scroll-pbs": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Block End
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pbe": [{
            "scroll-pbe": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Top
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pt": [{
            "scroll-pt": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Right
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pr": [{
            "scroll-pr": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Bottom
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pb": [{
            "scroll-pb": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Padding Left
           * @see https://tailwindcss.com/docs/scroll-padding
           */
          "scroll-pl": [{
            "scroll-pl": scaleUnambiguousSpacing()
          }],
          /**
           * Scroll Snap Align
           * @see https://tailwindcss.com/docs/scroll-snap-align
           */
          "snap-align": [{
            snap: ["start", "end", "center", "align-none"]
          }],
          /**
           * Scroll Snap Stop
           * @see https://tailwindcss.com/docs/scroll-snap-stop
           */
          "snap-stop": [{
            snap: ["normal", "always"]
          }],
          /**
           * Scroll Snap Type
           * @see https://tailwindcss.com/docs/scroll-snap-type
           */
          "snap-type": [{
            snap: ["none", "x", "y", "both"]
          }],
          /**
           * Scroll Snap Type Strictness
           * @see https://tailwindcss.com/docs/scroll-snap-type
           */
          "snap-strictness": [{
            snap: ["mandatory", "proximity"]
          }],
          /**
           * Touch Action
           * @see https://tailwindcss.com/docs/touch-action
           */
          touch: [{
            touch: ["auto", "none", "manipulation"]
          }],
          /**
           * Touch Action X
           * @see https://tailwindcss.com/docs/touch-action
           */
          "touch-x": [{
            "touch-pan": ["x", "left", "right"]
          }],
          /**
           * Touch Action Y
           * @see https://tailwindcss.com/docs/touch-action
           */
          "touch-y": [{
            "touch-pan": ["y", "up", "down"]
          }],
          /**
           * Touch Action Pinch Zoom
           * @see https://tailwindcss.com/docs/touch-action
           */
          "touch-pz": ["touch-pinch-zoom"],
          /**
           * User Select
           * @see https://tailwindcss.com/docs/user-select
           */
          select: [{
            select: ["none", "text", "all", "auto"]
          }],
          /**
           * Will Change
           * @see https://tailwindcss.com/docs/will-change
           */
          "will-change": [{
            "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
          }],
          // -----------
          // --- SVG ---
          // -----------
          /**
           * Fill
           * @see https://tailwindcss.com/docs/fill
           */
          fill: [{
            fill: ["none", ...scaleColor()]
          }],
          /**
           * Stroke Width
           * @see https://tailwindcss.com/docs/stroke-width
           */
          "stroke-w": [{
            stroke: [isNumber2, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
          }],
          /**
           * Stroke
           * @see https://tailwindcss.com/docs/stroke
           */
          stroke: [{
            stroke: ["none", ...scaleColor()]
          }],
          // ---------------------
          // --- Accessibility ---
          // ---------------------
          /**
           * Forced Color Adjust
           * @see https://tailwindcss.com/docs/forced-color-adjust
           */
          "forced-color-adjust": [{
            "forced-color-adjust": ["auto", "none"]
          }]
        },
        conflictingClassGroups: {
          "container-named": ["container-type"],
          overflow: ["overflow-x", "overflow-y"],
          overscroll: ["overscroll-x", "overscroll-y"],
          inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
          "inset-x": ["start", "end", "right", "left"],
          "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
          flex: ["basis", "grow", "shrink"],
          gap: ["gap-x", "gap-y"],
          "place-content": ["align-content", "justify-content"],
          "place-items": ["align-items", "justify-items"],
          "place-self": ["align-self", "justify-self"],
          p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
          px: ["ps", "pe", "pr", "pl"],
          py: ["pbs", "pbe", "pt", "pb"],
          m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
          mx: ["ms", "me", "mr", "ml"],
          my: ["mbs", "mbe", "mt", "mb"],
          size: ["w", "h"],
          // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
          "font-size": ["leading"],
          "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
          "fvn-ordinal": ["fvn-normal"],
          "fvn-slashed-zero": ["fvn-normal"],
          "fvn-figure": ["fvn-normal"],
          "fvn-spacing": ["fvn-normal"],
          "fvn-fraction": ["fvn-normal"],
          "line-clamp": ["display", "overflow"],
          // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
          truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
          // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
          // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
          // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
          sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
          "not-sr": ["sr"],
          rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
          "rounded-s": ["rounded-ss", "rounded-es"],
          "rounded-e": ["rounded-se", "rounded-ee"],
          "rounded-t": ["rounded-tl", "rounded-tr"],
          "rounded-r": ["rounded-tr", "rounded-br"],
          "rounded-b": ["rounded-br", "rounded-bl"],
          "rounded-l": ["rounded-tl", "rounded-bl"],
          "border-spacing": ["border-spacing-x", "border-spacing-y"],
          "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
          "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
          "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
          "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
          "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
          "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
          "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
          "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
          "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
          "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
          "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
          "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
          "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
          "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
          translate: ["translate-x", "translate-y", "translate-none"],
          "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
          "translate-x": ["translate-none"],
          "translate-y": ["translate-none"],
          "translate-z": ["translate-none"],
          // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
          "translate-3d": ["translate-none"],
          "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
          "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
          "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
          "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
          "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
          "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
          contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
          "contain-size": ["contain"],
          "contain-layout": ["contain"],
          "contain-paint": ["contain"],
          "contain-style": ["contain"],
          touch: ["touch-x", "touch-y", "touch-pz"],
          "touch-x": ["touch"],
          "touch-y": ["touch"],
          "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
          // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
          "font-size": ["leading"]
        },
        postfixLookupClassGroups: ["container-type"],
        orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
      };
    };
    var twMerge = /* @__PURE__ */ createTailwindMerge(getDefaultConfig);

    // src/client/beui/lib/utils.ts
    function cn(...inputs) {
      return twMerge(clsx(inputs));
    }

    // src/client/beui/components/motion/button/base.tsx
    var VARIANT_CLASS = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "border border-border bg-card text-foreground hover:border-border",
      ghost: "text-muted-foreground hover:text-foreground hover:bg-muted/60",
      outline: "border border-border bg-transparent text-foreground hover:bg-muted/60"
    };
    var SIZE_CLASS = {
      sm: "h-8 px-3 text-xs gap-1.5 rounded-full",
      md: "h-10 px-5 text-sm gap-2 rounded-full",
      lg: "h-12 px-6 text-base gap-2 rounded-full",
      icon: "h-8 w-8 rounded-lg"
    };
    var Button = (0, import_react35.forwardRef)(
      function Button2({
        variant = "primary",
        size = "md",
        pressScale = 0.93,
        ripple = false,
        className,
        children,
        onPointerDown,
        ...rest
      }, ref) {
        const reduce = useReducedMotion();
        const canHover = useHoverCapable();
        const [ripples, setRipples] = (0, import_react35.useState)([]);
        const nextId = (0, import_react35.useRef)(0);
        const handlePointerDown = (0, import_react35.useCallback)(
          (event) => {
            if (ripple && !reduce) {
              const rect = event.currentTarget.getBoundingClientRect();
              const size2 = Math.max(rect.width, rect.height) * 2;
              const id3 = nextId.current++;
              setRipples((prev) => [
                ...prev,
                {
                  id: id3,
                  x: event.clientX - rect.left,
                  y: event.clientY - rect.top,
                  size: size2
                }
              ]);
            }
            onPointerDown?.(event);
          },
          [ripple, reduce, onPointerDown]
        );
        return /* @__PURE__ */ (0, import_react33.createElement)(
          motion2.button,
          {
            ref,
            type: "button",
            whileTap: reduce ? void 0 : { scale: pressScale },
            whileHover: reduce || !canHover ? void 0 : { scale: 1.02 },
            transition: SPRING_PRESS,
            onPointerDown: handlePointerDown,
            className: cn(
              "inline-flex items-center justify-center font-medium select-none",
              "transition-colors",
              "disabled:pointer-events-none disabled:opacity-50",
              ripple && "relative overflow-hidden",
              VARIANT_CLASS[variant],
              SIZE_CLASS[size],
              className
            ),
            ...rest
          },
          ripple && !reduce ? /* @__PURE__ */ (0, import_react33.createElement)("span", { className: "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" }, /* @__PURE__ */ (0, import_react33.createElement)(AnimatePresence, null, ripples.map((r2) => /* @__PURE__ */ (0, import_react33.createElement)(
            motion2.span,
            {
              key: r2.id,
              className: "absolute rounded-full bg-current",
              style: {
                left: r2.x,
                top: r2.y,
                width: r2.size,
                height: r2.size,
                x: "-50%",
                y: "-50%"
              },
              initial: { scale: 0.05, opacity: 0.3 },
              animate: { scale: 1, opacity: 0 },
              exit: { opacity: 0 },
              transition: { duration: 1.6, ease: EASE_OUT },
              onAnimationComplete: () => setRipples((prev) => prev.filter((x) => x.id !== r2.id))
            }
          )))) : null,
          children
        );
      }
    );
    var ButtonLink = (0, import_react35.forwardRef)(
      function ButtonLink2({
        variant = "primary",
        size = "md",
        pressScale = 0.93,
        className,
        children,
        ...rest
      }, ref) {
        const reduce = useReducedMotion();
        const canHover = useHoverCapable();
        return /* @__PURE__ */ (0, import_react33.createElement)(
          motion2.a,
          {
            ref,
            whileTap: reduce ? void 0 : { scale: pressScale },
            whileHover: reduce || !canHover ? void 0 : { scale: 1.02 },
            transition: SPRING_PRESS,
            className: cn(
              "inline-flex items-center justify-center font-medium select-none",
              "transition-colors",
              VARIANT_CLASS[variant],
              SIZE_CLASS[size],
              className
            ),
            ...rest
          },
          children
        );
      }
    );

    // src/client/beui/components/motion/input.tsx
    var import_react36 = require("react");
    var import_react38 = require("react");
    var Input = (0, import_react38.forwardRef)(function Input2({
      label: label2,
      value: valueProp,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      error,
      reserveErrorLine = false,
      success,
      leftIcon,
      rightIcon,
      className,
      classNames,
      disabled,
      id: idProp,
      type,
      ...rest
    }, ref) {
      const reactId = (0, import_react38.useId)();
      const id3 = idProp ?? reactId;
      const reduce = useReducedMotion();
      const controlled = valueProp !== void 0;
      const [internal, setInternal] = (0, import_react38.useState)(defaultValue ?? "");
      const value = controlled ? valueProp ?? "" : internal;
      const [focused, setFocused] = (0, import_react38.useState)(false);
      const fieldRef = (0, import_react38.useRef)(null);
      const hasError = Boolean(error);
      const errorMessage = typeof error === "string" ? error : null;
      const rightSlot = success ? null : rightIcon;
      (0, import_react38.useEffect)(() => {
        if (!fieldRef.current || reduce || !hasError) return;
        animate(
          fieldRef.current,
          { x: [0, -6, 6, -4, 4, -2, 0] },
          { duration: 0.45 }
        );
      }, [hasError, reduce]);
      const handleChange = (next) => {
        if (!controlled) setInternal(next);
        onChange?.(next);
      };
      return /* @__PURE__ */ (0, import_react36.createElement)(
        "div",
        {
          className: cn("flex flex-col gap-1.5", className, classNames?.root)
        },
        label2 ? /* @__PURE__ */ (0, import_react36.createElement)(
          "label",
          {
            htmlFor: id3,
            className: cn(
              "px-1 text-sm font-medium text-foreground",
              classNames?.label
            )
          },
          label2
        ) : null,
        /* @__PURE__ */ (0, import_react36.createElement)(
          "div",
          {
            ref: fieldRef,
            "data-state": hasError ? "error" : success ? "success" : focused ? "focused" : "idle",
            className: cn(
              "relative h-11 overflow-hidden rounded-full border transition-colors duration-200",
              "border-border",
              focused && !hasError && "border-foreground/40 ring-2 ring-ring/40",
              hasError && "border-destructive ring-2 ring-destructive/25",
              disabled && "opacity-60",
              classNames?.field
            )
          },
          leftIcon ? /* @__PURE__ */ (0, import_react36.createElement)(
            "span",
            {
              className: cn(
                "pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center text-muted-foreground [&_svg]:h-4 [&_svg]:w-4",
                classNames?.leftIcon
              )
            },
            leftIcon
          ) : null,
          /* @__PURE__ */ (0, import_react36.createElement)(
            "input",
            {
              ref,
              id: id3,
              type,
              value,
              disabled,
              "aria-invalid": hasError || void 0,
              "aria-describedby": errorMessage ? `${id3}-error` : void 0,
              ...rest,
              onChange: (e) => handleChange(e.target.value),
              onFocus: (event) => {
                setFocused(true);
                onFocus?.(event);
              },
              onBlur: (event) => {
                setFocused(false);
                onBlur?.(event);
              },
              className: cn(
                "peer h-full w-full bg-transparent text-base leading-6 text-foreground caret-foreground outline-none",
                "placeholder:text-muted-foreground/60",
                leftIcon ? "pl-10" : "pl-3.5",
                rightSlot || success ? "pr-10" : "pr-3.5",
                disabled && "cursor-not-allowed",
                classNames?.input
              )
            }
          ),
          success ? /* @__PURE__ */ (0, import_react36.createElement)(
            motion2.svg,
            {
              viewBox: "0 0 24 24",
              fill: "none",
              className: cn(
                "absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-(--color-success)",
                classNames?.successIcon
              )
            },
            /* @__PURE__ */ (0, import_react36.createElement)(
              motion2.path,
              {
                d: "M5 12.5l4.5 4.5L19 7.5",
                stroke: "currentColor",
                strokeWidth: 2.5,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                initial: reduce ? { pathLength: 1 } : { pathLength: 0 },
                animate: { pathLength: 1 },
                transition: { duration: 0.35, ease: "easeOut" }
              }
            )
          ) : rightSlot ? /* @__PURE__ */ (0, import_react36.createElement)(
            "span",
            {
              className: cn(
                "absolute right-0 top-0 flex h-full items-center text-muted-foreground [&_button]:grid [&_button]:size-11 [&_button]:place-items-center [&_svg]:h-4 [&_svg]:w-4",
                classNames?.rightIcon
              )
            },
            rightSlot
          ) : null
        ),
        /* @__PURE__ */ (0, import_react36.createElement)("div", { className: reserveErrorLine ? "min-h-4" : "contents" }, /* @__PURE__ */ (0, import_react36.createElement)(AnimatePresence, { initial: false }, errorMessage ? /* @__PURE__ */ (0, import_react36.createElement)(
          motion2.p,
          {
            id: `${id3}-error`,
            role: "alert",
            initial: reduce ? { opacity: 0 } : { opacity: 0, y: -4, filter: "blur(4px)" },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: reduce ? { opacity: 0 } : { opacity: 0, y: -4, filter: "blur(4px)" },
            transition: { duration: 0.2 },
            className: cn(
              "px-1 text-xs text-destructive",
              classNames?.errorMessage
            )
          },
          errorMessage
        ) : null))
      );
    });

    // src/client/beui/components/motion/select.tsx
    var import_react42 = require("react");
    var import_react44 = require("react");

    // src/client/beui/lib/hooks/use-listbox.ts
    var import_react41 = require("react");

    // src/client/beui/lib/hooks/use-on-open.ts
    var import_react39 = require("react");
    function useOnOpen(open, start) {
      const [wasOpen, setWasOpen] = (0, import_react39.useState)(open);
      if (open !== wasOpen) {
        setWasOpen(open);
        if (open) start();
      }
    }

    // src/client/beui/lib/hooks/use-row-cursor.ts
    var import_react40 = require("react");
    function indexOfCursor(rows, query, cursor) {
      if (cursor === null || cursor.query !== query) return -1;
      return rows.findIndex((row) => row.id === cursor.id);
    }
    function useRowCursor(rows, query) {
      const [cursor, setCursor] = (0, import_react40.useState)(null);
      const latest = (0, import_react40.useRef)({ rows, query });
      (0, import_react40.useLayoutEffect)(() => {
        latest.current = { rows, query };
      });
      const cursorRow = indexOfCursor(rows, query, cursor);
      if (cursor !== null && cursorRow < 0) setCursor(null);
      const moveTo = (0, import_react40.useCallback)(
        (id3) => setCursor(id3 === null ? null : { id: id3, query: latest.current.query }),
        []
      );
      const moveActive = (0, import_react40.useCallback)((direction) => {
        const { rows: live, query: liveQuery } = latest.current;
        const last = live.length - 1;
        if (last < 0) return;
        setCursor((current) => {
          const at2 = Math.max(indexOfCursor(live, liveQuery, current), 0);
          const next = Math.min(Math.max(at2 + direction, 0), last);
          return { id: live[next].id, query: liveQuery };
        });
      }, []);
      return { activeIndex: cursorRow < 0 ? 0 : cursorRow, moveTo, moveActive };
    }

    // src/client/beui/lib/hooks/use-listbox.ts
    var TYPEAHEAD_MS = 500;
    function useListbox({
      open,
      rows,
      selected,
      list
    }) {
      const enabled = (0, import_react41.useMemo)(() => rows.filter((row) => !row.disabled), [rows]);
      const { activeIndex, moveTo, moveActive } = useRowCursor(enabled, "");
      useOnOpen(
        open,
        () => moveTo(enabled.some((row) => row.id === selected) ? selected ?? null : null)
      );
      const activeId = enabled[activeIndex]?.id;
      const typed = (0, import_react41.useRef)({ text: "", at: 0 });
      const openedOnMount = (0, import_react41.useRef)(open);
      (0, import_react41.useEffect)(() => {
        if (!open) openedOnMount.current = false;
      }, [open]);
      (0, import_react41.useEffect)(() => {
        if (!open || activeId === void 0) return;
        if (openedOnMount.current && !list.current?.contains(document.activeElement))
          return;
        const option = Array.from(
          list.current?.querySelectorAll("[data-listbox-id]") ?? []
        ).find((element) => element.dataset.listboxId === activeId);
        option?.focus({ preventScroll: false });
      }, [open, activeId, list]);
      const onKeyDown = (event) => {
        const { key } = event;
        if (key === "ArrowDown" || key === "ArrowUp") {
          event.preventDefault();
          moveActive(key === "ArrowDown" ? 1 : -1);
        } else if (key === "Home" || key === "End") {
          event.preventDefault();
          const row = key === "Home" ? enabled[0] : enabled[enabled.length - 1];
          if (row) moveTo(row.id);
        } else if (key.length === 1 && key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const now2 = Date.now();
          const char = key.toLowerCase();
          const text = now2 - typed.current.at < TYPEAHEAD_MS ? typed.current.text + char : char;
          typed.current = { text, at: now2 };
          const from = text.length === 1 ? activeIndex + 1 : activeIndex;
          for (let step = 0; step < enabled.length; step++) {
            const row = enabled[(from + step) % enabled.length];
            if (row.label.toLowerCase().startsWith(text)) {
              moveTo(row.id);
              break;
            }
          }
        }
      };
      return { activeId, onKeyDown };
    }

    // src/client/beui/components/motion/select.tsx
    var UNFOLD_SPRING = {
      type: "spring",
      visualDuration: 0.2,
      bounce: 0.12
    };
    var UNFOLD_EXIT = { duration: 0.2, ease: EASE_OUT };
    var RADIUS = 12;
    var GAP = 8;
    var LIP = 8;
    var lerp = (a, b, t) => a + (b - a) * t;
    var ITEM_VARIANTS = {
      // A shared short reveal keeps late rows in long, scrolled lists ready with
      // the surface. Per-index staggering can delay visible rows by over a second.
      hidden: { opacity: 0, y: -4, transition: { duration: 0.08, ease: EASE_OUT } },
      show: { opacity: 1, y: 0, transition: { duration: 0.12, ease: EASE_OUT } }
    };
    var SelectContext = (0, import_react44.createContext)(null);
    var ActiveOptionContext = (0, import_react44.createContext)(void 0);
    function useSelectContext(component) {
      const ctx = (0, import_react44.useContext)(SelectContext);
      if (!ctx) throw new Error(`${component} must be used within <Select>`);
      return ctx;
    }
    function Select({
      value,
      defaultValue,
      onValueChange,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      className,
      children
    }) {
      const reduce = useReducedMotion() ?? false;
      const baseId = (0, import_react44.useId)();
      const rootRef = (0, import_react44.useRef)(null);
      const [internalOpen, setInternalOpen] = (0, import_react44.useState)(defaultOpen);
      const [internal, setInternal] = (0, import_react44.useState)(defaultValue);
      const [labels, setLabels] = (0, import_react44.useState)(/* @__PURE__ */ new Map());
      const [placement, setPlacement] = (0, import_react44.useState)("bottom");
      const controlled = value !== void 0;
      const current = controlled ? value : internal;
      const openControlled = openProp !== void 0;
      const open = openControlled ? openProp : internalOpen;
      const progress2 = useMotionValue(open ? 1 : 0);
      const setOpen = (0, import_react44.useCallback)(
        (next) => {
          if (!openControlled) setInternalOpen(next);
          onOpenChange?.(next);
        },
        [onOpenChange, openControlled]
      );
      const close = (0, import_react44.useCallback)(() => {
        const trigger = document.getElementById(`${baseId}-trigger`);
        if (rootRef.current?.contains(document.activeElement) && document.activeElement !== trigger)
          trigger?.focus();
        setOpen(false);
      }, [baseId, setOpen]);
      const select = (0, import_react44.useCallback)(
        (next) => {
          if (!controlled) setInternal(next);
          onValueChange?.(next);
          close();
        },
        [controlled, onValueChange, close]
      );
      const register = (0, import_react44.useCallback)((v, label2, disabled2) => {
        setLabels((m2) => {
          const entry = m2.get(v);
          if (entry?.label === label2 && entry.disabled === disabled2) return m2;
          return new Map(m2).set(v, { label: label2, disabled: disabled2 });
        });
      }, []);
      const unregister = (0, import_react44.useCallback)((v) => {
        setLabels((m2) => {
          if (!m2.has(v)) return m2;
          const next = new Map(m2);
          next.delete(v);
          return next;
        });
      }, []);
      (0, import_react44.useEffect)(() => {
        const animation = animate(
          progress2,
          open ? 1 : 0,
          reduce ? { duration: 0.12 } : open ? UNFOLD_SPRING : UNFOLD_EXIT
        );
        return () => animation.stop();
      }, [open, progress2, reduce]);
      (0, import_react44.useEffect)(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && close();
        const onPointer = (e) => {
          if (rootRef.current && !rootRef.current.contains(e.target))
            setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        window.addEventListener("pointerdown", onPointer);
        return () => {
          window.removeEventListener("keydown", onKey);
          window.removeEventListener("pointerdown", onPointer);
        };
      }, [open, setOpen, close]);
      const rows = (0, import_react44.useMemo)(
        () => Array.from(labels, ([id3, entry]) => ({
          id: id3,
          label: entry.label,
          disabled: entry.disabled
        })),
        [labels]
      );
      const ctx = (0, import_react44.useMemo)(
        () => ({
          value: current,
          open,
          setOpen,
          select,
          register,
          unregister,
          labelFor: (v) => v === void 0 ? void 0 : labels.get(v)?.label,
          rows,
          close,
          reduce,
          progress: progress2,
          triggerId: `${baseId}-trigger`,
          listId: `${baseId}-list`,
          disabled,
          placement,
          setPlacement
        }),
        [
          current,
          open,
          setOpen,
          select,
          register,
          unregister,
          labels,
          rows,
          close,
          reduce,
          progress2,
          baseId,
          disabled,
          placement
        ]
      );
      return /* @__PURE__ */ (0, import_react42.createElement)(SelectContext.Provider, { value: ctx }, /* @__PURE__ */ (0, import_react42.createElement)("div", { ref: rootRef, className: cn("relative", className) }, children));
    }
    function SelectTrigger({ className, ariaLabel, children }) {
      const ctx = useSelectContext("SelectTrigger");
      const isTop = ctx.placement === "top";
      const nearRadius = useTransform(
        ctx.progress,
        [0, 0.2, 0.4, 1],
        [RADIUS, 0, 0, RADIUS]
      );
      const rotate2 = useTransform(
        ctx.progress,
        (p) => ctx.reduce ? ctx.open ? 180 : 0 : Math.min(1, Math.max(0, p)) * 180
      );
      return /* @__PURE__ */ (0, import_react42.createElement)(
        motion2.button,
        {
          type: "button",
          id: ctx.triggerId,
          disabled: ctx.disabled,
          "aria-haspopup": "listbox",
          "aria-expanded": ctx.open,
          "aria-controls": ctx.listId,
          "aria-label": ariaLabel,
          onClick: () => ctx.setOpen(!ctx.open),
          onKeyDown: (event) => {
            if (!ctx.open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
              event.preventDefault();
              ctx.setOpen(true);
            }
          },
          style: {
            borderTopLeftRadius: ctx.reduce || !isTop ? RADIUS : nearRadius,
            borderTopRightRadius: ctx.reduce || !isTop ? RADIUS : nearRadius,
            borderBottomLeftRadius: ctx.reduce || isTop ? RADIUS : nearRadius,
            borderBottomRightRadius: ctx.reduce || isTop ? RADIUS : nearRadius
          },
          className: cn(
            "relative z-10 flex w-full items-center justify-between gap-2 border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors",
            "hover:border-(--color-border-strong) focus-visible:ring-2 focus-visible:ring-foreground/20",
            "disabled:pointer-events-none disabled:opacity-50",
            className
          )
        },
        children,
        /* @__PURE__ */ (0, import_react42.createElement)(
          motion2.span,
          {
            "aria-hidden": true,
            style: { rotate: rotate2 },
            className: "text-muted-foreground"
          },
          /* @__PURE__ */ (0, import_react42.createElement)(ChevronDown, { className: "h-4 w-4" })
        )
      );
    }
    function SelectValue({ placeholder, className }) {
      const ctx = useSelectContext("SelectValue");
      const label2 = ctx.labelFor(ctx.value);
      return /* @__PURE__ */ (0, import_react42.createElement)(
        "span",
        {
          className: cn(label2 ? "text-foreground" : "text-muted-foreground", className)
        },
        label2 ?? placeholder ?? "Select"
      );
    }
    function SelectContent({ className, children }) {
      const ctx = useSelectContext("SelectContent");
      const panelRef = (0, import_react44.useRef)(null);
      const [height, setHeight] = (0, import_react44.useState)(0);
      const { open, progress: progress2, reduce, setPlacement } = ctx;
      const { activeId, onKeyDown } = useListbox({
        open,
        rows: ctx.rows,
        selected: ctx.value,
        list: panelRef
      });
      const [exiting, setExiting] = (0, import_react44.useState)(false);
      const [wasOpen, setWasOpen] = (0, import_react44.useState)(open);
      if (open !== wasOpen) {
        setWasOpen(open);
        if (!open) setExiting(true);
      }
      const present = open || exiting;
      useMotionValueEvent(progress2, "animationComplete", () => {
        if (progress2.get() === 0) setExiting(false);
      });
      (0, import_react44.useLayoutEffect)(() => {
        const node = panelRef.current;
        if (!node || !present) return;
        const measure = () => setHeight(node.offsetHeight);
        measure();
        const observer2 = new ResizeObserver(measure);
        observer2.observe(node);
        return () => observer2.disconnect();
      }, [present]);
      (0, import_react44.useLayoutEffect)(() => {
        if (!open) return;
        const trigger = document.getElementById(ctx.triggerId);
        const node = panelRef.current;
        if (!trigger || !node) return;
        const rect = trigger.getBoundingClientRect();
        const h17 = node.offsetHeight;
        const below = window.innerHeight - rect.bottom;
        const above = rect.top;
        setPlacement(below < h17 + 16 && above > below ? "top" : "bottom");
      }, [open, ctx.triggerId, setPlacement]);
      const isTop = ctx.placement === "top";
      const ready = height > 0 && !reduce;
      const fromY = ready ? isTop ? GAP : -GAP : 0;
      const detach = useTransform(progress2, [0.4, 1], [0, 1]);
      const y = useTransform(detach, (d) => lerp(fromY, 0, d));
      const nearRadius = useTransform(detach, (d) => ready ? RADIUS * d : RADIUS);
      const borderRadius = useTransform(
        nearRadius,
        (near) => isTop ? `${RADIUS}px ${RADIUS}px ${near}px ${near}px` : `${near}px ${near}px ${RADIUS}px ${RADIUS}px`
      );
      const clipPath = useTransform([progress2, nearRadius], ([p, near]) => {
        if (!ready) return "none";
        const reveal = Math.min(1, Math.max(0, p));
        if (reveal === 1) return "none";
        const hidden = Math.max(0, (height - LIP) * (1 - reveal));
        const inset = isTop ? `${hidden}px 0 0 0` : `0 0 ${hidden}px 0`;
        const corners = isTop ? `${RADIUS}px ${RADIUS}px ${near}px ${near}px` : `${near}px ${near}px ${RADIUS}px ${RADIUS}px`;
        return `inset(${inset} round ${corners})`;
      });
      const opacity = useTransform(progress2, reduce ? [0, 1] : [0, 0.12], [0, 1]);
      return /* @__PURE__ */ (0, import_react42.createElement)(
        motion2.div,
        {
          ref: panelRef,
          id: ctx.listId,
          role: "listbox",
          "aria-labelledby": ctx.triggerId,
          "aria-hidden": !open,
          inert: !open,
          onKeyDown: (event) => {
            if (event.key === "Tab") ctx.close();
            else onKeyDown(event);
          },
          style: {
            visibility: present ? void 0 : "hidden",
            maxHeight: present ? void 0 : 0,
            borderWidth: present ? void 0 : 0,
            y,
            clipPath,
            borderRadius,
            opacity,
            pointerEvents: open ? "auto" : "none",
            marginTop: isTop ? 0 : GAP,
            marginBottom: isTop ? GAP : 0
          },
          className: cn(
            "absolute left-0 right-0 z-20 overflow-hidden border border-border bg-background shadow-lg",
            isTop ? "bottom-full" : "top-full",
            className
          )
        },
        /* @__PURE__ */ (0, import_react42.createElement)(ActiveOptionContext.Provider, { value: activeId }, /* @__PURE__ */ (0, import_react42.createElement)(
          motion2.div,
          {
            initial: false,
            animate: open ? "show" : "hidden",
            className: "p-1"
          },
          children
        ))
      );
    }
    function SelectItem({
      value,
      disabled = false,
      className,
      children
    }) {
      const ctx = useSelectContext("SelectItem");
      const activeId = (0, import_react44.useContext)(ActiveOptionContext);
      const selected = ctx.value === value;
      const label2 = typeof children === "string" ? children : value;
      (0, import_react44.useLayoutEffect)(() => {
        ctx.register(value, label2, disabled);
      }, [ctx.register, value, label2, disabled]);
      (0, import_react44.useLayoutEffect)(() => () => ctx.unregister(value), [ctx.unregister, value]);
      return /* @__PURE__ */ (0, import_react42.createElement)(motion2.div, { variants: ctx.reduce ? void 0 : ITEM_VARIANTS }, /* @__PURE__ */ (0, import_react42.createElement)(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": selected,
          disabled,
          tabIndex: activeId === value ? 0 : -1,
          "data-listbox-id": value,
          onClick: () => ctx.select(value),
          className: cn(
            "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm outline-none transition-colors",
            selected ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:bg-muted",
            "disabled:pointer-events-none disabled:opacity-50",
            className
          )
        },
        children,
        selected ? /* @__PURE__ */ (0, import_react42.createElement)(Check, { className: "h-3.5 w-3.5 shrink-0" }) : null
      ));
    }

    // src/client/beui/components/motion/tabs.tsx
    var import_react45 = require("react");
    var import_react47 = require("react");
    var TabsCtx = (0, import_react47.createContext)(null);
    function useTabs() {
      const ctx = (0, import_react47.useContext)(TabsCtx);
      if (!ctx) throw new Error("Tabs.* must be used inside <Tabs>");
      return ctx;
    }
    var transition = {
      type: "spring",
      stiffness: 245,
      damping: 36,
      mass: 1.2
    };
    function Tabs({
      defaultValue,
      value,
      onValueChange,
      variant = "pill",
      icons = "always",
      children,
      className
    }) {
      const [internal, setInternal] = (0, import_react47.useState)(defaultValue ?? "");
      const layoutId = (0, import_react47.useId)();
      const reduce = useReducedMotion();
      const controlled = value !== void 0;
      const current = controlled ? value : internal;
      const setValue = (0, import_react47.useCallback)(
        (v) => {
          if (!controlled) setInternal(v);
          onValueChange?.(v);
        },
        [controlled, onValueChange]
      );
      const x = useSpring(0, transition);
      const y = useSpring(0, transition);
      const width = useSpring(0, transition);
      const height = useSpring(0, transition);
      const track = (0, import_react47.useMemo)(() => ({ x, y, width, height }), [x, y, width, height]);
      const [placed, setPlaced] = (0, import_react47.useState)(false);
      const [tabs, setTabs] = (0, import_react47.useState)(/* @__PURE__ */ new Map());
      const registerTab = (0, import_react47.useCallback)((tab, disabled) => {
        setTabs((map) => map.get(tab) === disabled ? map : new Map(map).set(tab, disabled));
      }, []);
      const unregisterTab = (0, import_react47.useCallback)((tab) => {
        setTabs((map) => {
          if (!map.has(tab)) return map;
          const next = new Map(map);
          next.delete(tab);
          return next;
        });
      }, []);
      const [panels, setPanels] = (0, import_react47.useState)(/* @__PURE__ */ new Set());
      const registerPanel = (0, import_react47.useCallback)((panel) => {
        setPanels((set) => set.has(panel) ? set : new Set(set).add(panel));
      }, []);
      const unregisterPanel = (0, import_react47.useCallback)((panel) => {
        setPanels((set) => {
          if (!set.has(panel)) return set;
          const next = new Set(set);
          next.delete(panel);
          return next;
        });
      }, []);
      let tabStop = null;
      if (tabs.size > 0) {
        const enabled = Array.from(tabs).filter(([, disabled]) => !disabled);
        tabStop = enabled.some(([tab]) => tab === current) ? current : enabled[0]?.[0] ?? "";
      }
      const baseId = (0, import_react47.useId)();
      const tabId = (0, import_react47.useCallback)((tab) => `${baseId}-tab-${tab.replace(/[^\w-]/g, "_")}`, [baseId]);
      const panelId = (0, import_react47.useCallback)((tab) => `${baseId}-panel-${tab.replace(/[^\w-]/g, "_")}`, [baseId]);
      const contextValue = (0, import_react47.useMemo)(
        () => ({
          value: current,
          setValue,
          layoutId,
          variant,
          icons,
          track,
          placed,
          setPlaced,
          tabStop,
          registerTab,
          unregisterTab,
          panels,
          registerPanel,
          unregisterPanel,
          tabId,
          panelId
        }),
        [current, icons, layoutId, setValue, variant, track, placed, tabStop, registerTab, unregisterTab, panels, registerPanel, unregisterPanel, tabId, panelId]
      );
      return /* @__PURE__ */ (0, import_react45.createElement)(MotionConfig, { transition: reduce ? { duration: 0 } : transition }, /* @__PURE__ */ (0, import_react45.createElement)(TabsCtx.Provider, { value: contextValue }, /* @__PURE__ */ (0, import_react45.createElement)(motion2.div, { layoutRoot: true, className }, children)));
    }
    var listClasses = {
      pill: "inline-flex items-center gap-1 rounded-full bg-card p-1",
      underline: "inline-flex items-center gap-1 border-b border-border",
      segment: "inline-flex items-center gap-0 rounded-lg bg-card p-0.5"
    };
    function TabsList({
      children,
      className,
      wrapperClassName,
      onKeyDown,
      ...props
    }) {
      const { variant, value, icons, track, placed, setPlaced } = useTabs();
      const reduce = useReducedMotion();
      const tracked = icons === "selected" && variant !== "underline";
      const rootRef = (0, import_react47.useRef)(null);
      const viewportRef = (0, import_react47.useRef)(null);
      const listRef = (0, import_react47.useRef)(null);
      const viewportId = (0, import_react47.useId)();
      const [edges, setEdges] = (0, import_react47.useState)({ overflow: false, left: false, right: false });
      const measure = (0, import_react47.useCallback)(() => {
        const root = rootRef.current;
        const viewport = viewportRef.current;
        if (!root || !viewport) return;
        const overflow = viewport.scrollWidth > root.clientWidth + 1;
        const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const rtl = getComputedStyle(viewport).direction === "rtl";
        const fromLeft = Math.max(0, Math.min(max, rtl ? max + viewport.scrollLeft : viewport.scrollLeft));
        const next = { overflow, left: fromLeft > 1, right: fromLeft < max - 1 };
        setEdges((previous) => previous.overflow === next.overflow && previous.left === next.left && previous.right === next.right ? previous : next);
      }, []);
      const reveal = (0, import_react47.useCallback)((tab) => {
        const viewport = viewportRef.current;
        if (!viewport || !tab) return;
        const frame2 = viewport.getBoundingClientRect();
        const item = tab.getBoundingClientRect();
        const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const rtl = getComputedStyle(viewport).direction === "rtl";
        const fromLeft = Math.max(0, Math.min(max, rtl ? max + viewport.scrollLeft : viewport.scrollLeft));
        const left = frame2.left + (fromLeft > 1 ? 36 : 0);
        const right = frame2.right - (fromLeft < max - 1 ? 36 : 0);
        const delta = item.left < left ? item.left - left : item.right > right ? item.right - right : 0;
        if (delta) viewport.scrollBy({ left: delta, behavior: reduce ? "instant" : "smooth" });
      }, [reduce]);
      (0, import_react47.useLayoutEffect)(() => {
        const root = rootRef.current;
        const viewport = viewportRef.current;
        const list = listRef.current;
        if (!root || !viewport || !list) return;
        const update = () => {
          measure();
          reveal(list.querySelector('[role="tab"][aria-selected="true"]'));
        };
        const observer2 = new ResizeObserver(update);
        observer2.observe(root);
        observer2.observe(viewport);
        observer2.observe(list);
        viewport.addEventListener("scroll", measure, { passive: true });
        update();
        return () => {
          observer2.disconnect();
          viewport.removeEventListener("scroll", measure);
        };
      }, [measure, reveal]);
      (0, import_react47.useLayoutEffect)(() => {
        void children;
        void value;
        void edges.overflow;
        measure();
        reveal(listRef.current?.querySelector('[role="tab"][aria-selected="true"]') ?? null);
      }, [children, value, edges.overflow, measure, reveal]);
      (0, import_react47.useLayoutEffect)(() => {
        if (!tracked) return;
        const list = listRef.current;
        if (!list) return;
        void children;
        const place = () => {
          const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
          const target = tabs.find((tab) => tab.dataset.tabsValue === value)?.parentElement;
          if (!target) return;
          const icons2 = Array.from(list.querySelectorAll('[role="tab"] > [data-tabs-icon]'));
          const saved = icons2.map((icon) => [icon.style.width, icon.style.marginRight]);
          for (const icon of icons2) {
            const open = icon.parentElement?.parentElement === target;
            icon.style.width = open ? "auto" : "0px";
            icon.style.marginRight = open ? `${ICON_GAP}px` : "0px";
          }
          const box = {
            x: target.offsetLeft,
            y: target.offsetTop,
            // Fractional: a rounded width leaves the pill a hair off its tab.
            width: target.getBoundingClientRect().width,
            height: target.offsetHeight
          };
          icons2.forEach((icon, index) => {
            [icon.style.width, icon.style.marginRight] = saved[index];
          });
          const instant = reduce || track.width.get() === 0;
          for (const key of ["x", "y", "width", "height"]) {
            if (instant) track[key].jump(box[key]);
            else track[key].set(box[key]);
          }
          if (box.width > 0) setPlaced(true);
        };
        place();
        const observer2 = new ResizeObserver(place);
        for (const tab of list.querySelectorAll('[role="tab"]')) if (tab.parentElement) observer2.observe(tab.parentElement);
        return () => observer2.disconnect();
      }, [tracked, value, children, reduce, track, setPlaced]);
      (0, import_react47.useLayoutEffect)(() => {
        if (variant === "underline") return;
        const list = listRef.current;
        if (!list) return;
        void children;
        void placed;
        const labels = Array.from(list.querySelectorAll("[data-tabs-label]"));
        const indicator = list.querySelector("[data-tabs-indicator]");
        const target = list.querySelector('[role="tab"][aria-selected="true"]');
        if (!indicator || !target || target.dataset.tabsValue !== value) {
          for (const label2 of labels) label2.style.clipPath = "inset(0 100% 0 0)";
          return;
        }
        let frames = 0;
        let stillFrames = 0;
        let previous;
        const syncClips = () => {
          const pill = (reduce ? target : indicator).getBoundingClientRect();
          const clips = labels.map((label2) => {
            const bounds = label2.getBoundingClientRect();
            const left = Math.max(0, Math.min(bounds.width, pill.left - bounds.left));
            const right = Math.max(0, Math.min(bounds.width, bounds.right - pill.right));
            return left + right >= bounds.width ? "inset(0 100% 0 0)" : `inset(0 ${right}px 0 ${left}px)`;
          });
          labels.forEach((label2, index) => {
            if (label2.style.clipPath !== clips[index]) label2.style.clipPath = clips[index];
          });
          frames += 1;
          stillFrames = previous && Math.abs(pill.left - previous.left) < 0.01 && Math.abs(pill.right - previous.right) < 0.01 ? stillFrames + 1 : 0;
          previous = { left: pill.left, right: pill.right };
          if (reduce || frames > 2 && stillFrames >= 2) cancelFrame(syncClips);
        };
        frame.postRender(syncClips, true);
        const resync = () => {
          frames = 0;
          stillFrames = 0;
          previous = void 0;
          cancelFrame(syncClips);
          frame.postRender(syncClips, true);
        };
        const observer2 = new ResizeObserver(resync);
        observer2.observe(list);
        return () => {
          observer2.disconnect();
          cancelFrame(syncClips);
        };
      }, [value, children, variant, reduce, placed]);
      const onListKeyDown = (event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        const list = listRef.current;
        if (!list || !(event.target instanceof HTMLElement)) return;
        const tabs = Array.from(list.querySelectorAll('[role="tab"]')).filter(
          (tab) => !tab.disabled && tab.closest('[role="tablist"]') === list
        );
        const at2 = tabs.indexOf(event.target);
        if (at2 < 0) return;
        const rtl = getComputedStyle(list).direction === "rtl";
        const forward = rtl ? "ArrowLeft" : "ArrowRight";
        const back = rtl ? "ArrowRight" : "ArrowLeft";
        const next = event.key === forward ? tabs[(at2 + 1) % tabs.length] : event.key === back ? tabs[(at2 - 1 + tabs.length) % tabs.length] : event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[tabs.length - 1] : null;
        if (!next) return;
        event.preventDefault();
        next.focus();
        next.click();
      };
      const scroll = (direction) => {
        const viewport = viewportRef.current;
        if (viewport) viewport.scrollBy({ left: direction * viewport.clientWidth * 0.8, behavior: reduce ? "instant" : "smooth" });
      };
      const controlClass = "absolute inset-y-0 z-20 inline-flex w-9 items-center justify-center text-foreground transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-0";
      const surfaceClass = variant === "pill" ? "rounded-full bg-card" : variant === "segment" ? "rounded-lg bg-card" : "";
      return /* @__PURE__ */ (0, import_react45.createElement)("div", { ref: rootRef, className: cn("relative isolate flex w-full max-w-full min-w-0 items-center", edges.overflow && surfaceClass, wrapperClassName) }, edges.overflow && /* @__PURE__ */ (0, import_react45.createElement)("button", { type: "button", "aria-label": "Scroll tabs left", "aria-controls": viewportId, disabled: !edges.left, onClick: () => scroll(-1), className: cn(controlClass, "left-0 rounded-l-full") }, /* @__PURE__ */ (0, import_react45.createElement)(ChevronLeft, { size: 20, "aria-hidden": "true" })), /* @__PURE__ */ (0, import_react45.createElement)(
        motion2.div,
        {
          ref: viewportRef,
          id: viewportId,
          layoutScroll: true,
          className: cn("w-full min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", edges.overflow && "[border-radius:inherit]"),
          style: edges.overflow ? {
            maskImage: `linear-gradient(to right, ${edges.left ? "transparent, black 40px" : "black, black 0px"}, ${edges.right ? "black calc(100% - 40px), transparent" : "black 100%"})`
          } : void 0,
          onFocusCapture: (event) => {
            if (event.target instanceof HTMLElement && event.target.getAttribute("role") === "tab") reveal(event.target);
          }
        },
        /* @__PURE__ */ (0, import_react45.createElement)("div", { ...props, ref: listRef, role: "tablist", onKeyDown: onListKeyDown, className: cn(listClasses[variant], "w-max", tracked && "relative", className) }, children)
      ), edges.overflow && edges.left && /* @__PURE__ */ (0, import_react45.createElement)("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 rounded-l-[inherit] backdrop-blur-[2px] [mask-image:linear-gradient(to_right,black,transparent)]" }), edges.overflow && edges.right && /* @__PURE__ */ (0, import_react45.createElement)("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 rounded-r-[inherit] backdrop-blur-[2px] [mask-image:linear-gradient(to_left,black,transparent)]" }), edges.overflow && /* @__PURE__ */ (0, import_react45.createElement)("button", { type: "button", "aria-label": "Scroll tabs right", "aria-controls": viewportId, disabled: !edges.right, onClick: () => scroll(1), className: cn(controlClass, "right-0 rounded-r-full") }, /* @__PURE__ */ (0, import_react45.createElement)(ChevronRight, { size: 20, "aria-hidden": "true" })));
    }
    var ICON_GAP = 6;
    function TriggerIcon({ icon, active: active2 }) {
      const { icons } = useTabs();
      const reduce = useReducedMotion();
      if (icons === "always") {
        return /* @__PURE__ */ (0, import_react45.createElement)("span", { "aria-hidden": "true", className: "mr-1.5 inline-flex shrink-0 items-center" }, icon);
      }
      return /* @__PURE__ */ (0, import_react45.createElement)(
        motion2.span,
        {
          "aria-hidden": "true",
          "data-tabs-icon": "",
          initial: false,
          animate: {
            width: active2 ? "auto" : 0,
            marginRight: active2 ? ICON_GAP : 0,
            opacity: active2 ? 1 : 0,
            scale: active2 ? 1 : 0.6
          },
          transition: reduce ? { duration: 0 } : SPRING_SWAP,
          className: "inline-flex shrink-0 items-center justify-center overflow-hidden"
        },
        icon
      );
    }
    function TabsTrigger({
      value,
      icon,
      children,
      className,
      indicatorClassName,
      onClick,
      ...props
    }) {
      const {
        value: current,
        setValue,
        layoutId,
        variant,
        icons,
        track,
        placed,
        tabStop,
        registerTab,
        unregisterTab,
        panels,
        tabId,
        panelId
      } = useTabs();
      const active2 = current === value;
      const disabled = Boolean(props.disabled);
      (0, import_react47.useLayoutEffect)(() => {
        registerTab(value, disabled);
      }, [registerTab, value, disabled]);
      (0, import_react47.useLayoutEffect)(() => () => unregisterTab(value), [unregisterTab, value]);
      const a11y = {
        id: tabId(value),
        "aria-controls": panels.has(value) ? panelId(value) : void 0,
        tabIndex: !disabled && (tabStop === null || tabStop === value) ? 0 : -1
      };
      const content = icon ? /* @__PURE__ */ (0, import_react45.createElement)(import_react45.Fragment, null, /* @__PURE__ */ (0, import_react45.createElement)(TriggerIcon, { icon, active: active2 }), children) : children;
      const [initialClip] = (0, import_react47.useState)(() => active2 ? "inset(0)" : "inset(0 100% 0 0)");
      if (variant === "underline") {
        return /* @__PURE__ */ (0, import_react45.createElement)(
          "button",
          {
            ...a11y,
            ...props,
            type: "button",
            role: "tab",
            "aria-selected": active2,
            onClick: (event) => {
              onClick?.(event);
              if (!event.defaultPrevented) setValue(value);
            },
            className: cn(
              "relative isolate px-3 pb-2.5 pt-1 -mb-px text-sm font-medium transition-colors min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0",
              active2 ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              className
            )
          },
          content,
          active2 ? /* @__PURE__ */ (0, import_react45.createElement)(
            motion2.span,
            {
              layoutId,
              layout: true,
              className: cn(
                "absolute bottom-0 left-0 right-0 h-px bg-primary",
                indicatorClassName
              )
            }
          ) : null
        );
      }
      const radius = variant === "pill" ? "rounded-full" : "rounded-md";
      const tracked = icons === "selected" && placed;
      return /* @__PURE__ */ (0, import_react45.createElement)("div", { className: cn("shrink-0", !tracked && "relative") }, active2 && tracked ? /* @__PURE__ */ (0, import_react45.createElement)(
        motion2.span,
        {
          key: "tracked",
          "data-tabs-indicator": "",
          style: { ...track, borderRadius: variant === "pill" ? 9999 : 8 },
          className: cn("absolute top-0 left-0 bg-primary", radius, indicatorClassName)
        }
      ) : active2 ? /* @__PURE__ */ (0, import_react45.createElement)(
        motion2.span,
        {
          key: "layout",
          "data-tabs-indicator": "",
          layoutId,
          layout: true,
          style: { borderRadius: variant === "pill" ? 9999 : 8 },
          className: cn(
            "absolute inset-0 bg-primary",
            radius,
            indicatorClassName
          )
        }
      ) : null, /* @__PURE__ */ (0, import_react45.createElement)(
        "button",
        {
          ...a11y,
          ...props,
          type: "button",
          role: "tab",
          "aria-selected": active2,
          "data-tabs-value": value,
          onClick: (event) => {
            onClick?.(event);
            if (!event.defaultPrevented) setValue(value);
          },
          className: cn(
            "relative z-10 inline-flex items-center justify-center whitespace-nowrap bg-transparent px-3.5 py-1.5 text-sm font-medium outline-none",
            "text-muted-foreground hover:text-foreground",
            radius,
            className
          )
        },
        content,
        /* @__PURE__ */ (0, import_react45.createElement)(
          "span",
          {
            "data-tabs-label": "",
            "aria-hidden": "true",
            inert: true,
            className: "pointer-events-none absolute inset-0 inline-flex items-center justify-center text-primary-foreground [gap:inherit] [padding:inherit]",
            style: { clipPath: initialClip }
          },
          content
        )
      ));
    }
    function TabsContent({ value, children, className }) {
      const { value: current, registerPanel, unregisterPanel, tabId, panelId } = useTabs();
      const reduce = useReducedMotion();
      const active2 = current === value;
      (0, import_react47.useLayoutEffect)(() => {
        registerPanel(value);
        return () => unregisterPanel(value);
      }, [registerPanel, unregisterPanel, value]);
      const a11y = {
        id: panelId(value),
        role: "tabpanel",
        "aria-labelledby": tabId(value)
      };
      if (!active2) {
        return /* @__PURE__ */ (0, import_react45.createElement)("div", { ...a11y, hidden: true, className }, children);
      }
      return /* @__PURE__ */ (0, import_react45.createElement)(
        motion2.div,
        {
          ...a11y,
          tabIndex: 0,
          key: value,
          initial: { opacity: 0, y: reduce ? 0 : 4 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.18, ease: EASE_OUT },
          className: cn("mt-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded-md", className)
        },
        children
      );
    }

    // src/client/components.tsx
    function Message({
      kind,
      text,
      onClose,
      closeLabel = "\u5173\u95ED"
    }) {
      if (!text) return null;
      const Icon2 = kind === "success" ? Check : kind === "error" ? X : Minus;
      return /* @__PURE__ */ (0, import_react48.createElement)("div", { className: `es-message es-message--${kind}`, role: kind === "error" ? "alert" : "status" }, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-message-icon", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react48.createElement)(Icon2, { size: 18, strokeWidth: 2.4 })), /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-message-text" }, text), onClose ? /* @__PURE__ */ (0, import_react48.createElement)(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "es-message-close",
          "aria-label": closeLabel,
          onClick: onClose
        },
        /* @__PURE__ */ (0, import_react48.createElement)(X, { size: 16, "aria-hidden": "true" })
      ) : null);
    }
    function Card({
      title,
      desc,
      actions,
      children,
      className = "",
      tone = "default"
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)("section", { className: `es-card${tone === "soft" ? " es-card--soft" : ""}${className ? ` ${className}` : ""}` }, title || desc || actions ? /* @__PURE__ */ (0, import_react48.createElement)("header", { className: "es-card-head" }, /* @__PURE__ */ (0, import_react48.createElement)("div", { className: "es-card-heading" }, title ? /* @__PURE__ */ (0, import_react48.createElement)("h2", { className: "es-card-title" }, title) : null, desc ? /* @__PURE__ */ (0, import_react48.createElement)("p", { className: "es-card-desc" }, desc) : null), actions ? /* @__PURE__ */ (0, import_react48.createElement)("div", { className: "es-card-actions" }, actions) : null) : null, children);
    }
    function Badge({
      children,
      tone = "neutral",
      icon
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)("span", { className: `es-badge es-badge--${tone}` }, icon ? /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-badge-icon", "aria-hidden": "true" }, icon) : null, children);
    }
    function Switch3({
      checked,
      onCheckedChange,
      label: label2,
      disabled = false
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)(
        Switch,
        {
          className: "es-switch",
          checked,
          onCheckedChange,
          disabled,
          "aria-label": label2
        },
        /* @__PURE__ */ (0, import_react48.createElement)(SwitchThumb, { className: "es-switch-thumb" })
      );
    }
    function RadioCards({
      value,
      onValueChange,
      options,
      ariaLabel
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)(
        RadioGroup,
        {
          className: "es-choice-grid",
          value,
          onValueChange,
          "aria-label": ariaLabel
        },
        options.map((option) => /* @__PURE__ */ (0, import_react48.createElement)(RadioGroupItem, { key: option.value, value: option.value, className: "es-choice" }, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-choice-icon", "aria-hidden": "true" }, option.icon), /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-choice-copy" }, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-choice-title" }, option.title), /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-choice-desc" }, option.desc)), /* @__PURE__ */ (0, import_react48.createElement)(RadioGroupIndicator, { className: "es-choice-indicator", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react48.createElement)(Check, { size: 14, strokeWidth: 3 }))))
      );
    }
    function Section({
      title,
      summary,
      icon,
      defaultOpen = false,
      children
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)(Collapsible, { defaultOpen, className: "es-section" }, /* @__PURE__ */ (0, import_react48.createElement)(CollapsibleTrigger, { asChild: true }, /* @__PURE__ */ (0, import_react48.createElement)(Button, { variant: "ghost", size: "md", className: "es-section-trigger" }, icon ? /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-section-icon", "aria-hidden": "true" }, icon) : null, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-section-heading" }, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-section-title" }, title), summary ? /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-section-summary" }, summary) : null), /* @__PURE__ */ (0, import_react48.createElement)(ChevronDown, { size: 18, className: "es-section-chevron", "aria-hidden": "true" }))), /* @__PURE__ */ (0, import_react48.createElement)(CollapsibleContent, { className: "es-section-content" }, /* @__PURE__ */ (0, import_react48.createElement)("div", { className: "es-section-inner" }, children)));
    }
    function TextInput({
      label: label2,
      hint,
      value,
      onChange,
      placeholder,
      disabled = false,
      type = "text",
      inputMode,
      min,
      max,
      step,
      spellCheck = false,
      autoComplete = "off"
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)("div", { className: "es-field" }, /* @__PURE__ */ (0, import_react48.createElement)(
        Input,
        {
          label: label2,
          value,
          onChange,
          placeholder,
          disabled,
          type,
          inputMode,
          min,
          max,
          step,
          spellCheck,
          autoComplete,
          classNames: { label: "es-input-label", input: "es-input-control" }
        }
      ), hint ? /* @__PURE__ */ (0, import_react48.createElement)("p", { className: "es-hint" }, hint) : null);
    }
    function NumberInput({
      label: label2,
      hint,
      value,
      onChange,
      min,
      max,
      disabled = false
    }) {
      const shown = Number.isFinite(Number(value)) ? String(value) : "";
      return /* @__PURE__ */ (0, import_react48.createElement)(
        TextInput,
        {
          label: label2,
          hint,
          value: shown,
          type: "number",
          inputMode: "numeric",
          min,
          max,
          step: 1,
          disabled,
          onChange: (next) => {
            const parsed = Number(next);
            onChange(Number.isFinite(parsed) ? parsed : min);
          }
        }
      );
    }
    function ListInput({
      label: label2,
      hint,
      value,
      onChange,
      placeholder,
      disabled = false
    }) {
      const [text, setText] = (0, import_react48.useState)(value.join(", "));
      const lastValue2 = (0, import_react48.useRef)(JSON.stringify(value));
      (0, import_react48.useEffect)(() => {
        const serialized = JSON.stringify(value);
        if (serialized !== lastValue2.current) {
          lastValue2.current = serialized;
          setText(value.join(", "));
        }
      }, [value]);
      return /* @__PURE__ */ (0, import_react48.createElement)(
        TextInput,
        {
          label: label2,
          hint,
          value: text,
          placeholder,
          disabled,
          spellCheck: false,
          onChange: (raw) => {
            setText(raw);
            const list = asList(raw);
            lastValue2.current = JSON.stringify(list);
            onChange(list);
          }
        }
      );
    }
    function SettingSelect({
      value,
      onChange,
      options,
      ariaLabel,
      disabled = false
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)(Select, { value, onValueChange: onChange, disabled, className: "es-select-root" }, /* @__PURE__ */ (0, import_react48.createElement)(SelectTrigger, { className: "es-select-trigger", ariaLabel }, /* @__PURE__ */ (0, import_react48.createElement)(SelectValue, null)), /* @__PURE__ */ (0, import_react48.createElement)(SelectContent, { className: "es-select-content" }, options.map((option) => /* @__PURE__ */ (0, import_react48.createElement)(SelectItem, { key: option.value, value: option.value }, option.label))));
    }
    function SelectField({
      label: label2,
      hint,
      value,
      onChange,
      options,
      disabled = false
    }) {
      return /* @__PURE__ */ (0, import_react48.createElement)("div", { className: "es-field" }, /* @__PURE__ */ (0, import_react48.createElement)("span", { className: "es-field-label" }, label2), /* @__PURE__ */ (0, import_react48.createElement)(
        SettingSelect,
        {
          value,
          onChange,
          options,
          ariaLabel: label2,
          disabled
        }
      ), hint ? /* @__PURE__ */ (0, import_react48.createElement)("p", { className: "es-hint" }, hint) : null);
    }
    function asList(value) {
      return [...new Set(value.split(/\r?\n|,\s*/).map((item) => item.trim()).filter(Boolean))];
    }

    // src/client/tabs/HomeTab.tsx
    var import_react49 = require("react");
    var STRATEGY_ICONS = [Sparkles, RefreshCw, FileText, History];
    function readySourceCount(state, draft) {
      return state.engines.filter((engine) => {
        if (!draft.enabledEngines.includes(engine.id)) return false;
        if (engine.id === "searxng" && (draft.searxngInstances ?? []).length === 0) return false;
        if (engine.id === "degoog" && (draft.degoogInstances ?? []).length === 0) return false;
        return true;
      }).length;
    }
    function HomeTab({
      t,
      state,
      draft,
      providerBusy,
      quickTesting,
      onConnect,
      onTest,
      onOpenAdvanced
    }) {
      const home = t.home;
      const readyCount = readySourceCount(state, draft);
      const integrated = state.integration.fullyIntegrated;
      const noSources = readyCount === 0;
      const ready = integrated && !noSources;
      return /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-tab-body" }, /* @__PURE__ */ (0, import_react49.createElement)("section", { className: `es-hero${ready ? " is-ready" : " is-pending"}`, "aria-labelledby": "es-home-title" }, /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-hero-top" }, /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-hero-icon", "aria-hidden": "true" }, ready ? /* @__PURE__ */ (0, import_react49.createElement)(CircleCheck, { size: 26 }) : /* @__PURE__ */ (0, import_react49.createElement)(Sparkles, { size: 26 })), /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-hero-copy" }, /* @__PURE__ */ (0, import_react49.createElement)("h2", { id: "es-home-title", className: "es-hero-title" }, noSources ? home.noSourcesTitle : ready ? home.readyTitle : home.almostTitle), /* @__PURE__ */ (0, import_react49.createElement)("p", { className: "es-hero-desc" }, noSources ? home.noSourcesDesc : ready ? home.readyDesc : home.almostDesc))), /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-hero-actions" }, noSources ? /* @__PURE__ */ (0, import_react49.createElement)(Button, { variant: "primary", size: "lg", onClick: onOpenAdvanced }, home.goAdvanced) : /* @__PURE__ */ (0, import_react49.createElement)(import_react49.Fragment, null, !integrated ? /* @__PURE__ */ (0, import_react49.createElement)(Button, { variant: "primary", size: "lg", disabled: providerBusy, onClick: onConnect }, providerBusy ? /* @__PURE__ */ (0, import_react49.createElement)(LoaderCircle, { size: 18, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react49.createElement)(Sparkles, { size: 18, "aria-hidden": "true" }), providerBusy ? home.connecting : home.connect) : null, /* @__PURE__ */ (0, import_react49.createElement)(
        Button,
        {
          variant: integrated ? "primary" : "outline",
          size: "lg",
          disabled: quickTesting,
          onClick: onTest
        },
        quickTesting ? /* @__PURE__ */ (0, import_react49.createElement)(LoaderCircle, { size: 18, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react49.createElement)(Search, { size: 18, "aria-hidden": "true" }),
        quickTesting ? home.testing : home.test
      ))), /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-hero-status", role: "status", "aria-live": "polite" }, /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-status-item" }, /* @__PURE__ */ (0, import_react49.createElement)(Earth, { size: 17, "aria-hidden": "true" }), home.status.sources(readyCount)), /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-status-item" }, integrated ? /* @__PURE__ */ (0, import_react49.createElement)(CircleCheck, { size: 17, "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react49.createElement)(Clock3, { size: 17, "aria-hidden": "true" }), integrated ? home.status.connected : home.status.pending), /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-status-item" }, /* @__PURE__ */ (0, import_react49.createElement)(Sparkles, { size: 17, "aria-hidden": "true" }), home.status.free))), /* @__PURE__ */ (0, import_react49.createElement)(Card, { title: home.strategyTitle, desc: home.strategyDesc }, /* @__PURE__ */ (0, import_react49.createElement)("ul", { className: "es-strategy-list" }, home.strategies.map((item, index) => {
        const Icon2 = STRATEGY_ICONS[index] ?? Sparkles;
        return /* @__PURE__ */ (0, import_react49.createElement)("li", { key: item.title, className: "es-strategy-item" }, /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-strategy-icon", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react49.createElement)(Icon2, { size: 20 })), /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-strategy-copy" }, /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-strategy-title" }, item.title), /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-strategy-desc" }, item.desc)));
      })), /* @__PURE__ */ (0, import_react49.createElement)("div", { className: "es-home-foot" }, /* @__PURE__ */ (0, import_react49.createElement)("span", { className: "es-home-note" }, home.footnote))));
    }

    // src/client/tabs/AdvancedTab.tsx
    var import_react56 = require("react");

    // src/client/tabs/StrategySection.tsx
    var import_react50 = require("react");
    function engineName(engine, lang, fallback) {
      if (!engine) return fallback;
      return lang === "zh" ? engine.labelZh || engine.label : engine.label;
    }
    function StrategySection({ lang, t, draft, patchDraft, engines }) {
      const s = t.strategy;
      const enginesById = new Map(engines.map((engine) => [engine.id, engine]));
      const enabled = new Set(draft.enabledEngines);
      const singleOptions = draft.enabledEngines.map((id3) => ({
        value: id3,
        label: engineName(enginesById.get(id3), lang, id3)
      }));
      const singleValue = draft.provider !== "auto" && draft.provider !== "multi" && enabled.has(draft.provider) ? draft.provider : draft.enabledEngines[0] ?? "";
      const modeValue = draft.provider === "auto" ? "auto" : draft.provider === "multi" ? "multi" : "single";
      const moveOrder = (id3, direction) => {
        const order = [...draft.fallbackOrder];
        const index = order.indexOf(id3);
        const target = index + direction;
        if (index < 0 || target < 0 || target >= order.length) return;
        [order[index], order[target]] = [order[target], order[index]];
        patchDraft({ fallbackOrder: order });
      };
      return /* @__PURE__ */ (0, import_react50.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react50.createElement)("p", { className: "es-section-lead" }, s.desc), /* @__PURE__ */ (0, import_react50.createElement)(
        RadioCards,
        {
          ariaLabel: s.modeLabel ?? t.sections.strategy,
          value: modeValue,
          onValueChange: (next) => patchDraft({
            provider: next === "single" ? singleValue || "auto" : next
          }),
          options: [
            { value: "auto", title: s.auto, desc: s.autoDesc, icon: /* @__PURE__ */ (0, import_react50.createElement)(Sparkles, { size: 20 }) },
            { value: "multi", title: s.multi, desc: s.multiDesc, icon: /* @__PURE__ */ (0, import_react50.createElement)(Layers, { size: 20 }) },
            { value: "single", title: s.single, desc: s.singleDesc, icon: /* @__PURE__ */ (0, import_react50.createElement)(Search, { size: 20 }) }
          ]
        }
      ), modeValue === "single" ? /* @__PURE__ */ (0, import_react50.createElement)("div", { className: "es-inline-setting" }, /* @__PURE__ */ (0, import_react50.createElement)("span", { className: "es-inline-label" }, s.singleLabel), /* @__PURE__ */ (0, import_react50.createElement)(
        SettingSelect,
        {
          value: singleValue,
          onChange: (value) => patchDraft({ provider: value }),
          options: singleOptions,
          ariaLabel: s.singleLabel,
          disabled: singleOptions.length === 0
        }
      )) : null, /* @__PURE__ */ (0, import_react50.createElement)(Section, { title: s.fallbackTitle, summary: s.fallbackCount(draft.fallbackOrder.length) }, /* @__PURE__ */ (0, import_react50.createElement)("p", { className: "es-section-lead" }, s.fallbackDesc), /* @__PURE__ */ (0, import_react50.createElement)("p", { className: "es-hint es-hint--block" }, s.fallbackHint), /* @__PURE__ */ (0, import_react50.createElement)("ol", { className: "es-order-list" }, draft.fallbackOrder.map((id3, index) => {
        const on = enabled.has(id3);
        return /* @__PURE__ */ (0, import_react50.createElement)("li", { key: id3, className: `es-order-row${on ? "" : " is-off"}` }, /* @__PURE__ */ (0, import_react50.createElement)("span", { className: "es-order-index" }, index + 1), /* @__PURE__ */ (0, import_react50.createElement)("span", { className: "es-order-name" }, engineName(enginesById.get(id3), lang, id3)), !on ? /* @__PURE__ */ (0, import_react50.createElement)("span", { className: "es-order-disabled" }, s.disabled) : null, /* @__PURE__ */ (0, import_react50.createElement)("span", { className: "es-order-actions" }, /* @__PURE__ */ (0, import_react50.createElement)(
          Button,
          {
            variant: "ghost",
            size: "icon",
            "aria-label": `${s.moveUp} ${engineName(enginesById.get(id3), lang, id3)}`,
            disabled: index === 0,
            onClick: () => moveOrder(id3, -1)
          },
          /* @__PURE__ */ (0, import_react50.createElement)(ChevronUp, { size: 18, "aria-hidden": "true" })
        ), /* @__PURE__ */ (0, import_react50.createElement)(
          Button,
          {
            variant: "ghost",
            size: "icon",
            "aria-label": `${s.moveDown} ${engineName(enginesById.get(id3), lang, id3)}`,
            disabled: index === draft.fallbackOrder.length - 1,
            onClick: () => moveOrder(id3, 1)
          },
          /* @__PURE__ */ (0, import_react50.createElement)(ChevronDown, { size: 18, "aria-hidden": "true" })
        )));
      }))));
    }

    // src/client/tabs/SourcesSection.tsx
    var import_react51 = require("react");
    var GROUP_ORDER = ["general", "ai", "cn", "local"];
    var GROUP_LABELS = {
      general: { zh: "\u901A\u7528\u641C\u7D22", en: "General search" },
      ai: { zh: "AI \u641C\u7D22", en: "AI search" },
      cn: { zh: "\u4E2D\u6587\u7F51\u9875", en: "Chinese pages" },
      local: { zh: "\u672C\u673A\u5DE5\u5177", en: "Local tools" }
    };
    function engineLabel(engine, lang) {
      return lang === "zh" ? engine.labelZh || engine.label : engine.label;
    }
    function engineDesc(engine, lang) {
      return lang === "zh" ? engine.desc : engine.descEn || engine.desc;
    }
    function needsSetup(engine, draft) {
      if (engine.id === "degoog") return (draft.degoogInstances ?? []).length === 0;
      if (engine.id === "searxng") return (draft.searxngInstances ?? []).length === 0;
      return false;
    }
    function SourcesSection({
      lang,
      t,
      state,
      draft,
      patchDraft,
      tests,
      testing,
      testSummary,
      onTest
    }) {
      const s = t.sources;
      const enabled = new Set(draft.enabledEngines);
      const defaults = new Set(state.defaults.enabledEngines);
      const enabledCount = draft.enabledEngines.length;
      const toggleEngine = (id3) => {
        const next = enabled.has(id3) ? draft.enabledEngines.filter((item) => item !== id3) : [...draft.enabledEngines, id3];
        const patch = { enabledEngines: next };
        if (enabled.has(id3) && draft.provider === id3) patch.provider = "auto";
        patchDraft(patch);
      };
      const renderEngine = (engine) => {
        const on = enabled.has(engine.id);
        const result = tests[engine.id];
        const pending = result === "pending";
        const setupMissing = needsSetup(engine, draft);
        const setupHint = engine.setup === "cli" ? s.cliHint : setupMissing ? s.instanceHint : "";
        return /* @__PURE__ */ (0, import_react51.createElement)("article", { key: engine.id, className: `es-source${on ? " is-on" : ""}` }, /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-source-main" }, /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-source-head" }, /* @__PURE__ */ (0, import_react51.createElement)("span", { className: "es-source-name" }, engineLabel(engine, lang)), defaults.has(engine.id) ? /* @__PURE__ */ (0, import_react51.createElement)(Badge, { tone: "brand" }, s.defaultBadge) : null, setupMissing ? /* @__PURE__ */ (0, import_react51.createElement)(Badge, { tone: "warn" }, s.unconfiguredBadge) : null, engine.cooling ? /* @__PURE__ */ (0, import_react51.createElement)(Badge, { tone: "warn", icon: /* @__PURE__ */ (0, import_react51.createElement)(Clock3, { size: 14, "aria-hidden": "true" }) }, s.cooling(Math.max(1, Math.ceil((engine.remainingMs ?? 0) / 1e3)))) : null), /* @__PURE__ */ (0, import_react51.createElement)("p", { className: "es-source-desc" }, engineDesc(engine, lang)), setupHint ? /* @__PURE__ */ (0, import_react51.createElement)("p", { className: "es-source-hint" }, setupHint) : null, result && result !== "pending" ? /* @__PURE__ */ (0, import_react51.createElement)("p", { className: `es-test-result ${result.ok ? "is-ok" : "is-fail"}`, role: "status" }, result.ok ? s.testOk(result.count ?? 0, result.ms ?? 0) : `${s.testFail}${result.error ? ` \xB7 ${result.error}` : ""}`) : null), /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-source-side" }, /* @__PURE__ */ (0, import_react51.createElement)(
          Switch3,
          {
            checked: on,
            onCheckedChange: () => toggleEngine(engine.id),
            label: on ? s.turnOff(engineLabel(engine, lang)) : s.turnOn(engineLabel(engine, lang))
          }
        ), /* @__PURE__ */ (0, import_react51.createElement)(
          Button,
          {
            variant: "ghost",
            size: "md",
            disabled: testing,
            "aria-label": `${s.test} ${engineLabel(engine, lang)}`,
            onClick: () => onTest([engine.id])
          },
          pending ? /* @__PURE__ */ (0, import_react51.createElement)(LoaderCircle, { size: 16, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react51.createElement)(Earth, { size: 16, "aria-hidden": "true" }),
          pending ? s.testing : s.test
        )));
      };
      return /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react51.createElement)("p", { className: "es-section-lead" }, s.desc), /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-section-toolbar" }, /* @__PURE__ */ (0, import_react51.createElement)("span", { className: "es-toolbar-count" }, s.enabledCount(enabledCount, state.engines.length)), /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-toolbar-actions" }, testSummary ? /* @__PURE__ */ (0, import_react51.createElement)(Badge, { tone: "success" }, testSummary) : null, /* @__PURE__ */ (0, import_react51.createElement)(
        Button,
        {
          variant: "secondary",
          size: "md",
          disabled: testing || enabledCount === 0,
          onClick: () => onTest(draft.enabledEngines)
        },
        testing ? /* @__PURE__ */ (0, import_react51.createElement)(LoaderCircle, { size: 16, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react51.createElement)(Earth, { size: 16, "aria-hidden": "true" }),
        testing ? s.testAllBusy : s.testAll
      ))), enabledCount === 0 ? /* @__PURE__ */ (0, import_react51.createElement)("p", { className: "es-inline-warning", role: "alert" }, t.noEnabled) : null, /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-source-groups" }, GROUP_ORDER.map((group) => {
        const engines = state.engines.filter((engine) => engine.group === group);
        if (engines.length === 0) return null;
        const labels = GROUP_LABELS[group];
        return /* @__PURE__ */ (0, import_react51.createElement)("div", { key: group, className: "es-source-group" }, /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-group-label" }, labels[lang]), /* @__PURE__ */ (0, import_react51.createElement)("div", { className: "es-source-grid" }, engines.map(renderEngine)));
      })));
    }

    // src/client/tabs/ToolsSection.tsx
    var import_react52 = require("react");
    function stateLabel(t, value) {
      if (value === "integrated") return t.integration.integrated;
      if (value === "native") return t.integration.native;
      if (value === "native-auto") return t.integration.nativeAuto;
      return t.integration.external;
    }
    function ToolsSection({
      t,
      state,
      draft,
      patchDraft,
      providerBusy,
      onProvider
    }) {
      const disabled = new Set(draft.disabledTools);
      const toggleTool = (id3) => {
        patchDraft({
          disabledTools: disabled.has(id3) ? draft.disabledTools.filter((item) => item !== id3) : [...draft.disabledTools, id3]
        });
      };
      const enabledTools = state.tools.filter(({ id: id3 }) => !disabled.has(id3)).length;
      const rows = [
        { kind: "search", label: t.integration.search, value: state.integration.searchState, integrated: state.integration.searchIntegrated },
        { kind: "fetch", label: t.integration.fetch, value: state.integration.fetchState, integrated: state.integration.fetchIntegrated }
      ];
      return /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react52.createElement)("section", { className: "es-panel", "aria-label": t.integration.note }, /* @__PURE__ */ (0, import_react52.createElement)("p", { className: "es-section-lead" }, t.integration.note), /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-integration-list" }, rows.map((row) => /* @__PURE__ */ (0, import_react52.createElement)("div", { key: row.kind, className: "es-integration-row" }, /* @__PURE__ */ (0, import_react52.createElement)("span", { className: `es-integration-icon${row.integrated ? " is-on" : ""}`, "aria-hidden": "true" }, row.integrated ? /* @__PURE__ */ (0, import_react52.createElement)(PlugZap, { size: 20 }) : /* @__PURE__ */ (0, import_react52.createElement)(Unplug, { size: 20 })), /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-integration-main" }, /* @__PURE__ */ (0, import_react52.createElement)("span", { className: "es-integration-name" }, row.label), /* @__PURE__ */ (0, import_react52.createElement)(Badge, { tone: row.integrated ? "success" : row.value === "native" || row.value === "native-auto" ? "neutral" : "warn" }, stateLabel(t, row.value))), /* @__PURE__ */ (0, import_react52.createElement)(
        Button,
        {
          variant: "outline",
          size: "md",
          disabled: providerBusy,
          onClick: () => onProvider(row.kind, row.integrated ? "native" : "easy-search")
        },
        /* @__PURE__ */ (0, import_react52.createElement)(Link2, { size: 16, "aria-hidden": "true" }),
        row.integrated ? t.integration.restore : t.integration.connect
      ))))), /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-subsection" }, /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-subsection-head" }, /* @__PURE__ */ (0, import_react52.createElement)("div", null, /* @__PURE__ */ (0, import_react52.createElement)("h3", { className: "es-subsection-title" }, t.tools.capabilitiesTitle), /* @__PURE__ */ (0, import_react52.createElement)("p", { className: "es-section-lead" }, t.tools.desc)), /* @__PURE__ */ (0, import_react52.createElement)("span", { className: "es-toolbar-count" }, t.tools.enabledCount(enabledTools, state.tools.length))), /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-tool-grid" }, state.tools.map(({ id: id3 }) => {
        const meta = t.toolCopy[id3] ?? { name: id3, desc: "" };
        const on = !disabled.has(id3);
        return /* @__PURE__ */ (0, import_react52.createElement)("article", { key: id3, className: `es-tool${on ? " is-on" : ""}` }, /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-tool-main" }, /* @__PURE__ */ (0, import_react52.createElement)("span", { className: "es-tool-name" }, meta.name), /* @__PURE__ */ (0, import_react52.createElement)("p", { className: "es-tool-desc" }, meta.desc)), /* @__PURE__ */ (0, import_react52.createElement)(
          Switch3,
          {
            checked: on,
            onCheckedChange: () => toggleTool(id3),
            label: on ? t.tools.turnOff(meta.name) : t.tools.turnOn(meta.name)
          }
        ));
      }))), /* @__PURE__ */ (0, import_react52.createElement)("section", { className: "es-setting-row es-panel" }, /* @__PURE__ */ (0, import_react52.createElement)("span", { className: "es-setting-icon", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react52.createElement)(Boxes, { size: 20 })), /* @__PURE__ */ (0, import_react52.createElement)("div", { className: "es-setting-copy" }, /* @__PURE__ */ (0, import_react52.createElement)("span", { className: "es-setting-title" }, t.tools.toolboxTitle), /* @__PURE__ */ (0, import_react52.createElement)("p", { className: "es-setting-desc" }, t.tools.toolboxDesc), /* @__PURE__ */ (0, import_react52.createElement)("p", { className: `es-setting-state${draft.toolbox ? " is-on" : ""}` }, draft.toolbox ? t.tools.toolboxActive : t.tools.toolboxInactive)), /* @__PURE__ */ (0, import_react52.createElement)(
        Switch3,
        {
          checked: draft.toolbox,
          onCheckedChange: (next) => patchDraft({ toolbox: next }),
          label: t.tools.toolboxTitle
        }
      )));
    }

    // src/client/tabs/DailySection.tsx
    var import_react53 = require("react");
    function DailySection({ t, draft, patchDraft }) {
      const d = t.daily;
      return /* @__PURE__ */ (0, import_react53.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react53.createElement)("p", { className: "es-section-lead" }, d.desc), /* @__PURE__ */ (0, import_react53.createElement)("div", { className: "es-grid es-grid--3" }, /* @__PURE__ */ (0, import_react53.createElement)(
        SelectField,
        {
          label: d.safeSearch,
          value: draft.safeSearch,
          onChange: (value) => patchDraft({ safeSearch: value }),
          options: [
            { value: "off", label: d.safeOff },
            { value: "moderate", label: d.safeModerate },
            { value: "strict", label: d.safeStrict }
          ]
        }
      ), /* @__PURE__ */ (0, import_react53.createElement)(
        SelectField,
        {
          label: d.lang,
          value: draft.lang,
          onChange: (value) => patchDraft({ lang: value }),
          options: [
            { value: "zh", label: d.langZh },
            { value: "en", label: d.langEn },
            { value: "ja", label: d.langJa },
            { value: "de", label: d.langDe },
            { value: "fr", label: d.langFr },
            { value: "es", label: d.langEs },
            { value: "ru", label: d.langRu },
            { value: "ko", label: d.langKo }
          ]
        }
      ), /* @__PURE__ */ (0, import_react53.createElement)(
        SelectField,
        {
          label: d.uiLang,
          value: draft.uiLang,
          onChange: (value) => patchDraft({ uiLang: value }),
          options: [
            { value: "", label: d.uiAuto },
            { value: "zh", label: d.langZh },
            { value: "en", label: d.langEn }
          ]
        }
      )));
    }

    // src/client/tabs/WebSection.tsx
    var import_react54 = require("react");
    function SwitchRow({
      icon,
      title,
      desc,
      checked,
      onChange,
      disabled = false,
      children
    }) {
      return /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-setting-row" }, /* @__PURE__ */ (0, import_react54.createElement)("span", { className: "es-setting-icon", "aria-hidden": "true" }, icon), /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-setting-copy" }, /* @__PURE__ */ (0, import_react54.createElement)("span", { className: "es-setting-title" }, title), /* @__PURE__ */ (0, import_react54.createElement)("p", { className: "es-setting-desc" }, desc), children), /* @__PURE__ */ (0, import_react54.createElement)(Switch3, { checked, onCheckedChange: onChange, label: title, disabled }));
    }
    function WebSection({ t, state, draft, patchDraft, clearing, onClearCache }) {
      const w = t.web;
      const disabled = !state.writable;
      return /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react54.createElement)("p", { className: "es-section-lead" }, w.desc), /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-panel es-divided" }, /* @__PURE__ */ (0, import_react54.createElement)(
        SwitchRow,
        {
          icon: /* @__PURE__ */ (0, import_react54.createElement)(Monitor, { size: 20 }),
          title: w.browserFetch,
          desc: w.browserFetchDesc,
          checked: draft.browserFetch,
          onChange: (next) => patchDraft({ browserFetch: next }),
          disabled
        }
      ), /* @__PURE__ */ (0, import_react54.createElement)(
        SwitchRow,
        {
          icon: /* @__PURE__ */ (0, import_react54.createElement)(ShieldCheck, { size: 20 }),
          title: w.parallelFetch,
          desc: w.parallelFetchDesc,
          checked: draft.parallelFetch === "keyless",
          onChange: (next) => patchDraft({ parallelFetch: next ? "keyless" : "off" }),
          disabled
        }
      ), /* @__PURE__ */ (0, import_react54.createElement)(
        SwitchRow,
        {
          icon: /* @__PURE__ */ (0, import_react54.createElement)(FileText, { size: 20 }),
          title: w.extract,
          desc: w.extractDesc,
          checked: draft.extract === "simple",
          onChange: (next) => patchDraft({ extract: next ? "simple" : "off" }),
          disabled
        }
      ), /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-setting-row" }, /* @__PURE__ */ (0, import_react54.createElement)("span", { className: "es-setting-icon", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react54.createElement)(Database, { size: 20 })), /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-setting-copy" }, /* @__PURE__ */ (0, import_react54.createElement)("span", { className: "es-setting-title" }, w.cacheEnable), /* @__PURE__ */ (0, import_react54.createElement)("p", { className: "es-setting-desc" }, w.cacheDesc), /* @__PURE__ */ (0, import_react54.createElement)("div", { className: "es-cache-line" }, /* @__PURE__ */ (0, import_react54.createElement)("span", null, w.cacheSize(state.cacheSize)), /* @__PURE__ */ (0, import_react54.createElement)(
        Button,
        {
          variant: "outline",
          size: "md",
          disabled: clearing || state.cacheSize === 0,
          onClick: onClearCache
        },
        clearing ? /* @__PURE__ */ (0, import_react54.createElement)(LoaderCircle, { size: 16, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react54.createElement)(Trash2, { size: 16, "aria-hidden": "true" }),
        w.clearCache
      ))), /* @__PURE__ */ (0, import_react54.createElement)(
        Switch3,
        {
          checked: draft.cache,
          onCheckedChange: (next) => patchDraft({ cache: next }),
          label: w.cacheEnable,
          disabled
        }
      ))));
    }

    // src/client/tabs/ExpertSection.tsx
    var import_react55 = require("react");
    function ExpertSection({ t, state, draft, patchDraft }) {
      const e = t.expert;
      const disabled = !state.writable;
      const marketOptions = [
        { value: "", label: e.marketAuto },
        ...["zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "ru-RU"].map((value) => ({ value, label: value }))
      ];
      const promptOptions = [
        { value: "en", label: e.promptEn },
        { value: "zh", label: e.promptZh }
      ];
      return /* @__PURE__ */ (0, import_react55.createElement)("div", { className: "es-stack" }, /* @__PURE__ */ (0, import_react55.createElement)("p", { className: "es-section-lead" }, e.desc), /* @__PURE__ */ (0, import_react55.createElement)(Section, { title: e.performanceTitle, icon: /* @__PURE__ */ (0, import_react55.createElement)(Gauge, { size: 19 }) }, /* @__PURE__ */ (0, import_react55.createElement)("p", { className: "es-section-lead" }, e.performanceDesc), /* @__PURE__ */ (0, import_react55.createElement)("div", { className: "es-grid es-grid--2" }, /* @__PURE__ */ (0, import_react55.createElement)(
        NumberInput,
        {
          label: e.maxEngines,
          hint: e.maxEnginesHint,
          value: draft.multiMaxEngines,
          onChange: (value) => patchDraft({ multiMaxEngines: value }),
          min: 1,
          max: 18,
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        NumberInput,
        {
          label: e.minSources,
          hint: e.minSourcesHint,
          value: draft.multiMinSources,
          onChange: (value) => patchDraft({ multiMinSources: value }),
          min: 1,
          max: 10,
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        NumberInput,
        {
          label: e.maxResults,
          hint: e.maxResultsHint,
          value: draft.multiMaxResults,
          onChange: (value) => patchDraft({ multiMaxResults: value }),
          min: 1,
          max: 100,
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        NumberInput,
        {
          label: e.budgetMs,
          hint: e.budgetMsHint,
          value: draft.searchBudgetMs,
          onChange: (value) => patchDraft({ searchBudgetMs: value }),
          min: 1e3,
          max: 12e4,
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        NumberInput,
        {
          label: e.cacheTtl,
          hint: e.cacheTtlHint,
          value: draft.cacheTtl,
          onChange: (value) => patchDraft({ cacheTtl: value }),
          min: 0,
          max: 60,
          disabled
        }
      ))), /* @__PURE__ */ (0, import_react55.createElement)(Section, { title: e.networkTitle, icon: /* @__PURE__ */ (0, import_react55.createElement)(Network, { size: 19 }) }, /* @__PURE__ */ (0, import_react55.createElement)("p", { className: "es-section-lead" }, e.networkDesc), /* @__PURE__ */ (0, import_react55.createElement)("div", { className: "es-grid es-grid--2" }, /* @__PURE__ */ (0, import_react55.createElement)(
        ListInput,
        {
          label: e.searxng,
          hint: e.instancesHint,
          value: draft.searxngInstances ?? [],
          onChange: (value) => patchDraft({ searxngInstances: value }),
          placeholder: "https://searx.example",
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        ListInput,
        {
          label: e.degoog,
          hint: e.instancesHint,
          value: draft.degoogInstances ?? [],
          onChange: (value) => patchDraft({ degoogInstances: value }),
          placeholder: "https://degoog.example",
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        ListInput,
        {
          label: e.blocked,
          hint: e.blockedHint,
          value: draft.blockedDomains ?? [],
          onChange: (value) => patchDraft({ blockedDomains: value }),
          placeholder: "spam.example, contentfarm.example",
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        TextInput,
        {
          label: e.proxy,
          value: draft.searchProxy,
          onChange: (value) => patchDraft({ searchProxy: value.trim() }),
          placeholder: e.proxyPlaceholder,
          spellCheck: false,
          autoComplete: "off",
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        TextInput,
        {
          label: e.browserPath,
          value: draft.browserPath,
          onChange: (value) => patchDraft({ browserPath: value.trim() }),
          placeholder: e.browserPathPlaceholder,
          spellCheck: false,
          autoComplete: "off",
          disabled
        }
      ))), /* @__PURE__ */ (0, import_react55.createElement)(Section, { title: e.regionalTitle, icon: /* @__PURE__ */ (0, import_react55.createElement)(Languages, { size: 19 }) }, /* @__PURE__ */ (0, import_react55.createElement)("p", { className: "es-section-lead" }, e.regionalDesc), /* @__PURE__ */ (0, import_react55.createElement)("div", { className: "es-grid es-grid--2" }, /* @__PURE__ */ (0, import_react55.createElement)(
        SelectField,
        {
          label: e.bingMarket,
          value: draft.bingMarket,
          onChange: (value) => patchDraft({ bingMarket: value }),
          options: marketOptions,
          disabled
        }
      ), /* @__PURE__ */ (0, import_react55.createElement)(
        SelectField,
        {
          label: e.promptLanguage,
          value: draft.promptLanguage,
          onChange: (value) => patchDraft({ promptLanguage: value }),
          options: promptOptions,
          disabled
        }
      ))));
    }

    // src/client/tabs/AdvancedTab.tsx
    function strategySummary(t, provider) {
      if (provider === "auto") return t.strategy.auto;
      if (provider === "multi") return t.strategy.multi;
      return t.strategy.single;
    }
    function safeSummary(t, value) {
      if (value === "moderate") return t.daily.safeModerate;
      if (value === "strict") return t.daily.safeStrict;
      return t.daily.safeOff;
    }
    function AdvancedTab({
      lang,
      t,
      state,
      draft,
      patchDraft,
      tests,
      testing,
      testSummary,
      onTest,
      providerBusy,
      onProvider,
      clearing,
      onClearCache,
      saving,
      resetArmed,
      onReset,
      onCancelReset
    }) {
      const enabledTools = state.tools.filter(({ id: id3 }) => !draft.disabledTools.includes(id3)).length;
      const toolSummary = `${t.tools.enabledCount(enabledTools, state.tools.length)}${state.integration.fullyIntegrated ? ` \xB7 ${t.integration.integrated}` : ""}`;
      const webSummary = `${draft.browserFetch ? t.web.browserFetch : t.integration.native} \xB7 ${draft.cache ? t.web.cacheEnable : t.daily.safeOff}`;
      const dailySummary = `${safeSummary(t, draft.safeSearch)} \xB7 ${draft.uiLang === "en" ? t.daily.langEn : draft.uiLang === "zh" ? t.daily.langZh : t.daily.uiAuto}`;
      return /* @__PURE__ */ (0, import_react56.createElement)("div", { className: "es-tab-body" }, /* @__PURE__ */ (0, import_react56.createElement)("p", { className: "es-tab-lead" }, t.advanced.desc), /* @__PURE__ */ (0, import_react56.createElement)("div", { className: "es-sections" }, /* @__PURE__ */ (0, import_react56.createElement)(
        Section,
        {
          title: t.sections.strategy,
          summary: strategySummary(t, draft.provider),
          icon: /* @__PURE__ */ (0, import_react56.createElement)(SlidersHorizontal, { size: 20 })
        },
        /* @__PURE__ */ (0, import_react56.createElement)(
          StrategySection,
          {
            lang,
            t,
            draft,
            patchDraft,
            engines: state.engines
          }
        )
      ), /* @__PURE__ */ (0, import_react56.createElement)(
        Section,
        {
          title: t.sections.sources,
          summary: t.sources.enabledCount(draft.enabledEngines.length, state.engines.length),
          icon: /* @__PURE__ */ (0, import_react56.createElement)(Earth, { size: 20 })
        },
        /* @__PURE__ */ (0, import_react56.createElement)(
          SourcesSection,
          {
            lang,
            t,
            state,
            draft,
            patchDraft,
            tests,
            testing,
            testSummary,
            onTest
          }
        )
      ), /* @__PURE__ */ (0, import_react56.createElement)(Section, { title: t.sections.tools, summary: toolSummary, icon: /* @__PURE__ */ (0, import_react56.createElement)(Wrench, { size: 20 }) }, /* @__PURE__ */ (0, import_react56.createElement)(
        ToolsSection,
        {
          lang,
          t,
          state,
          draft,
          patchDraft,
          providerBusy,
          onProvider
        }
      )), /* @__PURE__ */ (0, import_react56.createElement)(Section, { title: t.sections.daily, summary: dailySummary, icon: /* @__PURE__ */ (0, import_react56.createElement)(Languages, { size: 20 }) }, /* @__PURE__ */ (0, import_react56.createElement)(DailySection, { t, draft, patchDraft })), /* @__PURE__ */ (0, import_react56.createElement)(Section, { title: t.sections.web, summary: webSummary, icon: /* @__PURE__ */ (0, import_react56.createElement)(FileText, { size: 20 }) }, /* @__PURE__ */ (0, import_react56.createElement)(
        WebSection,
        {
          t,
          state,
          draft,
          patchDraft,
          clearing,
          onClearCache
        }
      )), /* @__PURE__ */ (0, import_react56.createElement)(Section, { title: t.sections.expert, icon: /* @__PURE__ */ (0, import_react56.createElement)(Settings2, { size: 20 }) }, /* @__PURE__ */ (0, import_react56.createElement)(ExpertSection, { t, state, draft, patchDraft }))), /* @__PURE__ */ (0, import_react56.createElement)("section", { className: "es-panel es-reset-panel", "aria-labelledby": "es-reset-title" }, /* @__PURE__ */ (0, import_react56.createElement)("div", { className: "es-reset-copy" }, /* @__PURE__ */ (0, import_react56.createElement)("h3", { id: "es-reset-title", className: "es-reset-title" }, t.advanced.resetTitle), /* @__PURE__ */ (0, import_react56.createElement)("p", { className: "es-reset-desc" }, t.advanced.resetDesc)), /* @__PURE__ */ (0, import_react56.createElement)("div", { className: "es-reset-actions" }, resetArmed ? /* @__PURE__ */ (0, import_react56.createElement)(import_react56.Fragment, null, /* @__PURE__ */ (0, import_react56.createElement)(Button, { variant: "outline", size: "md", disabled: saving, onClick: onCancelReset }, t.advanced.resetCancel), /* @__PURE__ */ (0, import_react56.createElement)(Button, { variant: "primary", size: "md", disabled: saving, onClick: onReset }, t.advanced.resetConfirm)) : /* @__PURE__ */ (0, import_react56.createElement)(Button, { variant: "outline", size: "md", disabled: saving || !state.writable, onClick: onReset }, /* @__PURE__ */ (0, import_react56.createElement)(RefreshCw, { size: 16, "aria-hidden": "true" }), t.advanced.resetButton))));
    }

    // src/client/bridge.ts
    function bridgeUrl(path) {
      return new URL(`api/easy-search/${path}`, document.baseURI);
    }
    async function call(path, init) {
      const response = await fetch(bridgeUrl(path), {
        credentials: "same-origin",
        cache: "no-store",
        ...init,
        headers: {
          accept: "application/json",
          ...init?.body ? { "content-type": "application/json" } : {},
          ...init?.headers ?? {}
        }
      });
      const text = await response.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        throw new Error(`HTTP ${response.status}: response was not JSON`);
      }
      if (!response.ok || data?.ok === false) {
        throw new Error(data?.message || `HTTP ${response.status}`);
      }
      return data?.value;
    }
    function post(path, body, signal) {
      return call(path, { method: "POST", body: JSON.stringify(body), signal });
    }
    function fetchState(signal) {
      return call("state", { signal });
    }
    function saveSettings(patch, expectedRevision) {
      return post("save", { patch, expectedRevision });
    }
    function resetSettings(expectedRevision) {
      return post("reset", { expectedRevision });
    }
    function setWebProvider(payload) {
      return post("web-provider", payload);
    }
    function runEngineTest(payload) {
      return post("test", payload, AbortSignal.timeout(9e4));
    }
    function clearCache() {
      return post("cache/clear", {});
    }
    function diffSettings(saved, draft) {
      const patch = {};
      for (const key of Object.keys(draft)) {
        if (JSON.stringify(saved[key]) !== JSON.stringify(draft[key])) patch[key] = draft[key];
      }
      return patch;
    }

    // src/client/copy.ts
    var COPY = {
      zh: {
        brand: "\u5C0F\u6D0B Easy Search",
        tagline: "\u641C\u7F51\u9875\u3001\u8BFB\u6B63\u6587\u3001\u67E5\u8D44\u6599\uFF0C\u88C5\u597D\u5C31\u80FD\u7528\u3002",
        version: (v) => `v${v}`,
        tabs: { home: "\u5F00\u59CB\u4F7F\u7528", advanced: "\u9AD8\u7EA7\u8BBE\u7F6E" },
        close: "\u5173\u95ED",
        save: "\u4FDD\u5B58\u8BBE\u7F6E",
        saving: "\u6B63\u5728\u4FDD\u5B58\u2026",
        discard: "\u64A4\u9500\u66F4\u6539",
        discardDone: "\u5DF2\u64A4\u9500\u672A\u4FDD\u5B58\u7684\u66F4\u6539",
        unsaved: "\u6709\u4FEE\u6539\u8FD8\u6CA1\u4FDD\u5B58",
        readOnly: "\u5F53\u524D\u914D\u7F6E\u53EA\u80FD\u67E5\u770B\uFF0C\u65E0\u6CD5\u4FEE\u6539",
        loading: "\u6B63\u5728\u51C6\u5907\u641C\u7D22\u8BBE\u7F6E\u2026",
        loadError: "\u6682\u65F6\u8BFB\u4E0D\u5230\u8BBE\u7F6E\uFF0C\u8BF7\u91CD\u8BD5",
        retry: "\u91CD\u8BD5",
        saveSuccess: "\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\uFF0C\u9A6C\u4E0A\u751F\u6548",
        saveError: "\u4FDD\u5B58\u6CA1\u6709\u6210\u529F",
        resetSuccess: "\u5DF2\u7ECF\u6062\u590D\u5230\u521D\u59CB\u8BBE\u7F6E",
        resetError: "\u6062\u590D\u521D\u59CB\u8BBE\u7F6E\u6CA1\u6709\u6210\u529F",
        providerSuccess: "\u8FDE\u63A5\u65B9\u5F0F\u5DF2\u7ECF\u66F4\u65B0",
        connectSuccess: "\u5DF2\u7ECF\u63A5\u901A\uFF0C\u4E4B\u540E\u7167\u5E38\u63D0\u95EE\u5C31\u53EF\u4EE5\u3002",
        providerError: "\u63A5\u901A\u6CA1\u6709\u6210\u529F\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",
        testError: "\u6D4B\u8BD5\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",
        cacheCleared: "\u5DF2\u7ECF\u6E05\u7A7A\u4FDD\u5B58\u7684\u7F51\u9875",
        cacheError: "\u6E05\u7A7A\u7F51\u9875\u6CA1\u6709\u6210\u529F",
        noEnabled: "\u81F3\u5C11\u8981\u4FDD\u7559\u4E00\u4E2A\u641C\u7D22\u6765\u6E90\u3002",
        home: {
          readyTitle: "\u5DF2\u7ECF\u51C6\u5907\u597D\u4E86\uFF0C\u76F4\u63A5\u63D0\u95EE\u5C31\u884C",
          readyDesc: "\u9700\u8981\u6700\u65B0\u8D44\u6599\u65F6\uFF0C\u4F1A\u81EA\u52A8\u5E2E\u4F60\u641C\u7D22\u7F51\u9875\u3001\u8BFB\u53D6\u6B63\u6587\u5E76\u6574\u7406\u7B54\u6848\u3002\u5B8C\u5168\u514D\u8D39\uFF0C\u4E0D\u7528\u6CE8\u518C\uFF0C\u4E5F\u4E0D\u7528\u586B\u5199\u5BC6\u94A5\u3002",
          almostTitle: "\u8FD8\u5DEE\u4E00\u6B65\uFF0C\u5C31\u80FD\u76F4\u63A5\u4F7F\u7528",
          almostDesc: "DSH \u81EA\u5E26\u7684\u641C\u7D22\u548C\u7F51\u9875\u8BFB\u53D6\u8FD8\u6CA1\u6709\u5168\u90E8\u63A5\u901A\u3002\u70B9\u4E00\u4E0B\u63A5\u901A\uFF0C\u4E4B\u540E\u7167\u5E38\u63D0\u95EE\u5C31\u53EF\u4EE5\u3002",
          connect: "\u4E00\u952E\u63A5\u901A",
          connecting: "\u6B63\u5728\u63A5\u901A\u2026",
          test: "\u6D4B\u8BD5\u4E00\u4E0B\u641C\u7D22",
          testing: "\u6B63\u5728\u6D4B\u8BD5\u2026",
          testOk: "\u6D4B\u8BD5\u5B8C\u6210\uFF1A\u641C\u7D22\u6B63\u5E38\uFF0C\u5DF2\u7ECF\u80FD\u627E\u5230\u7ED3\u679C\u3002",
          testFail: "\u8FD9\u6B21\u6CA1\u6709\u627E\u5230\u7ED3\u679C\uFF0C\u53EF\u4EE5\u7A0D\u540E\u518D\u8BD5\u4E00\u6B21\u3002",
          noSourcesTitle: "\u8FD8\u6CA1\u6709\u53EF\u7528\u7684\u641C\u7D22\u6765\u6E90",
          noSourcesDesc: "\u5148\u5230\u9AD8\u7EA7\u8BBE\u7F6E\u91CC\u5F00\u542F\u4E00\u4E2A\u53EF\u76F4\u63A5\u4F7F\u7528\u7684\u6765\u6E90\uFF1B\u5982\u679C\u8981\u4F7F\u7528\u81EA\u5DF1\u7684\u5B9E\u4F8B\uFF0C\u8BF7\u5148\u5728\u201C\u4E13\u5BB6\u9009\u9879\u201D\u91CC\u586B\u597D\u5730\u5740\u3002",
          goAdvanced: "\u53BB\u542F\u7528\u641C\u7D22\u6765\u6E90",
          status: {
            sources: (n) => `\u6709 ${n} \u4E2A\u641C\u7D22\u6765\u6E90\u53EF\u7528`,
            connected: "DSH \u641C\u7D22\u548C\u7F51\u9875\u8BFB\u53D6\uFF1A\u5DF2\u63A5\u901A",
            pending: "DSH \u641C\u7D22\u548C\u7F51\u9875\u8BFB\u53D6\uFF1A\u8FD8\u5DEE\u4E00\u6B65",
            free: "\u5B8C\u5168\u514D\u8D39\uFF0C\u65E0\u9700\u586B\u5199\u5BC6\u94A5"
          },
          strategyTitle: "\u8FD9\u4E9B\u5DF2\u7ECF\u66FF\u4F60\u8BBE\u7F6E\u597D",
          strategyDesc: "\u4E0D\u7528\u6311\u6A21\u5F0F\uFF0C\u4E5F\u4E0D\u7528\u9010\u4E2A\u7BA1\u7406\u6765\u6E90\u3002\u4FDD\u6301\u9ED8\u8BA4\uFF0C\u5C31\u80FD\u5F97\u5230\u7A33\u5B9A\u7684\u7ED3\u679C\u3002",
          strategies: [
            { title: "\u81EA\u52A8\u6311\u9009\u5408\u9002\u7684\u6765\u6E90", desc: "\u4E2D\u6587\u95EE\u9898\u4F18\u5148\u4E2D\u6587\u7ED3\u679C\uFF0C\u666E\u901A\u95EE\u9898\u81EA\u52A8\u9009\u66F4\u5408\u9002\u7684\u641C\u7D22\u6765\u6E90\u3002" },
            { title: "\u4E00\u4E2A\u6765\u6E90\u4E0D\u884C\uFF0C\u81EA\u52A8\u6362\u4E0B\u4E00\u4E2A", desc: "\u9047\u5230\u7E41\u5FD9\u3001\u9650\u6D41\u6216\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u4F1A\u81EA\u52A8\u5C1D\u8BD5\u540E\u9762\u7684\u6765\u6E90\uFF0C\u4E0D\u7528\u624B\u52A8\u5207\u6362\u3002" },
            { title: "\u9700\u8981\u65F6\u518D\u8BFB\u53D6\u7F51\u9875\u6B63\u6587", desc: "\u5148\u7ED9\u51FA\u53EF\u9760\u7684\u641C\u7D22\u6765\u6E90\uFF1B\u9700\u8981\u8BE6\u7EC6\u5185\u5BB9\u65F6\uFF0C\u518D\u6253\u5F00\u7F51\u9875\u5E76\u628A\u6B63\u6587\u6574\u7406\u597D\u3002" },
            { title: "\u770B\u8FC7\u7684\u7F51\u9875\u77ED\u6682\u4FDD\u5B58", desc: "\u521A\u770B\u8FC7\u7684\u7F51\u9875\u4F1A\u77ED\u6682\u8BB0\u4F4F\uFF0C\u91CD\u590D\u67E5\u770B\u66F4\u5FEB\uFF1B\u8FC7\u671F\u540E\u81EA\u52A8\u6E05\u7406\uFF0C\u4E0D\u5360\u7A7A\u95F4\u3002" }
          ],
          footnote: "\u9700\u8981\u8C03\u6574\u6765\u6E90\u6216\u9AD8\u7EA7\u9009\u9879\u65F6\uFF0C\u518D\u6253\u5F00\u201C\u9AD8\u7EA7\u8BBE\u7F6E\u201D\u3002\u5E73\u65F6\u8FD9\u91CC\u4E0D\u7528\u6539\u3002"
        },
        advanced: {
          title: "\u9AD8\u7EA7\u8BBE\u7F6E",
          desc: "\u4E0B\u9762\u7684\u9009\u9879\u4E00\u822C\u4E0D\u7528\u6539\u3002\u9ED8\u8BA4\u7B56\u7565\u5DF2\u7ECF\u9002\u5408\u5927\u591A\u6570\u4EBA\uFF1B\u5C55\u5F00\u54EA\u4E00\u9879\uFF0C\u5C31\u6539\u54EA\u4E00\u9879\u3002",
          resetTitle: "\u6062\u590D\u521D\u59CB\u8BBE\u7F6E",
          resetDesc: "\u628A\u6240\u6709\u9009\u9879\u6062\u590D\u5230\u63A8\u8350\u72B6\u6001\u3002\u5DF2\u7ECF\u63A5\u901A\u7684\u539F\u751F\u641C\u7D22\u548C\u7F51\u9875\u8BFB\u53D6\u4E0D\u4F1A\u88AB\u65AD\u5F00\u3002",
          resetButton: "\u6062\u590D\u521D\u59CB\u8BBE\u7F6E",
          resetConfirm: "\u786E\u8BA4\u6062\u590D",
          resetCancel: "\u53D6\u6D88"
        },
        sections: {
          strategy: "\u641C\u7D22\u65B9\u5F0F",
          sources: "\u641C\u7D22\u6765\u6E90",
          tools: "\u5DE5\u5177\u4E0E\u914D\u5408",
          daily: "\u65E5\u5E38\u504F\u597D",
          web: "\u7F51\u9875\u8BFB\u53D6\u4E0E\u7F13\u5B58",
          expert: "\u4E13\u5BB6\u9009\u9879"
        },
        integration: {
          note: "\u63A5\u901A\u540E\uFF0CDSH \u81EA\u5E26\u7684\u641C\u7D22\u548C\u7F51\u9875\u8BFB\u53D6\u4F1A\u76F4\u63A5\u4F7F\u7528 Easy Search\u3002",
          search: "DSH \u641C\u7D22",
          fetch: "\u7F51\u9875\u8BFB\u53D6",
          integrated: "\u5DF2\u63A5\u901A",
          native: "DSH \u9ED8\u8BA4",
          nativeAuto: "\u81EA\u52A8\u9009\u62E9",
          external: "\u5176\u4ED6\u670D\u52A1",
          connect: "\u6539\u7528 Easy Search",
          restore: "\u6539\u56DE DSH \u9ED8\u8BA4",
          current: (id3) => `\u5F53\u524D\uFF1A${id3}`
        },
        strategy: {
          desc: "\u9ED8\u8BA4\u7684\u201C\u81EA\u52A8\u9009\u62E9\u201D\u9002\u5408\u7EDD\u5927\u591A\u6570\u95EE\u9898\u3002\u60F3\u591A\u770B\u51E0\u4E2A\u6765\u6E90\u65F6\uFF0C\u518D\u8003\u8651\u53E6\u5916\u4E24\u79CD\u65B9\u5F0F\u3002",
          auto: "\u81EA\u52A8\u9009\u62E9",
          autoDesc: "\u6309\u95EE\u9898\u548C\u8BED\u8A00\u81EA\u52A8\u6311\u6765\u6E90\uFF0C\u641C\u4E0D\u5230\u65F6\u81EA\u52A8\u6362\u4E0B\u4E00\u4E2A\u3002",
          multi: "\u591A\u627E\u51E0\u4E2A\u6765\u6E90",
          multiDesc: "\u540C\u65F6\u67E5\u8BE2\u51E0\u4E2A\u6765\u6E90\uFF0C\u628A\u91CD\u590D\u7ED3\u679C\u5408\u5E76\uFF0C\u9002\u5408\u60F3\u591A\u770B\u51E0\u79CD\u8BF4\u6CD5\u65F6\u3002",
          single: "\u56FA\u5B9A\u4F18\u5148\u6765\u6E90",
          singleDesc: "\u5148\u67E5\u4F60\u6307\u5B9A\u7684\u6765\u6E90\uFF1B\u5B83\u6682\u65F6\u4E0D\u53EF\u7528\u65F6\uFF0C\u4ECD\u7136\u4F1A\u81EA\u52A8\u6362\u4E0B\u4E00\u4E2A\u3002",
          singleLabel: "\u4F18\u5148\u6765\u6E90",
          fallbackTitle: "\u5907\u7528\u987A\u5E8F",
          fallbackCount: (n) => `${n} \u4E2A\u6765\u6E90`,
          fallbackDesc: "\u524D\u9762\u7684\u6765\u6E90\u4F1A\u5148\u5C1D\u8BD5\uFF0C\u4E0D\u53EF\u7528\u65F6\u518D\u4F9D\u6B21\u5F80\u540E\u3002\u5E73\u65F6\u4E0D\u7528\u6539\u3002",
          fallbackHint: "\u53EA\u5F71\u54CD\u201C\u81EA\u52A8\u9009\u62E9\u201D\u548C\u201C\u591A\u627E\u51E0\u4E2A\u6765\u6E90\u201D\u65F6\u5C1D\u8BD5\u7684\u5148\u540E\u987A\u5E8F\u3002",
          moveUp: "\u4E0A\u79FB",
          moveDown: "\u4E0B\u79FB",
          disabled: "\u672A\u5F00\u542F",
          recommended: "\u63A8\u8350"
        },
        sources: {
          desc: "\u9ED8\u8BA4\u5DF2\u7ECF\u6311\u597D\u53EF\u76F4\u63A5\u4F7F\u7528\u7684\u514D\u8D39\u6765\u6E90\uFF0C\u4E0D\u9700\u8981\u9010\u4E2A\u8BBE\u7F6E\u3002\u53EA\u6709\u60F3\u5173\u95ED\u67D0\u4E2A\u6765\u6E90\uFF0C\u6216\u589E\u52A0\u81EA\u5EFA\u5B9E\u4F8B\u65F6\u624D\u9700\u8981\u4FEE\u6539\u3002",
          enabledCount: (enabled, total) => `\u5DF2\u5F00\u542F ${enabled} / ${total}`,
          defaultBadge: "\u63A8\u8350",
          instanceBadge: "\u9700\u914D\u7F6E",
          cliBadge: "\u9700\u5B89\u88C5",
          cooling: (s) => `\u6682\u65F6\u7E41\u5FD9\uFF0C\u7EA6 ${s} \u79D2\u540E\u81EA\u52A8\u6062\u590D`,
          test: "\u6D4B\u8BD5",
          testing: "\u6D4B\u8BD5\u4E2D\u2026",
          testAll: "\u6D4B\u8BD5\u5DF2\u5F00\u542F\u7684\u6765\u6E90",
          testAllBusy: "\u6B63\u5728\u6D4B\u8BD5\u2026",
          testPassed: (passed, total) => `\u53EF\u7528 ${passed} / ${total}`,
          testOk: (count2, ms) => `\u80FD\u627E\u5230 ${count2} \u6761\u7ED3\u679C\uFF0C\u7528\u65F6 ${ms} \u6BEB\u79D2`,
          testFail: "\u8FD9\u6B21\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C",
          instanceHint: "\u9700\u8981\u5148\u5728\u201C\u4E13\u5BB6\u9009\u9879\u201D\u91CC\u586B\u5199\u81EA\u5EFA\u5B9E\u4F8B\u5730\u5740\u3002",
          cliHint: "\u9700\u8981\u5148\u5728\u672C\u673A\u5B89\u88C5\u5E76\u767B\u5F55\u5BF9\u5E94\u5DE5\u5177\uFF0C\u63D2\u4EF6\u624D\u80FD\u8C03\u7528\u3002",
          unconfiguredBadge: "\u5F85\u914D\u7F6E",
          turnOn: (name) => `\u5F00\u542F ${name}`,
          turnOff: (name) => `\u5173\u95ED ${name}`
        },
        tools: {
          desc: "\u8FD9\u4E9B\u80FD\u529B\u9ED8\u8BA4\u5168\u90E8\u5F00\u542F\uFF0C\u6A21\u578B\u4F1A\u5728\u5408\u9002\u7684\u65F6\u5019\u81EA\u5DF1\u4F7F\u7528\uFF0C\u4E0D\u9700\u8981\u9010\u4E2A\u9009\u62E9\u3002\u53EA\u6709\u60F3\u51CF\u5C11\u67D0\u4E2A\u80FD\u529B\u65F6\u518D\u5173\u95ED\u3002",
          capabilitiesTitle: "\u53EF\u7528\u80FD\u529B",
          toolboxTitle: "\u7CBE\u7B80\u5DE5\u5177\u5217\u8868",
          toolboxDesc: "\u53EA\u7ED9\u6A21\u578B\u4E00\u4E2A\u603B\u5165\u53E3\uFF0C\u7531\u5B83\u6309\u9700\u8C03\u7528\u5176\u4ED6\u80FD\u529B\u3002\u901A\u5E38\u4FDD\u6301\u5173\u95ED\u5373\u53EF\uFF1B\u80FD\u540C\u65F6\u63D0\u4F9B\u7684\u5185\u5BB9\u6709\u9650\u65F6\u518D\u6253\u5F00\u3002",
          toolboxBadge: "\u7CBE\u7B80",
          turnOn: (name) => `\u5F00\u542F ${name}`,
          turnOff: (name) => `\u5173\u95ED ${name}`,
          toolboxActive: "\u5DF2\u5F00\u542F\uFF1A\u5176\u4ED6\u80FD\u529B\u6536\u8FDB\u4E00\u4E2A\u603B\u5165\u53E3",
          toolboxInactive: "\u5DF2\u5173\u95ED\uFF1A\u6BCF\u4E2A\u80FD\u529B\u5355\u72EC\u63D0\u4F9B\uFF0C\u6A21\u578B\u66F4\u5BB9\u6613\u76F4\u63A5\u4F7F\u7528",
          enabledCount: (enabled, total) => `\u5DF2\u5F00\u542F ${enabled} / ${total} \u9879\u80FD\u529B`
        },
        toolCopy: {
          advanced_search: { name: "\u9AD8\u7EA7\u641C\u7D22", desc: "\u6309\u65F6\u95F4\u6216\u6307\u5B9A\u6765\u6E90\u641C\u7D22\u7F51\u9875\u3002" },
          multi_search: { name: "\u591A\u6765\u6E90\u4E00\u8D77\u641C", desc: "\u540C\u65F6\u67E5\u8BE2\u51E0\u4E2A\u6765\u6E90\uFF0C\u5408\u5E76\u91CD\u590D\u7ED3\u679C\u3002" },
          platform_search: { name: "\u7AD9\u5185\u641C\u7D22", desc: "\u5728 GitHub\u3001V2EX\u3001B \u7AD9\u3001Reddit \u7B49\u652F\u6301\u7684\u5E73\u53F0\u5185\u67E5\u627E\u5185\u5BB9\u3002" },
          video_search: { name: "\u89C6\u9891\u641C\u7D22", desc: "\u67E5\u627E\u89C6\u9891\u94FE\u63A5\u548C\u76F8\u5173\u8BF4\u660E\u3002" },
          weather: { name: "\u5929\u6C14", desc: "\u67E5\u8BE2\u5F53\u524D\u5929\u6C14\u548C\u672A\u6765\u51E0\u5929\u7684\u9884\u62A5\u3002" },
          free_search_test: { name: "\u6765\u6E90\u68C0\u67E5", desc: "\u68C0\u67E5\u5DF2\u5F00\u542F\u7684\u641C\u7D22\u6765\u6E90\u662F\u5426\u53EF\u7528\u3002" },
          research: { name: "\u4E13\u9898\u8D44\u6599\u6574\u7406", desc: "\u56F4\u7ED5\u4E00\u4E2A\u95EE\u9898\u641C\u7D22\u591A\u4E2A\u6765\u6E90\u3001\u8BFB\u53D6\u6B63\u6587\u5E76\u6574\u7406\u4F9D\u636E\u3002" },
          cache_search: { name: "\u5DF2\u8BFB\u7F51\u9875\u67E5\u627E", desc: "\u5728\u6700\u8FD1\u8BFB\u8FC7\u7684\u7F51\u9875\u6B63\u6587\u4E2D\u67E5\u627E\u5185\u5BB9\u3002" },
          domain_search: { name: "\u4E13\u95E8\u6570\u636E\u67E5\u8BE2", desc: "\u67E5\u8BE2\u8F6F\u4EF6\u5305\u3001\u8BBA\u6587\u3001\u6F0F\u6D1E\u516C\u544A\u3001\u91D1\u878D\u548C\u65B0\u95FB\u7B49\u516C\u5F00\u8D44\u6599\u3002" },
          scholar_fulltext: { name: "\u8BBA\u6587\u5168\u6587", desc: "\u627E\u5230\u5E76\u8BFB\u53D6\u516C\u5F00\u7684\u8BBA\u6587\u6B63\u6587\u3002" },
          scholar_citations: { name: "\u8BBA\u6587\u5F15\u7528", desc: "\u67E5\u8BE2\u4E00\u7BC7\u8BBA\u6587\u5F15\u7528\u4E86\u8C01\uFF0C\u4EE5\u53CA\u88AB\u8C01\u5F15\u7528\u3002" }
        },
        daily: {
          desc: "\u53EA\u4FDD\u7559\u5927\u591A\u6570\u4EBA\u4F1A\u7528\u5230\u7684\u9009\u9879\u3002\u5176\u4F59\u9009\u9879\u5728\u201C\u4E13\u5BB6\u9009\u9879\u201D\u91CC\u3002",
          safeSearch: "\u7ED3\u679C\u8FC7\u6EE4",
          safeOff: "\u4E0D\u8FC7\u6EE4",
          safeModerate: "\u8FC7\u6EE4\u660E\u663E\u4E0D\u9002\u5185\u5BB9",
          safeStrict: "\u4E25\u683C\u8FC7\u6EE4",
          lang: "\u641C\u7D22\u8BED\u8A00",
          uiLang: "\u754C\u9762\u8BED\u8A00",
          uiAuto: "\u8DDF\u968F DSH",
          langZh: "\u7B80\u4F53\u4E2D\u6587",
          langEn: "English",
          langJa: "\u65E5\u672C\u8A9E",
          langDe: "Deutsch",
          langFr: "Fran\xE7ais",
          langEs: "Espa\xF1ol",
          langRu: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
          langKo: "\uD55C\uAD6D\uC5B4"
        },
        web: {
          desc: "\u9700\u8981\u8BFB\u53D6\u7F51\u9875\u65F6\uFF0C\u4F1A\u81EA\u52A8\u6309\u987A\u5E8F\u5C1D\u8BD5\u3002\u65E5\u5E38\u4F7F\u7528\u4FDD\u6301\u5F00\u542F\u5373\u53EF\u3002",
          browserFetch: "\u7528\u672C\u673A\u6D4F\u89C8\u5668\u8865\u8BFB",
          browserFetchDesc: "\u9047\u5230\u9700\u8981\u8FD0\u884C\u811A\u672C\u6216\u9A8C\u8BC1\u7684\u7F51\u9875\u65F6\uFF0C\u81EA\u52A8\u7528\u672C\u673A Chrome \u6216 Edge \u6253\u5F00\uFF0C\u8BFB\u53D6\u66F4\u5B8C\u6574\u7684\u5185\u5BB9\u3002",
          parallelFetch: "\u533F\u540D\u5907\u7528\u901A\u9053",
          parallelFetchDesc: "\u672C\u673A\u8BFB\u53D6\u5931\u8D25\u65F6\uFF0C\u628A\u4E0D\u542B\u67E5\u8BE2\u53C2\u6570\u7684\u7F51\u5740\u4EA4\u7ED9 Parallel \u7684\u514D\u8D39\u533F\u540D\u901A\u9053\u518D\u8BD5\u4E00\u6B21\uFF1B\u4E0D\u53D1\u9001\u4EFB\u4F55\u5BC6\u94A5\u3002",
          extract: "\u53EA\u4FDD\u7559\u6B63\u6587",
          extractDesc: "\u53BB\u6389\u7F51\u9875\u91CC\u7684\u5BFC\u822A\u3001\u5E7F\u544A\u548C\u4FA7\u680F\uFF0C\u53EA\u7559\u4E0B\u5BF9\u56DE\u7B54\u6709\u7528\u7684\u6B63\u6587\u3002",
          cacheEnable: "\u8BB0\u4F4F\u770B\u8FC7\u7684\u7F51\u9875",
          cacheDesc: "\u5728\u4FDD\u7559\u65F6\u95F4\u5185\uFF0C\u91CD\u590D\u67E5\u770B\u540C\u4E00\u7F51\u9875\u4F1A\u66F4\u5FEB\uFF1B\u8FC7\u671F\u4F1A\u81EA\u52A8\u6E05\u7406\u3002",
          cacheSize: (n) => `\u5F53\u524D\u4FDD\u5B58\u4E86 ${n} \u4E2A\u7F51\u9875`,
          clearCache: "\u6E05\u7A7A\u5DF2\u4FDD\u5B58\u7F51\u9875"
        },
        expert: {
          desc: "\u53EA\u6709\u6392\u67E5\u95EE\u9898\u3001\u8FFD\u6C42\u66F4\u7EC6\u7684\u63A7\u5236\uFF0C\u6216\u4F7F\u7528\u81EA\u5EFA\u670D\u52A1\u65F6\u624D\u9700\u8981\u4FEE\u6539\u3002",
          performanceTitle: "\u901F\u5EA6\u4E0E\u7ED3\u679C\u6570\u91CF",
          performanceDesc: "\u9ED8\u8BA4\u503C\u5DF2\u7ECF\u5E73\u8861\u4E86\u901F\u5EA6\u548C\u7ED3\u679C\u6570\u91CF\u3002",
          maxEngines: "\u540C\u65F6\u67E5\u8BE2\u7684\u6765\u6E90\u6570",
          maxEnginesHint: "\u5728\u201C\u591A\u627E\u51E0\u4E2A\u6765\u6E90\u201D\u65F6\u540C\u65F6\u67E5\u8BE2\u51E0\u4E2A\u6765\u6E90\uFF081\u201318\uFF09\u3002\u9ED8\u8BA4 4 \u4E2A\u3002",
          minSources: "\u81F3\u5C11\u5C1D\u8BD5\u7684\u6765\u6E90\u6570",
          minSourcesHint: "\u591A\u6765\u6E90\u6A21\u5F0F\u4E0B\uFF0C\u5C3D\u91CF\u5B8C\u6210\u8FD9\u4E48\u591A\u6B21\u6765\u6E90\u5C1D\u8BD5\uFF081\u201310\uFF09\u3002\u9ED8\u8BA4 2 \u4E2A\u3002",
          maxResults: "\u6700\u591A\u8FD4\u56DE\u591A\u5C11\u6761\u7ED3\u679C",
          maxResultsHint: "\u591A\u6765\u6E90\u6A21\u5F0F\u9ED8\u8BA4\u8FD4\u56DE\u7684\u7ED3\u679C\u6570\u91CF\uFF081\u2013100\uFF09\u3002\u9ED8\u8BA4 20 \u6761\u3002",
          budgetMs: "\u5355\u6B21\u641C\u7D22\u65F6\u95F4\u4E0A\u9650\uFF08\u6BEB\u79D2\uFF09",
          budgetMsHint: "\u7B49\u5F85\u591A\u4E2A\u6765\u6E90\u7684\u603B\u65F6\u95F4\uFF0C\u8D85\u65F6\u4F1A\u5E26\u7740\u5DF2\u6709\u7ED3\u679C\u8FD4\u56DE\uFF081000\u2013120000\uFF09\u3002\u9ED8\u8BA4 30000\u3002",
          cacheTtl: "\u7F51\u9875\u8BB0\u4F4F\u591A\u4E45\uFF08\u5206\u949F\uFF09",
          cacheTtlHint: "0\u201360 \u5206\u949F\uFF1B\u586B 0 \u7B49\u540C\u4E8E\u5173\u95ED\u7F13\u5B58\u3002\u9ED8\u8BA4 5 \u5206\u949F\u3002",
          networkTitle: "\u81EA\u5EFA\u670D\u52A1\u4E0E\u7F51\u7EDC",
          networkDesc: "\u53EA\u6709\u4F7F\u7528\u81EA\u5DF1\u7684 SearXNG / Degoog\u3001\u9700\u8981\u4EE3\u7406\uFF0C\u6216\u8981\u9650\u5236\u67D0\u4E9B\u7F51\u7AD9\u65F6\u624D\u9700\u8981\u4FEE\u6539\u3002",
          searxng: "SearXNG \u5B9E\u4F8B\u5730\u5740",
          degoog: "Degoog \u5B9E\u4F8B\u5730\u5740",
          instancesHint: "\u591A\u4E2A\u5730\u5740\u7528\u82F1\u6587\u9017\u53F7\u9694\u5F00\u3002\u7559\u7A7A\u65F6\uFF0C\u5BF9\u5E94\u6765\u6E90\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002",
          blocked: "\u4E0D\u60F3\u51FA\u73B0\u7684\u7F51\u7AD9",
          blockedHint: "\u591A\u4E2A\u57DF\u540D\u7528\u82F1\u6587\u9017\u53F7\u9694\u5F00\uFF0C\u641C\u7D22\u7ED3\u679C\u548C\u7F51\u9875\u8BFB\u53D6\u90FD\u4F1A\u8DF3\u8FC7\u3002",
          proxy: "\u7F51\u7EDC\u4EE3\u7406",
          proxyPlaceholder: "\u4F8B\u5982 http://127.0.0.1:7890\uFF0C\u7559\u7A7A\u5C31\u8DDF\u968F\u7CFB\u7EDF",
          browserPath: "\u6D4F\u89C8\u5668\u7A0B\u5E8F\u4F4D\u7F6E",
          browserPathPlaceholder: "\u7559\u7A7A\u4F1A\u81EA\u52A8\u5BFB\u627E Chrome \u6216 Edge",
          regionalTitle: "\u5730\u533A\u4E0E\u63D0\u793A\u8BED\u8A00",
          regionalDesc: "\u901A\u5E38\u4FDD\u6301\u9ED8\u8BA4\u5373\u53EF\u3002",
          bingMarket: "\u641C\u7D22\u5730\u533A\uFF08Bing\uFF09",
          marketAuto: "\u81EA\u52A8\u5224\u65AD",
          promptLanguage: "\u7ED9\u6A21\u578B\u7684\u8BF4\u660E\u8BED\u8A00",
          promptEn: "English",
          promptZh: "\u7B80\u4F53\u4E2D\u6587"
        },
        embed: {
          open: "\u6253\u5F00\u63A7\u5236\u9762\u677F",
          summary: "\u514D\u8D39\u641C\u7D22\u7F51\u9875\u3001\u8BFB\u53D6\u6B63\u6587\u548C\u6574\u7406\u8D44\u6599\uFF0C\u5DF2\u7ECF\u548C DSH \u81EA\u5E26\u7684\u641C\u7D22\u3001\u7F51\u9875\u8BFB\u53D6\u63A5\u597D\u3002"
        }
      },
      en: {
        brand: "Easy Search by \u5C0F\u6D0B",
        tagline: "Search the web, read pages and research \u2014 ready out of the box.",
        version: (v) => `v${v}`,
        tabs: { home: "Start", advanced: "Advanced" },
        close: "Close",
        save: "Save settings",
        saving: "Saving\u2026",
        discard: "Discard changes",
        discardDone: "Unsaved changes discarded",
        unsaved: "You have unsaved changes",
        readOnly: "This configuration is read-only",
        loading: "Preparing search settings\u2026",
        loadError: "Could not load settings. Please try again.",
        retry: "Retry",
        saveSuccess: "Settings saved and active",
        saveError: "Could not save settings",
        resetSuccess: "Restored the starting settings",
        resetError: "Could not restore the starting settings",
        providerSuccess: "Connection updated",
        connectSuccess: "Connected. Just ask questions as usual.",
        providerError: "Could not connect. Please try again.",
        testError: "The test did not finish. Please try again later.",
        cacheCleared: "Saved pages cleared",
        cacheError: "Could not clear saved pages",
        noEnabled: "Keep at least one search source turned on.",
        home: {
          readyTitle: "You're all set \u2014 just ask",
          readyDesc: "When a question needs fresh information, Easy Search finds pages, reads the useful text and helps put the answer together. It is free; no sign-up or keys needed.",
          almostTitle: "One step left and you're ready",
          almostDesc: "DSH's own search and page reading are not fully connected yet. Connect them once, then keep asking questions as usual.",
          connect: "Connect everything",
          connecting: "Connecting\u2026",
          test: "Try a search",
          testing: "Testing\u2026",
          testOk: "Test complete: search works and results are coming back.",
          testFail: "No results came back this time. Please try again later.",
          noSourcesTitle: "No search source is available yet",
          noSourcesDesc: "Turn on a ready-to-use source in Advanced settings; if you use your own instance, add its address under Expert options first.",
          goAdvanced: "Turn on a search source",
          status: {
            sources: (n) => `${n} search source${n === 1 ? "" : "s"} ready`,
            connected: "DSH search and page reading: connected",
            pending: "DSH search and page reading: one step left",
            free: "Free to use, no keys needed"
          },
          strategyTitle: "Already set up for you",
          strategyDesc: "No modes to pick and no sources to manage. Keep the defaults for steady results.",
          strategies: [
            { title: "Picks suitable sources automatically", desc: "Chinese questions prefer Chinese results; everyday questions get a fitting mix of search sources." },
            { title: "Moves on when a source is busy", desc: "If one source is rate-limited or unavailable, the next one is tried without you switching anything." },
            { title: "Reads full pages only when useful", desc: "First gives you sources; when details matter, it opens the pages and extracts the main text." },
            { title: "Keeps recently viewed pages briefly", desc: "Pages you just read are remembered for a short time to make repeat lookups faster, then cleaned up automatically." }
          ],
          footnote: "Change sources or expert options only when you need to, under Advanced settings. Day to day, nothing here needs changing."
        },
        advanced: {
          title: "Advanced settings",
          desc: "Most people never need to change anything below. The defaults already work well; open a section only when you want to adjust it.",
          resetTitle: "Restore starting settings",
          resetDesc: "Restores every option to its recommended value. Your connected native search and page reading stay connected.",
          resetButton: "Restore starting settings",
          resetConfirm: "Confirm restore",
          resetCancel: "Cancel"
        },
        sections: {
          strategy: "Search approach",
          sources: "Search sources",
          tools: "Tools & integration",
          daily: "Everyday preferences",
          web: "Page reading & cache",
          expert: "Expert options"
        },
        integration: {
          note: "When connected, DSH's own search and page reading use Easy Search directly.",
          search: "DSH search",
          fetch: "Page reading",
          integrated: "Connected",
          native: "DSH default",
          nativeAuto: "Automatic",
          external: "Another service",
          connect: "Use Easy Search",
          restore: "Use DSH default",
          current: (id3) => `Current: ${id3}`
        },
        strategy: {
          desc: "Automatic is right for most questions. Try the other two only when you want to compare more sources.",
          auto: "Choose automatically",
          autoDesc: "Picks sources by question and language, and falls back automatically when needed.",
          multi: "Look at several sources",
          multiDesc: "Queries several sources together and merges duplicates. Useful when you want more than one view.",
          single: "Prefer one source",
          singleDesc: "Tries your preferred source first, then automatically falls back if it is unavailable.",
          singleLabel: "Preferred source",
          fallbackTitle: "Backup order",
          fallbackCount: (n) => `${n} sources`,
          fallbackDesc: "Earlier sources are tried first and later ones step in when needed. You normally do not need to touch this.",
          fallbackHint: "Controls the order tried by automatic and multi-source search.",
          moveUp: "Move up",
          moveDown: "Move down",
          disabled: "Off",
          recommended: "Recommended"
        },
        sources: {
          desc: "A ready-to-use set of free sources is already selected. Change this only to turn a source off or add your own self-hosted instance.",
          enabledCount: (enabled, total) => `${enabled} of ${total} on`,
          defaultBadge: "Recommended",
          instanceBadge: "Needs setup",
          cliBadge: "Needs install",
          cooling: (s) => `Busy right now; recovers in about ${s}s`,
          test: "Test",
          testing: "Testing\u2026",
          testAll: "Test enabled sources",
          testAllBusy: "Testing\u2026",
          testPassed: (passed, total) => `${passed} of ${total} available`,
          testOk: (count2, ms) => `Found ${count2} result${count2 === 1 ? "" : "s"} in ${ms} ms`,
          testFail: "No results came back this time",
          instanceHint: "Add your self-hosted instance under Expert options first.",
          cliHint: "Install and sign in to the matching local tool before enabling this source.",
          unconfiguredBadge: "Needs setup",
          turnOn: (name) => `Turn on ${name}`,
          turnOff: (name) => `Turn off ${name}`
        },
        tools: {
          desc: "Every capability is on by default and used only when relevant. Turn one off only if you want to hide it from the assistant.",
          capabilitiesTitle: "Available capabilities",
          toolboxTitle: "Compact tool list",
          toolboxDesc: "Gives the assistant one entry point and lets it pick the right capability on demand. Usually leave this off; turn it on when there is a lot to offer and room is limited.",
          toolboxBadge: "Compact",
          turnOn: (name) => `Turn on ${name}`,
          turnOff: (name) => `Turn off ${name}`,
          toolboxActive: "On: other capabilities sit behind one entry point",
          toolboxInactive: "Off: each capability is offered directly, which is easier for the assistant to pick",
          enabledCount: (enabled, total) => `${enabled} of ${total} capabilities on`
        },
        toolCopy: {
          advanced_search: { name: "Advanced search", desc: "Search pages with a time filter or a specific source." },
          multi_search: { name: "Search several sources", desc: "Query several sources together and merge duplicate results." },
          platform_search: { name: "Search inside sites", desc: "Look inside GitHub, Reddit, Bilibili, V2EX and other supported sites." },
          video_search: { name: "Video search", desc: "Find videos and their descriptions." },
          weather: { name: "Weather", desc: "Current weather and a forecast for the next few days." },
          free_search_test: { name: "Source check", desc: "Check whether the enabled search sources respond." },
          research: { name: "Topic research", desc: "Search several sources around one question, read the pages and collect evidence." },
          cache_search: { name: "Search pages already read", desc: "Look inside the text of pages read recently." },
          domain_search: { name: "Specialist data lookup", desc: "Look up packages, papers, security advisories, finance and news from public data sources." },
          scholar_fulltext: { name: "Paper full text", desc: "Find and read open-access paper text." },
          scholar_citations: { name: "Paper citations", desc: "See who a paper cites and who cites it." }
        },
        daily: {
          desc: "Only the options most people use. Everything else is under Expert options.",
          safeSearch: "Result filtering",
          safeOff: "No filtering",
          safeModerate: "Filter clearly inappropriate results",
          safeStrict: "Strict filtering",
          lang: "Search language",
          uiLang: "Interface language",
          uiAuto: "Follow DSH",
          langZh: "\u7B80\u4F53\u4E2D\u6587",
          langEn: "English",
          langJa: "\u65E5\u672C\u8A9E",
          langDe: "Deutsch",
          langFr: "Fran\xE7ais",
          langEs: "Espa\xF1ol",
          langRu: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
          langKo: "\uD55C\uAD6D\uC5B4"
        },
        web: {
          desc: "Page reads are attempted automatically in order. Leave these on for everyday use.",
          browserFetch: "Use this computer's browser as backup",
          browserFetchDesc: "For pages that need scripts or a verification step, open them with local Chrome or Edge to read the full content.",
          parallelFetch: "Anonymous backup route",
          parallelFetchDesc: "If local reading fails, try Parallel's free anonymous route with a URL without query parameters. No keys are sent.",
          extract: "Keep the main text only",
          extractDesc: "Remove navigation, adverts and sidebars, leaving the useful article text.",
          cacheEnable: "Remember pages I've read",
          cacheDesc: "Reading the same page again is faster within the retention time. Entries are cleaned up after expiry.",
          cacheSize: (n) => `${n} saved page${n === 1 ? "" : "s"} right now`,
          clearCache: "Clear saved pages"
        },
        expert: {
          desc: "Only needed for troubleshooting, finer control, or when you use your own services.",
          performanceTitle: "Speed and result count",
          performanceDesc: "The defaults balance speed and the amount of material returned.",
          maxEngines: "Sources queried at once",
          maxEnginesHint: "How many sources run in parallel in multi-source search (1\u201318). Default: 4.",
          minSources: "Sources to try at least",
          minSourcesHint: "How many source attempts multi-source search aims to complete (1\u201310). Default: 2.",
          maxResults: "Most results to return",
          maxResultsHint: "Default number of merged results in multi-source search (1\u2013100). Default: 20.",
          budgetMs: "Time limit per search (ms)",
          budgetMsHint: "Total wait for several sources before returning what is ready (1000\u2013120000). Default: 30000.",
          cacheTtl: "Remember pages for (minutes)",
          cacheTtlHint: "0\u201360 minutes; 0 turns the cache off. Default: 5.",
          networkTitle: "Self-hosted services and network",
          networkDesc: "Only needed for your own SearXNG / Degoog, a proxy, or blocking certain sites.",
          searxng: "SearXNG instance URLs",
          degoog: "Degoog instance URLs",
          instancesHint: "Separate several addresses with commas. Leave empty to skip that source.",
          blocked: "Sites you never want to see",
          blockedHint: "Separate domains with commas. Both search results and page reads will skip them.",
          proxy: "Network proxy",
          proxyPlaceholder: "For example http://127.0.0.1:7890; empty follows the system",
          browserPath: "Browser program path",
          browserPathPlaceholder: "Empty finds Chrome or Edge automatically",
          regionalTitle: "Region and instruction language",
          regionalDesc: "The defaults are usually best.",
          bingMarket: "Search region (Bing)",
          marketAuto: "Choose automatically",
          promptLanguage: "Language of instructions to the model",
          promptEn: "English",
          promptZh: "\u7B80\u4F53\u4E2D\u6587"
        },
        embed: {
          open: "Open control panel",
          summary: "Free web search, page reading and research, connected to DSH's own search and page reading."
        }
      }
    };
    function copyFor(lang) {
      return COPY[lang] ?? COPY.en;
    }

    // src/client/styles.ts
    var CSS2 = `
    .es-root {
      --es-bg: var(--dsw-alias-bg-base);
      --es-surface: var(--dsw-alias-bg-layer-1);
      --es-surface-2: var(--dsw-alias-bg-layer-2);
      --es-overlay: var(--dsw-alias-bg-overlay);
      --es-border: var(--dsw-alias-border-l1);
      --es-border-strong: var(--dsw-alias-border-l2);
      --es-ink: var(--dsw-alias-label-primary);
      --es-ink-2: var(--dsw-alias-label-secondary);
      --es-brand: var(--dsw-alias-brand-primary);
      --es-on-brand: var(--dsw-alias-bg-base);
      --es-brand-soft: color-mix(in srgb, var(--es-brand) 10%, transparent);
      --es-success: var(--dsw-alias-state-success-primary);
      --es-warn: var(--dsw-alias-state-warn-primary);
      --es-error: var(--dsw-alias-state-error-primary);
      --es-idle: var(--dsw-alias-state-idle-primary);
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      color: var(--es-ink);
      background: var(--es-bg);
      font-size: 15px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    .es-root * { box-sizing: border-box; }
    .es-root--center { align-items: center; justify-content: center; padding: 32px; }
    .es-scroll { flex: 1; min-height: 0; overflow: auto; }
    .es-shell {
      width: 100%; max-width: 1040px; margin: 0 auto;
      padding: 28px 32px 48px; display: flex; flex-direction: column; gap: 18px;
    }
    .es-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
    .es-brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
    .es-brand-mark { display: inline-flex; flex-shrink: 0; border-radius: 14px; box-shadow: 0 8px 22px color-mix(in srgb, var(--es-brand) 16%, transparent); }
    .es-brand-copy { min-width: 0; }
    .es-title-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .es-title { margin: 0; font-size: 26px; line-height: 1.2; font-weight: 720; letter-spacing: -0.02em; }
    .es-version {
      font-size: 13px; line-height: 1.4; font-weight: 600; color: var(--es-ink-2);
      padding: 3px 10px; border-radius: 999px; background: var(--es-surface-2); border: 1px solid var(--es-border);
    }
    .es-tagline { margin: 4px 0 0; color: var(--es-ink-2); font-size: 15px; line-height: 1.5; }
    .es-head-actions { display: flex; align-items: center; justify-content: flex-end; gap: 10px; flex-wrap: wrap; }
    .es-unsaved { color: var(--es-warn); font-size: 14px; font-weight: 600; }
    .es-spin { animation: es-spin 0.9s linear infinite; }
    @keyframes es-spin { to { transform: rotate(360deg); } }

    .es-message {
      display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 14px;
      border: 1px solid var(--es-border); background: var(--es-surface); color: var(--es-ink); font-size: 15px; line-height: 1.5;
    }
    .es-message--success { color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 28%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface)); }
    .es-message--error { color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 28%, var(--es-border)); background: color-mix(in srgb, var(--es-error) 7%, var(--es-surface)); }
    .es-message--info { color: var(--es-ink-2); }
    .es-message-icon { display: inline-flex; flex-shrink: 0; }
    .es-message-text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .es-root .es-message-close { color: inherit; margin: -4px -8px -4px 0; }

    .es-tabs-root { width: 100%; min-width: 0; }
    .es-tabs-list-wrap { width: fit-content; max-width: 100%; }
    .es-root .es-tabs-list { background: var(--es-surface-2); border: 1px solid var(--es-border); border-radius: 14px; padding: 4px; gap: 4px; }
    .es-root .es-tab-panel { margin-top: 18px; outline: none; }
    .es-tab-body { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
    .es-tab-lead { margin: 0; color: var(--es-ink-2); font-size: 15px; line-height: 1.6; max-width: 78ch; }

    .es-card {
      background: var(--es-surface); border: 1px solid var(--es-border); border-radius: 18px;
      padding: 24px; min-width: 0; box-shadow: 0 1px 2px color-mix(in srgb, var(--es-ink) 4%, transparent);
    }
    .es-card--soft { background: var(--es-surface-2); box-shadow: none; }
    .es-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px 18px; flex-wrap: wrap; margin-bottom: 18px; }
    .es-card-heading { display: flex; flex-direction: column; gap: 6px; min-width: 0; flex: 1 1 280px; }
    .es-card-title { margin: 0; font-size: 19px; line-height: 1.35; font-weight: 700; letter-spacing: -0.01em; }
    .es-card-desc { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; max-width: 70ch; }
    .es-card-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

    .es-badge {
      display: inline-flex; align-items: center; gap: 4px; font-size: 13px; line-height: 1.35; font-weight: 600;
      padding: 4px 10px; border-radius: 999px; background: var(--es-surface-2); color: var(--es-ink-2);
      border: 1px solid var(--es-border); white-space: nowrap;
    }
    .es-badge-icon { display: inline-flex; }
    .es-badge--brand { background: var(--es-brand-soft); color: var(--es-brand); border-color: color-mix(in srgb, var(--es-brand) 22%, transparent); }
    .es-badge--success { background: color-mix(in srgb, var(--es-success) 10%, var(--es-surface)); color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 24%, transparent); }
    .es-badge--warn { background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface)); color: var(--es-warn); border-color: color-mix(in srgb, var(--es-warn) 24%, transparent); }
    .es-badge--error { background: color-mix(in srgb, var(--es-error) 9%, var(--es-surface)); color: var(--es-error); border-color: color-mix(in srgb, var(--es-error) 24%, transparent); }

    .es-inline-warning {
      margin: 0; padding: 12px 16px; border-radius: 12px; background: color-mix(in srgb, var(--es-warn) 9%, var(--es-surface));
      color: var(--es-warn); border: 1px solid color-mix(in srgb, var(--es-warn) 25%, transparent); font-size: 14.5px; line-height: 1.55;
    }

    .es-hero {
      display: flex; flex-direction: column; gap: 22px; padding: 28px 30px; border-radius: 22px;
      border: 1px solid var(--es-border); background: var(--es-surface);
      box-shadow: 0 10px 30px color-mix(in srgb, var(--es-ink) 5%, transparent);
    }
    .es-hero.is-ready { border-color: color-mix(in srgb, var(--es-success) 24%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 4%, var(--es-surface)); }
    .es-hero.is-pending { border-color: color-mix(in srgb, var(--es-brand) 22%, var(--es-border)); }
    .es-hero-top { display: flex; align-items: flex-start; gap: 16px; }
    .es-hero-icon {
      width: 52px; height: 52px; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      background: var(--es-brand-soft); color: var(--es-brand);
    }
    .es-hero.is-ready .es-hero-icon { background: color-mix(in srgb, var(--es-success) 12%, var(--es-surface)); color: var(--es-success); }
    .es-hero-copy { min-width: 0; }
    .es-hero-title { margin: 0; font-size: 25px; line-height: 1.3; font-weight: 720; letter-spacing: -0.015em; }
    .es-hero-desc { margin: 8px 0 0; color: var(--es-ink-2); font-size: 15.5px; line-height: 1.65; max-width: 68ch; }
    .es-hero-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .es-hero-status { display: flex; align-items: center; gap: 10px 22px; flex-wrap: wrap; padding-top: 18px; border-top: 1px solid var(--es-border); }
    .es-status-item { display: inline-flex; align-items: center; gap: 7px; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.5; }
    .es-hero.is-ready .es-hero-status .es-status-item:nth-child(2) { color: var(--es-success); }

    .es-strategy-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; }
    .es-strategy-item { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
    .es-strategy-icon {
      width: 38px; height: 38px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      background: var(--es-brand-soft); color: var(--es-brand);
    }
    .es-strategy-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .es-strategy-title { font-size: 15.5px; line-height: 1.45; font-weight: 650; }
    .es-strategy-desc { color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; }
    .es-home-foot { margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--es-border); }
    .es-home-note { color: var(--es-ink-2); font-size: 14px; line-height: 1.6; }

    .es-sections { display: flex; flex-direction: column; gap: 12px; }
    .es-section { position: relative; border-radius: 18px; background: var(--es-surface); border: 1px solid var(--es-border); overflow: visible; }
    .es-section[data-state="open"] { z-index: 5; }
    .es-section:has([role="listbox"][aria-hidden="false"]) { z-index: 80; }
    .es-root .es-section-trigger {
      width: 100%; min-height: 76px; height: auto; padding: 16px 20px; border-radius: 18px;
      display: flex; align-items: center; justify-content: flex-start; gap: 14px; text-align: left;
      white-space: normal; background: var(--es-surface); color: var(--es-ink); font-size: 15px; font-weight: 600;
    }
    .es-root .es-section-trigger:hover { background: color-mix(in srgb, var(--es-ink) 4%, var(--es-surface)); }
    .es-section-icon {
      width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      background: var(--es-surface-2); color: var(--es-ink-2);
    }
    .es-section-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .es-section-title { font-size: 17px; line-height: 1.4; font-weight: 680; }
    .es-section-summary { font-size: 14px; line-height: 1.5; font-weight: 450; color: var(--es-ink-2); overflow-wrap: anywhere; }
    .es-section-chevron { flex-shrink: 0; color: var(--es-ink-2); transition: transform 180ms ease; }
    .es-section[data-state="open"] > .es-section-trigger .es-section-chevron { transform: rotate(180deg); }
    .es-section-content { overflow: visible; }
    .es-section-content[data-state="open"] { animation: es-reveal 180ms ease-out; }
    @keyframes es-reveal { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
    .es-section-inner { padding: 4px 22px 24px; border-top: 1px solid var(--es-border); }
    .es-section-inner .es-section { background: var(--es-surface); box-shadow: none; border-radius: 14px; }
    .es-root .es-section-inner .es-section-trigger { min-height: 64px; padding: 12px 16px; border-radius: 14px; }
    .es-root .es-section-inner .es-section-trigger .es-section-icon { width: 34px; height: 34px; border-radius: 10px; }
    .es-root .es-section-inner .es-section-trigger .es-section-title { font-size: 15.5px; }
    .es-root .es-section-inner .es-section-inner { padding: 4px 18px 20px; }
    .es-stack { display: flex; flex-direction: column; gap: 18px; padding-top: 18px; min-width: 0; }
    .es-section-lead { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.65; max-width: 78ch; }
    .es-subsection { display: flex; flex-direction: column; gap: 14px; }
    .es-subsection-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
    .es-subsection-title { margin: 0 0 4px; font-size: 17px; line-height: 1.4; font-weight: 680; }

    .es-root .es-input-label { padding-left: 0; font-size: 14px; font-weight: 600; color: var(--es-ink); }
    .es-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    .es-field-label { font-size: 14px; font-weight: 600; color: var(--es-ink); line-height: 1.45; }
    .es-hint { margin: 0; color: var(--es-ink-2); font-size: 13.5px; line-height: 1.55; }
    .es-hint--block { margin-top: -2px; }
    .es-input-control { color: var(--es-ink); }
    .es-root input[type="number"]::-webkit-inner-spin-button,
    .es-root input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    .es-root input[type="number"] { -moz-appearance: textfield; appearance: textfield; }
    .es-select-root { width: 100%; }
    .es-select-trigger { border-radius: 12px; }
    .es-select-content { z-index: 80; }
    .es-grid { display: grid; gap: 20px 22px; min-width: 0; }
    .es-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .es-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .es-inline-setting { display: flex; flex-direction: column; gap: 8px; padding: 16px 18px; border-radius: 14px; background: var(--es-surface-2); border: 1px solid var(--es-border); max-width: 420px; }
    .es-inline-label { font-size: 14px; font-weight: 600; }

    .es-choice-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .es-choice {
      position: relative; display: flex; align-items: flex-start; gap: 12px; text-align: left; min-height: 118px;
      padding: 16px; border-radius: 15px; border: 1px solid var(--es-border); background: var(--es-surface); color: inherit; cursor: pointer;
      transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
    }
    .es-choice:hover { border-color: var(--es-border-strong); background: var(--es-surface-2); }
    .es-choice[data-state="checked"] {
      border-color: color-mix(in srgb, var(--es-brand) 55%, var(--es-border));
      background: color-mix(in srgb, var(--es-brand) 6%, var(--es-surface));
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--es-brand) 20%, transparent);
    }
    .es-choice:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 55%, transparent); outline-offset: 2px; }
    .es-choice-icon { width: 36px; height: 36px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; background: var(--es-surface-2); color: var(--es-ink-2); flex-shrink: 0; }
    .es-choice[data-state="checked"] .es-choice-icon { background: var(--es-brand); color: var(--es-on-brand); }
    .es-choice-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-right: 18px; }
    .es-choice-title { font-size: 15.5px; line-height: 1.4; font-weight: 650; }
    .es-choice-desc { font-size: 14px; line-height: 1.55; color: var(--es-ink-2); }
    .es-choice-indicator { position: absolute; right: 13px; top: 14px; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--es-border-strong); color: transparent; background: var(--es-surface); }
    .es-choice[data-state="checked"] .es-choice-indicator { border-color: var(--es-brand); background: var(--es-brand); color: var(--es-on-brand); }

    .es-root .es-switch {
      position: relative; width: 48px; height: 28px; padding: 0; border-radius: 999px; border: 1px solid var(--es-border-strong);
      background: var(--es-surface-2); cursor: pointer; flex-shrink: 0; transition: background-color 160ms ease, border-color 160ms ease;
    }
    .es-root .es-switch[data-state="checked"] { background: var(--es-brand); border-color: var(--es-brand); }
    .es-root .es-switch:disabled { opacity: 0.5; cursor: not-allowed; }
    .es-root .es-switch:focus-visible { outline: 2px solid color-mix(in srgb, var(--es-brand) 50%, transparent); outline-offset: 2px; }
    .es-switch-thumb {
      display: block; width: 22px; height: 22px; border-radius: 50%; background: var(--es-on-brand);
      box-shadow: 0 1px 3px color-mix(in srgb, var(--es-ink) 28%, transparent);
      transform: translateX(2px); transition: transform 160ms ease;
    }
    .es-root .es-switch[data-state="checked"] .es-switch-thumb { transform: translateX(22px); }

    .es-section-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px 16px; flex-wrap: wrap; }
    .es-toolbar-count { color: var(--es-ink-2); font-size: 14.5px; line-height: 1.5; }
    .es-toolbar-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .es-source-groups { display: flex; flex-direction: column; gap: 22px; }
    .es-group-label { font-size: 14px; font-weight: 680; color: var(--es-ink-2); margin-bottom: 10px; }
    .es-source-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .es-source { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; padding: 16px; border-radius: 15px; border: 1px solid var(--es-border); background: var(--es-surface); min-width: 0; }
    .es-source.is-on { border-color: color-mix(in srgb, var(--es-brand) 26%, var(--es-border)); background: color-mix(in srgb, var(--es-brand) 3%, var(--es-surface)); }
    .es-source-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
    .es-source-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .es-source-name { font-size: 16px; line-height: 1.4; font-weight: 660; }
    .es-source-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; overflow-wrap: anywhere; }
    .es-source-hint { margin: 0; color: var(--es-warn); font-size: 13.5px; line-height: 1.55; }
    .es-source-side { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; flex-shrink: 0; }
    .es-test-result { margin: 2px 0 0; font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; }
    .es-test-result.is-ok { color: var(--es-success); }
    .es-test-result.is-fail { color: var(--es-error); }

    .es-order-list { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-height: 380px; overflow: auto; }
    .es-order-row { display: flex; align-items: center; gap: 10px; min-height: 46px; padding: 0 4px 0 8px; border-radius: 10px; font-size: 14.5px; }
    .es-order-row:hover { background: var(--es-surface-2); }
    .es-order-row.is-off { color: var(--es-ink-2); }
    .es-order-index { width: 24px; text-align: right; font-size: 13.5px; color: var(--es-ink-2); font-variant-numeric: tabular-nums; }
    .es-order-name { flex: 1; min-width: 0; font-weight: 560; }
    .es-order-disabled { color: var(--es-ink-2); font-size: 13.5px; }
    .es-order-actions { display: flex; align-items: center; gap: 2px; flex-shrink: 0; }

    .es-panel { background: var(--es-surface); border: 1px solid var(--es-border); border-radius: 16px; padding: 18px 20px; min-width: 0; }
    .es-divided { padding-top: 2px; padding-bottom: 2px; }
    .es-divided > * + * { border-top: 1px solid var(--es-border); }
    .es-divided > .es-setting-row { padding-top: 18px; padding-bottom: 18px; }
    .es-integration-list { display: flex; flex-direction: column; gap: 2px; margin-top: 12px; }
    .es-integration-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 10px 0; }
    .es-integration-icon { width: 38px; height: 38px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--es-surface-2); color: var(--es-ink-2); }
    .es-integration-icon.is-on { background: color-mix(in srgb, var(--es-success) 12%, var(--es-surface)); color: var(--es-success); }
    .es-integration-main { display: flex; align-items: center; gap: 10px; flex: 1 1 180px; min-width: 0; flex-wrap: wrap; }
    .es-integration-name { font-size: 15.5px; font-weight: 620; }
    .es-tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .es-tool { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 15px 16px; border-radius: 14px; border: 1px solid var(--es-border); background: var(--es-surface); }
    .es-tool.is-on { border-color: color-mix(in srgb, var(--es-brand) 22%, var(--es-border)); }
    .es-tool-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .es-tool-name { font-size: 15.5px; line-height: 1.45; font-weight: 640; }
    .es-tool-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.58; }

    .es-setting-row { display: flex; align-items: flex-start; gap: 14px; padding: 16px 0; min-width: 0; }
    .es-setting-icon { width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--es-brand-soft); color: var(--es-brand); }
    .es-setting-copy { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
    .es-setting-title { font-size: 15.5px; line-height: 1.45; font-weight: 650; }
    .es-setting-desc { margin: 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; max-width: 72ch; }
    .es-setting-state { margin: 2px 0 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.55; }
    .es-setting-state.is-on { color: var(--es-success); }
    .es-cache-line { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 8px; color: var(--es-ink-2); font-size: 14px; }

    .es-reset-panel { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; background: var(--es-surface-2); }
    .es-reset-copy { min-width: 0; flex: 1 1 320px; }
    .es-reset-title { margin: 0; font-size: 17px; line-height: 1.4; font-weight: 680; }
    .es-reset-desc { margin: 4px 0 0; color: var(--es-ink-2); font-size: 14px; line-height: 1.6; max-width: 66ch; }
    .es-reset-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

    .es-state-box { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; max-width: 460px; padding: 28px; border-radius: 18px; border: 1px solid var(--es-border); background: var(--es-surface); color: var(--es-ink-2); font-size: 15px; }
    .es-state-box strong { color: var(--es-ink); font-size: 18px; }
    .es-state-box code { font-size: 13.5px; overflow-wrap: anywhere; }

    .es-root--embed { height: auto; background: transparent; }
    .es-summary { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; padding: 6px 2px; }
    .es-summary-main { display: flex; align-items: flex-start; gap: 14px; min-width: 0; flex: 1 1 320px; }
    .es-summary-mark { display: inline-flex; flex-shrink: 0; }
    .es-summary-copy { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
    .es-summary-title { margin: 0; font-size: 19px; line-height: 1.35; font-weight: 700; }
    .es-summary-desc { margin: 0; color: var(--es-ink-2); font-size: 14.5px; line-height: 1.6; max-width: 68ch; }
    .es-summary-chips { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
    .es-chip { display: inline-flex; align-items: center; gap: 6px; color: var(--es-ink-2); font-size: 13.5px; line-height: 1.4; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--es-border); background: var(--es-surface-2); }
    .es-chip.is-on { color: var(--es-success); border-color: color-mix(in srgb, var(--es-success) 24%, var(--es-border)); background: color-mix(in srgb, var(--es-success) 7%, var(--es-surface)); }

    @media (max-width: 900px) {
      .es-shell { padding: 22px 20px 36px; }
      .es-grid--3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .es-choice-grid { grid-template-columns: 1fr; }
      .es-choice { min-height: 0; }
      .es-strategy-list { grid-template-columns: 1fr; }
    }
    @media (max-width: 720px) {
      .es-shell { padding: 18px 14px 30px; gap: 14px; }
      .es-title { font-size: 23px; }
      .es-hero { padding: 22px 18px; border-radius: 18px; }
      .es-hero-title { font-size: 22px; }
      .es-hero-top { gap: 12px; }
      .es-hero-icon { width: 44px; height: 44px; border-radius: 13px; }
      .es-card { padding: 18px 16px; border-radius: 16px; }
      .es-section-inner { padding: 4px 16px 20px; }
      .es-root .es-section-trigger { padding: 14px 16px; gap: 12px; min-height: 70px; }
      .es-section-icon { width: 36px; height: 36px; border-radius: 11px; }
      .es-source-grid, .es-tool-grid, .es-grid--2, .es-grid--3 { grid-template-columns: 1fr; }
      .es-source { padding: 14px; }
      .es-panel { padding: 14px 16px; }
      .es-setting-row { gap: 12px; }
      .es-setting-icon { width: 36px; height: 36px; border-radius: 11px; }
      .es-head-actions { justify-content: flex-start; }
      .es-summary { align-items: flex-start; }
    }
    `;

    // src/client/beui-css.ts
    var BEUI_CSS = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-space-x-reverse:0;--tw-divide-x-reverse:0;--tw-border-style:solid;--tw-divide-y-reverse:0;--tw-leading:initial;--tw-font-weight:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-contain-size:initial;--tw-contain-layout:initial;--tw-contain-paint:initial;--tw-contain-style:initial}}}@layer theme{:root,:host{--spacing:.25rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--font-weight-medium:500;--radius-md:.375rem;--radius-lg:.5rem;--ease-in:cubic-bezier(.4, 0, 1, 1);--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--color-background:var(--es-surface);--color-foreground:var(--es-ink);--color-card:var(--es-surface);--color-card-foreground:var(--es-ink);--color-popover:var(--es-surface);--color-popover-foreground:var(--es-ink);--color-primary:var(--es-brand);--color-primary-foreground:var(--es-on-brand);--color-secondary:var(--es-surface-2);--color-secondary-foreground:var(--es-ink);--color-muted:var(--es-surface-2);--color-muted-foreground:var(--es-ink-2);--color-accent:var(--es-surface-2);--color-accent-foreground:var(--es-ink);--color-border:var(--es-border);--color-input:var(--es-border-strong);--color-ring:var(--es-brand);--color-destructive:var(--es-error);--color-success:var(--es-success)}}@layer base{.es-root button,.es-root input{color:inherit;font:inherit;background:0 0;border:0}.es-root *,.es-root :before,.es-root :after{border-style:solid;border-width:0}}@layer components;@layer utilities{.\\@container{container-type:inline-size}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.not-sr-only{clip-path:none;white-space:normal;width:auto;height:auto;margin:0;padding:0;position:static;overflow:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:0}.inset-y-0{inset-block:0}.top-0{top:0}.top-1{top:var(--spacing)}.top-1\\/2{top:50%}.top-full{top:100%}.right-0{right:0}.right-3{right:calc(var(--spacing) * 3)}.right-3\\.5{right:calc(var(--spacing) * 3.5)}.bottom-0{bottom:0}.bottom-full{bottom:100%}.left-0{left:0}.left-3{left:calc(var(--spacing) * 3)}.isolate{isolation:isolate}.isolation-auto{isolation:auto}.z-10{z-index:10}.z-20{z-index:20}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.mt-4{margin-top:calc(var(--spacing) * 4)}.mr-1{margin-right:var(--spacing)}.mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.-mb-px{margin-bottom:-1px}.block{display:block}.contents{display:contents}.flex{display:flex}.flow-root{display:flow-root}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.inline-grid{display:inline-grid}.inline-table{display:inline-table}.list-item{display:list-item}.table{display:table}.table-caption{display:table-caption}.table-cell{display:table-cell}.table-column{display:table-column}.table-column-group{display:table-column-group}.table-footer-group{display:table-footer-group}.table-header-group{display:table-header-group}.table-row{display:table-row}.table-row-group{display:table-row-group}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-full{height:100%}.h-px{height:1px}.min-h-4{min-height:calc(var(--spacing) * 4)}.min-h-\\[44px\\]{min-height:44px}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-8{width:calc(var(--spacing) * 8)}.w-9{width:calc(var(--spacing) * 9)}.w-10{width:calc(var(--spacing) * 10)}.w-full{width:100%}.w-max{width:max-content}.max-w-full{max-width:100%}.min-w-0{min-width:0}.flex-shrink,.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.border-collapse{border-collapse:collapse}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-3d{translate:var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)}.translate-none{translate:none}.scale-3d{scale:var(--tw-scale-x) var(--tw-scale-y) var(--tw-scale-z)}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.cursor-not-allowed{cursor:not-allowed}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x, ) var(--tw-pan-y, ) var(--tw-pinch-zoom, )}.resize{resize:both}.\\[scrollbar-width\\:none\\]{scrollbar-width:none}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.\\[gap\\:inherit\\]{gap:inherit}.gap-0{gap:0}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}:where(.space-y-reverse>:not(:last-child)){--tw-space-y-reverse:1}:where(.space-x-reverse>:not(:last-child)){--tw-space-x-reverse:1}:where(.divide-x>:not(:last-child)){--tw-divide-x-reverse:0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-y-reverse>:not(:last-child)){--tw-divide-y-reverse:1}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.\\[border-radius\\:inherit\\]{border-radius:inherit}.rounded{border-radius:.25rem}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-s{border-start-start-radius:.25rem;border-end-start-radius:.25rem}.rounded-ss{border-start-start-radius:.25rem}.rounded-e{border-start-end-radius:.25rem;border-end-end-radius:.25rem}.rounded-se{border-start-end-radius:.25rem}.rounded-ee{border-end-end-radius:.25rem}.rounded-es{border-end-start-radius:.25rem}.rounded-t{border-top-left-radius:.25rem;border-top-right-radius:.25rem}.rounded-l{border-top-left-radius:.25rem;border-bottom-left-radius:.25rem}.rounded-l-\\[inherit\\]{border-top-left-radius:inherit;border-bottom-left-radius:inherit}.rounded-l-full{border-top-left-radius:2147483647px;border-bottom-left-radius:2147483647px}.rounded-tl{border-top-left-radius:.25rem}.rounded-r{border-top-right-radius:.25rem;border-bottom-right-radius:.25rem}.rounded-r-\\[inherit\\]{border-top-right-radius:inherit;border-bottom-right-radius:inherit}.rounded-r-full{border-top-right-radius:2147483647px;border-bottom-right-radius:2147483647px}.rounded-tr{border-top-right-radius:.25rem}.rounded-b{border-bottom-right-radius:.25rem;border-bottom-left-radius:.25rem}.rounded-br{border-bottom-right-radius:.25rem}.rounded-bl{border-bottom-left-radius:.25rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-bs{border-block-start-style:var(--tw-border-style);border-block-start-width:1px}.border-be{border-block-end-style:var(--tw-border-style);border-block-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-border{border-color:var(--es-border)}.border-destructive{border-color:var(--es-error)}.border-foreground,.border-foreground\\/40{border-color:var(--es-ink)}@supports (color:color-mix(in lab, red, red)){.border-foreground\\/40{border-color:color-mix(in oklab, var(--es-ink) 40%, transparent)}}.bg-background,.bg-card{background-color:var(--es-surface)}.bg-current{background-color:currentColor}.bg-muted{background-color:var(--es-surface-2)}.bg-primary{background-color:var(--es-brand)}.bg-transparent{background-color:#0000}.\\[mask-image\\:linear-gradient\\(to_left\\,black\\,transparent\\)\\]{-webkit-mask-image:linear-gradient(270deg,#000,#0000);mask-image:linear-gradient(270deg,#000,#0000)}.\\[mask-image\\:linear-gradient\\(to_right\\,black\\,transparent\\)\\]{-webkit-mask-image:linear-gradient(90deg,#000,#0000);mask-image:linear-gradient(90deg,#000,#0000)}.bg-repeat{background-repeat:repeat}.mask-no-clip{-webkit-mask-clip:no-clip;mask-clip:no-clip}.mask-repeat{-webkit-mask-repeat:repeat;mask-repeat:repeat}.\\[padding\\:inherit\\]{padding:inherit}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-4{padding:calc(var(--spacing) * 4)}.px-1{padding-inline:var(--spacing)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.pt-1{padding-top:var(--spacing)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-3\\.5{padding-right:calc(var(--spacing) * 3.5)}.pr-10{padding-right:calc(var(--spacing) * 10)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-2\\.5{padding-bottom:calc(var(--spacing) * 2.5)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-3\\.5{padding-left:calc(var(--spacing) * 3.5)}.pl-10{padding-left:calc(var(--spacing) * 10)}.text-left{text-align:left}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-lg\\/7{font-size:var(--text-lg);line-height:calc(var(--spacing) * 7)}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.text-wrap{text-wrap:wrap}.text-clip{text-overflow:clip}.text-ellipsis{text-overflow:ellipsis}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-\\(--color-success\\){color:var(--color-success)}.text-destructive{color:var(--es-error)}.text-foreground{color:var(--es-ink)}.text-muted-foreground{color:var(--es-ink-2)}.text-primary-foreground{color:var(--es-on-brand)}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.not-italic{font-style:normal}.diagonal-fractions{--tw-numeric-fraction:diagonal-fractions;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.lining-nums{--tw-numeric-figure:lining-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.oldstyle-nums{--tw-numeric-figure:oldstyle-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.proportional-nums{--tw-numeric-spacing:proportional-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.slashed-zero{--tw-slashed-zero:slashed-zero;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.stacked-fractions{--tw-numeric-fraction:stacked-fractions;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.normal-nums{font-variant-numeric:normal}.line-through{text-decoration-line:line-through}.no-underline{text-decoration-line:none}.overline{text-decoration-line:overline}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.subpixel-antialiased{-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto}.caret-foreground{caret-color:var(--es-ink)}.opacity-60{opacity:.6}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-ring{--tw-inset-ring-shadow:inset 0 0 0 1px var(--tw-inset-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-destructive,.ring-destructive\\/25{--tw-ring-color:var(--es-error)}@supports (color:color-mix(in lab, red, red)){.ring-destructive\\/25{--tw-ring-color:color-mix(in oklab, var(--es-error) 25%, transparent)}}.ring-ring,.ring-ring\\/40{--tw-ring-color:var(--es-brand)}@supports (color:color-mix(in lab, red, red)){.ring-ring\\/40{--tw-ring-color:color-mix(in oklab, var(--es-brand) 40%, transparent)}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.grayscale{--tw-grayscale:grayscale(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.invert{--tw-invert:invert(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.sepia{--tw-sepia:sepia(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-blur-\\[2px\\]{--tw-backdrop-blur:blur(2px);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-grayscale{--tw-backdrop-grayscale:grayscale(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-invert{--tw-backdrop-invert:invert(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-sepia{--tw-backdrop-sepia:sepia(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-in{--tw-ease:var(--ease-in);transition-timing-function:var(--ease-in)}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.contain-layout{--tw-contain-layout:layout;contain:var(--tw-contain-size, ) var(--tw-contain-layout, ) var(--tw-contain-paint, ) var(--tw-contain-style, )}.contain-paint{--tw-contain-paint:paint;contain:var(--tw-contain-size, ) var(--tw-contain-layout, ) var(--tw-contain-paint, ) var(--tw-contain-style, )}.contain-size{--tw-contain-size:size;contain:var(--tw-contain-size, ) var(--tw-contain-layout, ) var(--tw-contain-paint, ) var(--tw-contain-style, )}.contain-style{--tw-contain-style:style;contain:var(--tw-contain-size, ) var(--tw-contain-layout, ) var(--tw-contain-paint, ) var(--tw-contain-style, )}.outline-none{--tw-outline-style:none;outline-style:none}.select-none{-webkit-user-select:none;user-select:none}:where(.divide-x-reverse>:not(:last-child)){--tw-divide-x-reverse:1}.ring-inset{--tw-ring-inset:inset}.placeholder\\:text-muted-foreground\\/60::placeholder{color:var(--es-ink-2)}@supports (color:color-mix(in lab, red, red)){.placeholder\\:text-muted-foreground\\/60::placeholder{color:color-mix(in oklab, var(--es-ink-2) 60%, transparent)}}@media (hover:hover){.hover\\:border-\\(--color-border-strong\\):hover{border-color:var(--color-border-strong)}.hover\\:border-border:hover{border-color:var(--es-border)}.hover\\:bg-muted:hover,.hover\\:bg-muted\\/60:hover{background-color:var(--es-surface-2)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-muted\\/60:hover{background-color:color-mix(in oklab, var(--es-surface-2) 60%, transparent)}}.hover\\:bg-primary\\/90:hover{background-color:var(--es-brand)}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-primary\\/90:hover{background-color:color-mix(in oklab, var(--es-brand) 90%, transparent)}}.hover\\:text-foreground:hover{color:var(--es-ink)}.hover\\:opacity-70:hover{opacity:.7}}.focus-visible\\:bg-muted:focus-visible{background-color:var(--es-surface-2)}.focus-visible\\:ring-2:focus-visible{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-foreground\\/20:focus-visible{--tw-ring-color:var(--es-ink)}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:ring-foreground\\/20:focus-visible{--tw-ring-color:color-mix(in oklab, var(--es-ink) 20%, transparent)}}.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:var(--es-brand)}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:ring-ring\\/40:focus-visible{--tw-ring-color:color-mix(in oklab, var(--es-brand) 40%, transparent)}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:-outline-offset-4:focus-visible{outline-offset:calc(4px * -1)}.focus-visible\\:outline-ring:focus-visible{outline-color:var(--es-brand)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-0:disabled{opacity:0}.disabled\\:opacity-50:disabled{opacity:.5}.\\[\\&_button\\]\\:grid button{display:grid}.\\[\\&_button\\]\\:size-11 button{width:calc(var(--spacing) * 11);height:calc(var(--spacing) * 11)}.\\[\\&_button\\]\\:place-items-center button{place-items:center}.\\[\\&_svg\\]\\:h-4 svg{height:calc(var(--spacing) * 4)}.\\[\\&_svg\\]\\:w-4 svg{width:calc(var(--spacing) * 4)}.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar{display:none}}.es-root button,.es-root input{font:inherit}.es-root{--color-background:var(--es-surface);--color-foreground:var(--es-ink);--color-card:var(--es-surface);--color-card-foreground:var(--es-ink);--color-popover:var(--es-surface);--color-popover-foreground:var(--es-ink);--color-primary:var(--es-brand);--color-primary-foreground:var(--es-on-brand);--color-secondary:var(--es-surface-2);--color-secondary-foreground:var(--es-ink);--color-muted:var(--es-surface-2);--color-muted-foreground:var(--es-ink-2);--color-accent:var(--es-surface-2);--color-accent-foreground:var(--es-ink);--color-border:var(--es-border);--color-input:var(--es-border-strong);--color-ring:var(--es-brand);--color-destructive:var(--es-error);--color-success:var(--es-success)}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-space-x-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-x-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-contain-size{syntax:\"*\";inherits:false}@property --tw-contain-layout{syntax:\"*\";inherits:false}@property --tw-contain-paint{syntax:\"*\";inherits:false}@property --tw-contain-style{syntax:\"*\";inherits:false}";

    // src/client/App.tsx
    function cloneSettings(settings) {
      return JSON.parse(JSON.stringify(settings));
    }
    function BrandMark({ size = 42 }) {
      return /* @__PURE__ */ (0, import_react57.createElement)("svg", { width: size, height: size, viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react57.createElement)("defs", null, /* @__PURE__ */ (0, import_react57.createElement)("linearGradient", { id: "es-mark-gradient", x1: "4", y1: "2", x2: "32", y2: "34", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ (0, import_react57.createElement)("stop", { stopColor: "#3B82F6" }), /* @__PURE__ */ (0, import_react57.createElement)("stop", { offset: "0.55", stopColor: "#2563EB" }), /* @__PURE__ */ (0, import_react57.createElement)("stop", { offset: "1", stopColor: "#06B6D4" }))), /* @__PURE__ */ (0, import_react57.createElement)("rect", { x: "2", y: "2", width: "32", height: "32", rx: "10", fill: "url(#es-mark-gradient)" }), /* @__PURE__ */ (0, import_react57.createElement)("circle", { cx: "16.2", cy: "16.2", r: "6.8", stroke: "white", strokeWidth: "2.6" }), /* @__PURE__ */ (0, import_react57.createElement)("path", { d: "M21.4 21.4L28.2 28.2", stroke: "white", strokeWidth: "3.2", strokeLinecap: "round" }), /* @__PURE__ */ (0, import_react57.createElement)("path", { d: "M16.2 11.8L17.35 14.95L20.5 16.1L17.35 17.25L16.2 20.4L15.05 17.25L11.9 16.1L15.05 14.95L16.2 11.8Z", fill: "white" }));
    }
    function resolveLang(localeId, uiLang) {
      if (uiLang === "zh" || uiLang === "en") return uiLang;
      const locale = String(localeId ?? "").trim().toLowerCase();
      if (locale.startsWith("zh")) return "zh";
      if (locale.startsWith("en")) return "en";
      if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("zh")) return "zh";
      return "en";
    }
    function errorText(error) {
      return error instanceof Error ? error.message : String(error);
    }
    function EasySearchApp({ localeId }) {
      const [state, setState] = (0, import_react57.useState)(null);
      const [saved, setSaved] = (0, import_react57.useState)(null);
      const [draft, setDraft] = (0, import_react57.useState)(null);
      const [loading, setLoading] = (0, import_react57.useState)(true);
      const [loadError, setLoadError] = (0, import_react57.useState)("");
      const [message, setMessage] = (0, import_react57.useState)(null);
      const [saving, setSaving] = (0, import_react57.useState)(false);
      const [providerBusy, setProviderBusy] = (0, import_react57.useState)(false);
      const [clearing, setClearing] = (0, import_react57.useState)(false);
      const [testing, setTesting] = (0, import_react57.useState)(false);
      const [quickTesting, setQuickTesting] = (0, import_react57.useState)(false);
      const [resetArmed, setResetArmed] = (0, import_react57.useState)(false);
      const [tab, setTab] = (0, import_react57.useState)("home");
      const [tests, setTests] = (0, import_react57.useState)({});
      const [testSummary, setTestSummary] = (0, import_react57.useState)("");
      const lang = resolveLang(localeId, draft?.uiLang ?? state?.settings.uiLang);
      const t = copyFor(lang);
      const adopt = (0, import_react57.useCallback)((next) => {
        setState(next);
        const snapshot = cloneSettings(next.settings);
        setSaved(snapshot);
        setDraft(cloneSettings(snapshot));
      }, []);
      const load = (0, import_react57.useCallback)(async (signal) => {
        setLoading(true);
        setLoadError("");
        try {
          const next = await fetchState(signal);
          adopt(next);
        } catch (error) {
          if (error?.name === "AbortError") return;
          setLoadError(errorText(error));
        } finally {
          setLoading(false);
        }
      }, [adopt]);
      (0, import_react57.useEffect)(() => {
        const controller = new AbortController();
        void load(controller.signal);
        return () => controller.abort();
      }, [load]);
      (0, import_react57.useEffect)(() => {
        if (!message || message.kind === "error") return void 0;
        const timer = window.setTimeout(() => setMessage(null), 5e3);
        return () => window.clearTimeout(timer);
      }, [message]);
      (0, import_react57.useEffect)(() => {
        if (!resetArmed) return void 0;
        const timer = window.setTimeout(() => setResetArmed(false), 6e3);
        return () => window.clearTimeout(timer);
      }, [resetArmed]);
      const dirtyPatch = (0, import_react57.useMemo)(
        () => saved && draft ? diffSettings(saved, draft) : {},
        [saved, draft]
      );
      const dirty = Object.keys(dirtyPatch).length > 0;
      const patchDraft = (0, import_react57.useCallback)((patch) => {
        if (!state?.writable) return;
        setDraft((current) => current ? { ...current, ...patch } : current);
        setResetArmed(false);
      }, [state?.writable]);
      const say = (kind, text) => setMessage({ kind, text });
      function discardDraft() {
        if (!saved) return;
        setDraft(cloneSettings(saved));
        setResetArmed(false);
        say("info", t.discardDone);
      }
      async function saveDraft() {
        if (!state || !draft || !saved || !state.writable) return false;
        const patch = diffSettings(saved, draft);
        if (Object.keys(patch).length === 0) return true;
        if (draft.enabledEngines.length === 0) {
          say("error", t.noEnabled);
          return false;
        }
        setSaving(true);
        try {
          const next = await saveSettings(patch, state.revision);
          adopt(next);
          say("success", t.saveSuccess);
          return true;
        } catch (error) {
          say("error", `${t.saveError}\uFF1A${errorText(error)}`);
          return false;
        } finally {
          setSaving(false);
        }
      }
      async function handleReset() {
        if (!state || !state.writable) return;
        if (!resetArmed) {
          setResetArmed(true);
          return;
        }
        setResetArmed(false);
        setSaving(true);
        try {
          const next = await resetSettings(state.revision);
          adopt(next);
          say("success", t.resetSuccess);
        } catch (error) {
          say("error", `${t.resetError}\uFF1A${errorText(error)}`);
        } finally {
          setSaving(false);
        }
      }
      async function handleProvider(kind, action) {
        if (!state || !draft || !saved || providerBusy) return;
        setProviderBusy(true);
        try {
          const patch = diffSettings(saved, draft);
          if (Object.keys(patch).length > 0) {
            if (draft.enabledEngines.length === 0) {
              say("error", t.noEnabled);
              return;
            }
            const savedState = await saveSettings(patch, state.revision);
            adopt(savedState);
          }
          const next = await setWebProvider({ [kind]: action });
          adopt(next);
          say("success", t.providerSuccess);
        } catch (error) {
          say("error", `${t.providerError}\uFF1A${errorText(error)}`);
        } finally {
          setProviderBusy(false);
        }
      }
      async function handleConnectAll() {
        if (!state || !draft || !saved || providerBusy) return;
        const payload = {};
        if (!state.integration.searchIntegrated) payload.search = "easy-search";
        if (!state.integration.fetchIntegrated) payload.fetch = "easy-search";
        if (Object.keys(payload).length === 0) return;
        setProviderBusy(true);
        try {
          const patch = diffSettings(saved, draft);
          if (Object.keys(patch).length > 0) {
            if (draft.enabledEngines.length === 0) {
              say("error", t.noEnabled);
              return;
            }
            const savedState = await saveSettings(patch, state.revision);
            adopt(savedState);
          }
          const next = await setWebProvider(payload);
          adopt(next);
          say("success", t.connectSuccess);
        } catch (error) {
          say("error", `${t.providerError}\uFF1A${errorText(error)}`);
        } finally {
          setProviderBusy(false);
        }
      }
      async function handleClearCache() {
        if (clearing) return;
        setClearing(true);
        try {
          const next = await clearCache();
          setState((current) => current ? { ...current, cacheSize: next.cacheSize, engines: next.engines } : current);
          say("success", t.cacheCleared);
        } catch (error) {
          say("error", `${t.cacheError}\uFF1A${errorText(error)}`);
        } finally {
          setClearing(false);
        }
      }
      async function handleTest(engines) {
        if (testing || engines.length === 0) return;
        setTesting(true);
        setTestSummary("");
        setTests((current) => {
          const next = { ...current };
          for (const id3 of engines) next[id3] = "pending";
          return next;
        });
        try {
          const result = await runEngineTest({ engines, query: "DeepSeek Harness" });
          setTests((current) => {
            const next = { ...current };
            for (const id3 of engines) delete next[id3];
            for (const item of result.results) next[item.engine] = item;
            return next;
          });
          setTestSummary(t.sources.testPassed(result.ok, result.tested));
        } catch (error) {
          setTests((current) => {
            const next = { ...current };
            for (const id3 of engines) if (next[id3] === "pending") delete next[id3];
            return next;
          });
          say("error", `${t.testError}\uFF1A${errorText(error)}`);
        } finally {
          setTesting(false);
        }
      }
      async function handleQuickTest() {
        if (quickTesting || !state || !draft) return;
        const enabled = new Set(draft.enabledEngines);
        const preferred = ["bing", "anysearch", "ddg", "exa", "tavily"].filter((id3) => enabled.has(id3));
        const picks = (preferred.length > 0 ? preferred : [...draft.enabledEngines]).slice(0, 3);
        if (picks.length === 0) {
          say("error", t.noEnabled);
          return;
        }
        setQuickTesting(true);
        try {
          const result = await runEngineTest({ engines: picks, query: "DeepSeek Harness" });
          say(result.ok > 0 ? "success" : "error", result.ok > 0 ? t.home.testOk : t.home.testFail);
        } catch (error) {
          say("error", `${t.testError}\uFF1A${errorText(error)}`);
        } finally {
          setQuickTesting(false);
        }
      }
      const styleNode = /* @__PURE__ */ (0, import_react57.createElement)("style", null, CSS2 + BEUI_CSS);
      if (loading && !state) {
        return /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-root es-root--center" }, styleNode, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-state-box", role: "status" }, /* @__PURE__ */ (0, import_react57.createElement)(LoaderCircle, { size: 26, className: "es-spin", "aria-hidden": "true" }), /* @__PURE__ */ (0, import_react57.createElement)("span", null, t.loading)));
      }
      if (!state || !draft || !saved) {
        return /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-root es-root--center" }, styleNode, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-state-box es-state-box--error", role: "alert" }, /* @__PURE__ */ (0, import_react57.createElement)("strong", null, t.loadError), loadError ? /* @__PURE__ */ (0, import_react57.createElement)("code", null, loadError) : null, /* @__PURE__ */ (0, import_react57.createElement)(Button, { variant: "primary", size: "md", onClick: () => void load() }, /* @__PURE__ */ (0, import_react57.createElement)(RefreshCw, { size: 16, "aria-hidden": "true" }), t.retry)));
      }
      return /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-root" }, styleNode, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-scroll" }, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-shell" }, /* @__PURE__ */ (0, import_react57.createElement)("header", { className: "es-header" }, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-brand" }, /* @__PURE__ */ (0, import_react57.createElement)("span", { className: "es-brand-mark" }, /* @__PURE__ */ (0, import_react57.createElement)(BrandMark, null)), /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-brand-copy" }, /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-title-row" }, /* @__PURE__ */ (0, import_react57.createElement)("h1", { className: "es-title" }, t.brand), /* @__PURE__ */ (0, import_react57.createElement)("span", { className: "es-version" }, t.version(state.version))), /* @__PURE__ */ (0, import_react57.createElement)("p", { className: "es-tagline" }, t.tagline))), /* @__PURE__ */ (0, import_react57.createElement)("div", { className: "es-head-actions" }, dirty ? /* @__PURE__ */ (0, import_react57.createElement)("span", { className: "es-unsaved", role: "status" }, t.unsaved) : null, dirty ? /* @__PURE__ */ (0, import_react57.createElement)(Button, { variant: "ghost", size: "md", disabled: saving || !state.writable, onClick: discardDraft }, /* @__PURE__ */ (0, import_react57.createElement)(Undo2, { size: 16, "aria-hidden": "true" }), t.discard) : null, dirty ? /* @__PURE__ */ (0, import_react57.createElement)(Button, { variant: "primary", size: "md", disabled: saving || !state.writable, onClick: () => void saveDraft() }, saving ? /* @__PURE__ */ (0, import_react57.createElement)(LoaderCircle, { size: 16, className: "es-spin", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_react57.createElement)(Save, { size: 16, "aria-hidden": "true" }), saving ? t.saving : t.save) : null)), !state.writable ? /* @__PURE__ */ (0, import_react57.createElement)("p", { className: "es-inline-warning" }, t.readOnly) : null, message ? /* @__PURE__ */ (0, import_react57.createElement)(
        Message,
        {
          kind: message.kind,
          text: message.text,
          onClose: () => setMessage(null),
          closeLabel: t.close
        }
      ) : null, /* @__PURE__ */ (0, import_react57.createElement)(Tabs, { value: tab, onValueChange: setTab, variant: "segment", className: "es-tabs-root" }, /* @__PURE__ */ (0, import_react57.createElement)(TabsList, { className: "es-tabs-list", wrapperClassName: "es-tabs-list-wrap" }, /* @__PURE__ */ (0, import_react57.createElement)(TabsTrigger, { value: "home", className: "es-tab-trigger", icon: /* @__PURE__ */ (0, import_react57.createElement)(Sparkles, { size: 16, "aria-hidden": "true" }) }, t.tabs.home), /* @__PURE__ */ (0, import_react57.createElement)(TabsTrigger, { value: "advanced", className: "es-tab-trigger", icon: /* @__PURE__ */ (0, import_react57.createElement)(SlidersHorizontal, { size: 16, "aria-hidden": "true" }) }, t.tabs.advanced)), /* @__PURE__ */ (0, import_react57.createElement)(TabsContent, { value: "home", className: "es-tab-panel" }, /* @__PURE__ */ (0, import_react57.createElement)(
        HomeTab,
        {
          t,
          state,
          draft,
          providerBusy,
          quickTesting,
          onConnect: () => void handleConnectAll(),
          onTest: () => void handleQuickTest(),
          onOpenAdvanced: () => setTab("advanced")
        }
      )), /* @__PURE__ */ (0, import_react57.createElement)(TabsContent, { value: "advanced", className: "es-tab-panel" }, /* @__PURE__ */ (0, import_react57.createElement)(
        AdvancedTab,
        {
          lang,
          t,
          state,
          draft,
          patchDraft,
          tests,
          testing,
          testSummary,
          onTest: (engines) => void handleTest(engines),
          providerBusy,
          onProvider: (kind, action) => void handleProvider(kind, action),
          clearing,
          onClearCache: () => void handleClearCache(),
          saving,
          resetArmed,
          onReset: () => void handleReset(),
          onCancelReset: () => setResetArmed(false)
        }
      ))))));
    }

    // src/client/PluginSummary.tsx
    var import_react58 = require("react");
    function BrandMark2({ size = 30 }) {
      return /* @__PURE__ */ (0, import_react58.createElement)("svg", { width: size, height: size, viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react58.createElement)("defs", null, /* @__PURE__ */ (0, import_react58.createElement)("linearGradient", { id: "es-summary-gradient", x1: "4", y1: "2", x2: "32", y2: "34", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ (0, import_react58.createElement)("stop", { stopColor: "#3B82F6" }), /* @__PURE__ */ (0, import_react58.createElement)("stop", { offset: "0.55", stopColor: "#2563EB" }), /* @__PURE__ */ (0, import_react58.createElement)("stop", { offset: "1", stopColor: "#06B6D4" }))), /* @__PURE__ */ (0, import_react58.createElement)("rect", { x: "2", y: "2", width: "32", height: "32", rx: "10", fill: "url(#es-summary-gradient)" }), /* @__PURE__ */ (0, import_react58.createElement)("circle", { cx: "16.2", cy: "16.2", r: "6.8", stroke: "white", strokeWidth: "2.6" }), /* @__PURE__ */ (0, import_react58.createElement)("path", { d: "M21.4 21.4L28.2 28.2", stroke: "white", strokeWidth: "3.2", strokeLinecap: "round" }), /* @__PURE__ */ (0, import_react58.createElement)("path", { d: "M16.2 11.8L17.35 14.95L20.5 16.1L17.35 17.25L16.2 20.4L15.05 17.25L11.9 16.1L15.05 14.95L16.2 11.8Z", fill: "white" }));
    }
    function PluginSummary({ localeId, onOpen }) {
      const [state, setState] = (0, import_react58.useState)(null);
      (0, import_react58.useEffect)(() => {
        const controller = new AbortController();
        fetchState(controller.signal).then(setState).catch(() => {
        });
        return () => controller.abort();
      }, []);
      const lang = String(localeId ?? navigator.language ?? "").toLowerCase().startsWith("en") ? "en" : "zh";
      const t = copyFor(lang);
      return /* @__PURE__ */ (0, import_react58.createElement)("div", { className: "es-root es-root--embed" }, /* @__PURE__ */ (0, import_react58.createElement)("style", null, CSS2 + BEUI_CSS), /* @__PURE__ */ (0, import_react58.createElement)("div", { className: "es-summary" }, /* @__PURE__ */ (0, import_react58.createElement)("div", { className: "es-summary-main" }, /* @__PURE__ */ (0, import_react58.createElement)("span", { className: "es-summary-mark" }, /* @__PURE__ */ (0, import_react58.createElement)(BrandMark2, null)), /* @__PURE__ */ (0, import_react58.createElement)("div", { className: "es-summary-copy" }, /* @__PURE__ */ (0, import_react58.createElement)("h3", { className: "es-summary-title" }, t.brand), /* @__PURE__ */ (0, import_react58.createElement)("p", { className: "es-summary-desc" }, t.embed.summary), state ? /* @__PURE__ */ (0, import_react58.createElement)("div", { className: "es-summary-chips" }, /* @__PURE__ */ (0, import_react58.createElement)("span", { className: `es-chip${state.integration.searchIntegrated ? " is-on" : ""}` }, /* @__PURE__ */ (0, import_react58.createElement)(Search, { size: 14, "aria-hidden": "true" }), t.integration.search, " \xB7 ", state.integration.searchIntegrated ? t.integration.integrated : t.integration.native), /* @__PURE__ */ (0, import_react58.createElement)("span", { className: `es-chip${state.integration.fetchIntegrated ? " is-on" : ""}` }, /* @__PURE__ */ (0, import_react58.createElement)(Wrench, { size: 14, "aria-hidden": "true" }), t.integration.fetch, " \xB7 ", state.integration.fetchIntegrated ? t.integration.integrated : t.integration.native)) : null)), /* @__PURE__ */ (0, import_react58.createElement)(Button, { variant: "secondary", size: "md", onClick: onOpen }, t.embed.open, /* @__PURE__ */ (0, import_react58.createElement)(ArrowUpRight, { size: 16, "aria-hidden": "true" }))));
    }

    // src/client/plugin.tsx
    var PANEL_ID = "dsh-easy-search";
    var NS = "easy-search";
    function localeIdOf(ctx) {
      try {
        const snapshot = ctx.locale?.getSnapshot?.();
        const id3 = snapshot?.id ?? snapshot?.locale ?? snapshot?.language;
        if (typeof id3 === "string" && id3) return id3;
      } catch {
      }
      try {
        const locale = ctx.get?.("locale");
        const id3 = locale?.getSnapshot?.()?.id;
        if (typeof id3 === "string" && id3) return id3;
      } catch {
      }
      return typeof navigator !== "undefined" ? navigator.language : "zh-CN";
    }
    function panelLabel(localeId) {
      const lang = String(localeId).toLowerCase().startsWith("zh") ? "zh" : "en";
      return lang === "zh" ? "\u5C0F\u6D0B Easy Search" : "Easy Search";
    }
    function PanelGlyph({ size = 18 }) {
      return /* @__PURE__ */ (0, import_react59.createElement)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ (0, import_react59.createElement)("circle", { cx: "10.6", cy: "10.6", r: "6.1", stroke: "currentColor", strokeWidth: "1.9" }), /* @__PURE__ */ (0, import_react59.createElement)("path", { d: "M15.3 15.3L20.2 20.2", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round" }), /* @__PURE__ */ (0, import_react59.createElement)("path", { d: "M10.6 7.6L11.45 9.75L13.6 10.6L11.45 11.45L10.6 13.6L9.75 11.45L7.6 10.6L9.75 9.75L10.6 7.6Z", fill: "currentColor" }));
    }
    function PanelIcon(props = {}) {
      const size = typeof props === "number" ? props : props?.size ?? 18;
      return /* @__PURE__ */ (0, import_react59.createElement)(PanelGlyph, { size });
    }
    function createPlugin() {
      return {
        inject: ["slots", "commandUi", "locale"],
        apply(ctx) {
          const getLocaleId = () => localeIdOf(ctx);
          const openPanel = () => {
            try {
              ctx.get?.("layout")?.selectPanel?.(PANEL_ID);
            } catch {
            }
          };
          const Page = () => /* @__PURE__ */ (0, import_react59.createElement)(EasySearchApp, { localeId: getLocaleId() });
          const Summary = () => /* @__PURE__ */ (0, import_react59.createElement)(PluginSummary, { localeId: getLocaleId(), onOpen: openPanel });
          const CardSlot = (slotProps) => {
            if (slotProps?.view === "summary") return /* @__PURE__ */ (0, import_react59.createElement)(Summary, null);
            return /* @__PURE__ */ (0, import_react59.createElement)(Page, null);
          };
          ctx.slots.inject("sidebar.panellist", () => ctx.slots.register(
            {
              name: "sidebar.panellist",
              id: PANEL_ID,
              order: 30,
              label: () => panelLabel(getLocaleId())
            },
            PanelIcon
          ));
          ctx.slots.inject("main", () => ctx.slots.register(
            { name: "main", key: PANEL_ID },
            Page
          ));
          ctx.slots.inject("plugins.row.config", () => ctx.slots.register(
            { name: "plugins.row.config", key: `${PANEL_ID}#${NS}` },
            CardSlot
          ));
          ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register(
            { name: "plugins.bundle.config", key: PANEL_ID },
            CardSlot
          ));
          ctx.inject?.(["commandUi"], (sctx) => {
            const command = sctx.get?.("commandUi") ?? sctx.commandUi;
            if (!command || typeof command.register !== "function") return;
            sctx.effect?.(() => {
              const disposeOpen = command.register({
                name: "easy-search",
                description: () => {
                  const lang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
                  return lang === "zh" ? "\u6253\u5F00 Easy Search \u63A7\u5236\u9762\u677F" : "Open Easy Search control panel";
                },
                available: () => true,
                ui: { kind: "action", run: openPanel }
              });
              const disposeEngine = command.register({
                name: "easy-search-engine",
                description: () => {
                  const lang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
                  return lang === "zh" ? "\u5FEB\u901F\u5207\u6362\u641C\u7D22\u65B9\u5F0F\uFF08\u4FDD\u6301\u81EA\u52A8\u5373\u53EF\uFF09" : "Quickly switch the search approach (automatic suits most questions)";
                },
                available: () => true,
                ui: {
                  kind: "popupSelect",
                  options: async () => {
                    const state = await fetchState();
                    const lang = getLocaleId().toLowerCase().startsWith("zh") ? "zh" : "en";
                    const copy = copyFor(lang);
                    const current = state.settings.provider;
                    const engineById = new Map(state.engines.map((engine) => [engine.id, engine]));
                    const base = [
                      { id: "auto", label: copy.strategy.auto, detail: copy.strategy.autoDesc },
                      { id: "multi", label: copy.strategy.multi, detail: copy.strategy.multiDesc }
                    ];
                    const engineRows = state.settings.enabledEngines.map((id3) => {
                      const engine = engineById.get(id3);
                      return {
                        id: id3,
                        label: engine ? lang === "zh" ? engine.labelZh || engine.label : engine.label : id3,
                        detail: id3 === current ? lang === "zh" ? "\u5F53\u524D" : "Current" : void 0,
                        active: id3 === current
                      };
                    });
                    return [...base.map((item) => ({ ...item, active: item.id === current, detail: item.id === current ? lang === "zh" ? "\u5F53\u524D" : "Current" : item.detail })), ...engineRows];
                  },
                  onSelect: async (option) => {
                    const id3 = String(option?.id ?? "");
                    if (!id3) return;
                    const state = await fetchState();
                    await saveSettings({ provider: id3 }, state.revision);
                  }
                }
              });
              return () => {
                try {
                  disposeOpen?.();
                } catch {
                }
                try {
                  disposeEngine?.();
                } catch {
                }
              };
            }, "easy-search: slash commands");
          });
        }
      };
    }

    // src/client/index.tsx
    var index_default = createPlugin();
    const value = module.exports
    return value && value.default ? value.default : value
  },
})
