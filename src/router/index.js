import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  { path: "/", name: "Home", component: () => import("../views/Home.vue") },
  {
    path: "/json",
    name: "JsonFormatter",
    component: () => import("../views/JsonFormatter.vue"),
  },
  {
    path: "/base64",
    name: "Base64",
    component: () => import("../views/Base64Tool.vue"),
  },
  {
    path: "/url",
    name: "UrlEncode",
    component: () => import("../views/UrlEncode.vue"),
  },
  {
    path: "/timestamp",
    name: "Timestamp",
    component: () => import("../views/Timestamp.vue"),
  },
  {
    path: "/color",
    name: "ColorPicker",
    component: () => import("../views/ColorPicker.vue"),
  },
  {
    path: "/qrcode",
    name: "QRCode",
    component: () => import("../views/QRCodeGen.vue"),
  },
  {
    path: "/regex",
    name: "Regex",
    component: () => import("../views/RegexTester.vue"),
  },
  {
    path: "/hash",
    name: "Hash",
    component: () => import("../views/HashTool.vue"),
  },
  {
    path: "/uuid",
    name: "UUID",
    component: () => import("../views/UUIDGen.vue"),
  },
  {
    path: "/diff",
    name: "TextDiff",
    component: () => import("../views/TextDiff.vue"),
  },
  {
    path: "/markdown",
    name: "Markdown",
    component: () => import("../views/MarkdownPreview.vue"),
  },
  {
    path: "/lorem",
    name: "Lorem",
    component: () => import("../views/LoremIpsum.vue"),
  },
  {
    path: "/password",
    name: "Password",
    component: () => import("../views/PasswordGen.vue"),
  },
  {
    path: "/number",
    name: "NumberConvert",
    component: () => import("../views/NumberConvert.vue"),
  },
  {
    path: "/css-unit",
    name: "CssUnit",
    component: () => import("../views/CssUnitConvert.vue"),
  },
  {
    path: "/image",
    name: "ImageTool",
    component: () => import("../views/ImageTool.vue"),
  },
  {
    path: "/html-escape",
    name: "HtmlEscape",
    component: () => import("../views/HtmlEscape.vue"),
  },
  {
    path: "/case",
    name: "CaseConvert",
    component: () => import("../views/CaseConvert.vue"),
  },
  {
    path: "/jwt",
    name: "JWT",
    component: () => import("../views/JWTDecoder.vue"),
  },
  {
    path: "/idcard",
    name: "IdCard",
    component: () => import("../views/IdCardTool.vue"),
  },
  {
    path: "/license-plate",
    name: "LicensePlate",
    component: () => import("../views/LicensePlate.vue"),
  },
  {
    path: "/vin",
    name: "VIN",
    component: () => import("../views/VinCheck.vue"),
  },
];

export default createRouter({
  history: createWebHashHistory(),
  base: "/qianduantools/",
  routes,
});
