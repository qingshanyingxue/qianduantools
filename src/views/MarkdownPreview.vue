<script setup>
import { ref, computed } from "vue";
import { marked } from "marked";
import { useClipboard } from "../composables/useClipboard";

const input = ref(`# Markdown 预览

## 功能特性

- **粗体文本**
- *斜体文本*
- ~~删除线~~
- \`行内代码\`

### 代码块

\`\`\`javascript
const hello = 'world';
console.log(hello);
\`\`\`

### 列表

1. 有序列表项1
2. 有序列表项2

- 无序列表项
- 无序列表项

#### 任务列表

- [x] 已完成任务
- [ ] 未完成任务

##### 嵌套列表

- 第一层
  - 第二层
    - 第三层

###### 六级标题

### 引用

> 这是一段引用文本
> 可以多行

### 分割线

---

### 链接和图片

[链接文本](https://example.com)

![示例图片](https://picsum.photos/200/100)

自动链接: https://example.com

### 表格

| 左对齐 | 居中 | 右对齐 |
|:-------|:----:|-------:|
| A      | B    | C      |
| D      | E    | F      |

### 脚注

这是一个脚注示例[^1]

[^1]: 这是脚注内容
`);

const { copied, copy } = useClipboard();

// 配置 marked
marked.setOptions({
  breaks: true,
  gfm: true,
});

const html = computed(() => marked(input.value));
</script>

<template>
  <div class="tool-card">
    <h2>📄 Markdown预览</h2>
    <div class="grid-2">
      <div class="input-group">
        <label>Markdown</label>
        <textarea
          v-model="input"
          rows="20"
          style="font-family: monospace"
        ></textarea>
      </div>
      <div>
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 6px;
          "
        >
          <label style="font-weight: 500; color: var(--text-secondary)"
            >预览</label
          >
          <button
            class="btn btn-secondary"
            style="padding: 4px 12px"
            @click="copy(html)"
          >
            {{ copied ? "已复制!" : "复制HTML" }}
          </button>
        </div>
        <div
          class="result-box markdown-body"
          style="min-height: 400px"
          v-html="html"
        ></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3),
.markdown-body :deep(h4),
.markdown-body :deep(h5),
.markdown-body :deep(h6) {
  margin: 16px 0 8px;
  font-weight: 600;
}
.markdown-body :deep(h1) {
  font-size: 1.75rem;
}
.markdown-body :deep(h2) {
  font-size: 1.5rem;
}
.markdown-body :deep(h3) {
  font-size: 1.25rem;
}
.markdown-body :deep(h4) {
  font-size: 1.1rem;
}
.markdown-body :deep(h5) {
  font-size: 1rem;
}
.markdown-body :deep(h6) {
  font-size: 0.9rem;
  color: #64748b;
}

.markdown-body :deep(p) {
  margin: 8px 0;
}

.markdown-body :deep(pre) {
  background: #1e293b;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 12px 0;
}

.markdown-body :deep(code) {
  background: #e2e8f0;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: "Monaco", "Menlo", monospace;
  font-size: 0.9em;
}

.markdown-body :deep(pre code) {
  background: transparent;
  padding: 0;
}

.markdown-body :deep(blockquote) {
  border-left: 4px solid #4f46e5;
  padding-left: 16px;
  color: #64748b;
  margin: 16px 0;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  padding-left: 24px;
  margin: 8px 0;
}

.markdown-body :deep(li) {
  margin: 4px 0;
}

.markdown-body :deep(table) {
  border-collapse: collapse;
  width: 100%;
  margin: 12px 0;
}

.markdown-body :deep(th),
.markdown-body :deep(td) {
  border: 1px solid #e2e8f0;
  padding: 8px 12px;
}

.markdown-body :deep(th) {
  background: #f8fafc;
  font-weight: 600;
}

.markdown-body :deep(hr) {
  border: none;
  border-top: 2px solid #e2e8f0;
  margin: 20px 0;
}

.markdown-body :deep(a) {
  color: #4f46e5;
}

.markdown-body :deep(img) {
  max-width: 100%;
  border-radius: 8px;
  margin: 8px 0;
}

.markdown-body :deep(input[type="checkbox"]) {
  margin-right: 6px;
}

.markdown-body :deep(del) {
  color: #94a3b8;
}
</style>
