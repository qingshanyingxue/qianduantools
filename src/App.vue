<script setup>
import { RouterLink, RouterView } from "vue-router";
const relatedLinks = {
  图片处理网站: "https://qingshanyingxue.com/image/",
  音乐环绕音效处理: "https://qingshanyingxue.com/music2/",
  json处理: "https://qingshanyingxue.com/json/",
  ppt制作: "https://qingshanyingxue.com/ppt/",
  pdf视频处理: "https://qingshanyingxue.com/tools/",
  前端工具: "https://qingshanyingxue.com/qianduantools/",
};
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
  <div class="app">
    <div style="display: flex">
      <aside>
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
    <footer class="related-links">
      <p style="color: #888; margin-bottom: 12px; font-size: 14px">相关工具</p>
      <div class="related-links-grid">
        <a
          v-for="(url, name) in relatedLinks"
          :key="name"
          :href="url"
          target="_blank"
          rel="noopener noreferrer"
          class="related-link-item"
          >{{ name }}</a
        >
      </div>
    </footer>
  </div>
</template>
<style scoped>
.related-links {
  margin-top: 30px;
  padding: 20px;
  background: #16213e;
  border-radius: 16px;
  text-align: center;
}
.related-links-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}
.related-link-item {
  padding: 8px 18px;
  background: #2d2d44;
  color: #aaa;
  border-radius: 8px;
  text-decoration: none;
  font-size: 13px;
  transition: all 0.3s;
}
.related-link-item:hover {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
}
</style>
