<script setup>
import { RouterLink } from "vue-router";

const tools = [
  {
    path: "/json",
    icon: "📋",
    name: "JSON格式化",
    desc: "格式化、压缩、校验JSON",
  },
  {
    path: "/base64",
    icon: "🔐",
    name: "Base64编解码",
    desc: "文本与Base64互转",
  },
  { path: "/url", icon: "🔗", name: "URL编解码", desc: "URL编码与解码" },
  {
    path: "/timestamp",
    icon: "⏰",
    name: "时间戳转换",
    desc: "时间戳与日期互转",
  },
  { path: "/color", icon: "🎨", name: "颜色转换", desc: "HEX/RGB/HSL转换" },
  { path: "/qrcode", icon: "📱", name: "二维码生成", desc: "生成自定义二维码" },
  { path: "/regex", icon: "🔍", name: "正则测试", desc: "正则表达式测试" },
  { path: "/hash", icon: "🔒", name: "Hash加密", desc: "MD5/SHA加密" },
  { path: "/uuid", icon: "🆔", name: "UUID生成", desc: "批量生成UUID" },
  { path: "/diff", icon: "📝", name: "文本对比", desc: "对比两段文本差异" },
  {
    path: "/markdown",
    icon: "📄",
    name: "Markdown预览",
    desc: "实时预览Markdown",
  },
  { path: "/lorem", icon: "📰", name: "占位文本", desc: "生成Lorem Ipsum" },
  { path: "/password", icon: "🔑", name: "密码生成", desc: "生成随机密码" },
  { path: "/number", icon: "🔢", name: "进制转换", desc: "二/八/十/十六进制" },
  { path: "/css-unit", icon: "📐", name: "CSS单位转换", desc: "px/rem/em转换" },
  { path: "/image", icon: "🖼️", name: "图片工具", desc: "图片压缩/转Base64" },
  {
    path: "/html-escape",
    icon: "🏷️",
    name: "HTML转义",
    desc: "HTML实体编解码",
  },
  { path: "/case", icon: "🔤", name: "大小写转换", desc: "多种命名格式转换" },
  { path: "/jwt", icon: "🎫", name: "JWT解析", desc: "解析JWT Token" },
  { path: "/idcard", icon: "🪪", name: "身份证工具", desc: "身份证校验与生成" },
  {
    path: "/license-plate",
    icon: "🚗",
    name: "车牌号校验",
    desc: "各类车牌格式校验",
  },
  { path: "/vin", icon: "🚙", name: "车架号校验", desc: "VIN码校验与解析" },
];
</script>

<template>
  <div>
    <h2 style="margin-bottom: 24px">🧰 欢迎使用前端工具箱</h2>
    <div class="home-grid">
      <RouterLink
        v-for="tool in tools"
        :key="tool.path"
        :to="tool.path"
        class="home-card"
      >
        <div class="icon">{{ tool.icon }}</div>
        <h3>{{ tool.name }}</h3>
        <p>{{ tool.desc }}</p>
      </RouterLink>
    </div>
  </div>
</template>
