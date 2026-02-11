<script setup>
import { RouterLink, RouterView } from "vue-router";

const tools = [
  { path: "/", icon: "🏠", name: "首页" },
  { path: "/json", icon: "📋", name: "JSON格式化" },
  { path: "/base64", icon: "🔐", name: "Base64编解码" },
  { path: "/url", icon: "🔗", name: "URL编解码" },
  { path: "/timestamp", icon: "⏰", name: "时间戳转换" },
  { path: "/color", icon: "🎨", name: "颜色转换" },
  { path: "/qrcode", icon: "📱", name: "二维码生成" },
  { path: "/regex", icon: "🔍", name: "正则测试" },
  { path: "/hash", icon: "🔒", name: "Hash加密" },
  { path: "/uuid", icon: "🆔", name: "UUID生成" },
  { path: "/diff", icon: "📝", name: "文本对比" },
  { path: "/markdown", icon: "📄", name: "Markdown预览" },
  { path: "/lorem", icon: "📰", name: "占位文本" },
  { path: "/password", icon: "🔑", name: "密码生成" },
  { path: "/number", icon: "🔢", name: "进制转换" },
  { path: "/css-unit", icon: "📐", name: "CSS单位转换" },
  { path: "/image", icon: "🖼️", name: "图片工具" },
  { path: "/html-escape", icon: "🏷️", name: "HTML转义" },
  { path: "/case", icon: "🔤", name: "大小写转换" },
  { path: "/jwt", icon: "🎫", name: "JWT解析" },
  { path: "/idcard", icon: "🪪", name: "身份证工具" },
  { path: "/license-plate", icon: "🚗", name: "车牌号校验" },
  { path: "/vin", icon: "🚙", name: "车架号校验" },
];
</script>

<template>
  <div class="app-container">
    <aside class="sidebar">
      <h1>🧰 前端工具箱</h1>
      <ul class="nav-list">
        <li v-for="tool in tools" :key="tool.path">
          <RouterLink :to="tool.path">
            <span>{{ tool.icon }}</span>
            <span>{{ tool.name }}</span>
          </RouterLink>
        </li>
      </ul>
    </aside>
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>
