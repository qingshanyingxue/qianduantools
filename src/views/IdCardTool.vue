<script setup>
import { ref, computed } from "vue";
import { useClipboard } from "../composables/useClipboard";

const idCard = ref("");
const { copied, copy } = useClipboard();

// 省份代码
const provinces = {
  11: "北京",
  12: "天津",
  13: "河北",
  14: "山西",
  15: "内蒙古",
  21: "辽宁",
  22: "吉林",
  23: "黑龙江",
  31: "上海",
  32: "江苏",
  33: "浙江",
  34: "安徽",
  35: "福建",
  36: "江西",
  37: "山东",
  41: "河南",
  42: "湖北",
  43: "湖南",
  44: "广东",
  45: "广西",
  46: "海南",
  50: "重庆",
  51: "四川",
  52: "贵州",
  53: "云南",
  54: "西藏",
  61: "陕西",
  62: "甘肃",
  63: "青海",
  64: "宁夏",
  65: "新疆",
  71: "台湾",
  81: "香港",
  82: "澳门",
};

// 校验权重
const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
const checkCodes = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];

const calcCheckCode = (id17) => {
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += parseInt(id17[i]) * weights[i];
  }
  return checkCodes[sum % 11];
};

const validateResult = computed(() => {
  const id = idCard.value.trim().toUpperCase();
  if (!id) return null;

  const errors = [];
  const info = {};

  // 长度检查
  if (id.length !== 18) {
    errors.push("身份证号必须为18位");
    return { valid: false, errors, info };
  }

  // 格式检查
  if (!/^\d{17}[\dX]$/.test(id)) {
    errors.push("格式错误：前17位必须为数字，最后一位为数字或X");
    return { valid: false, errors, info };
  }

  // 省份检查
  const provinceCode = parseInt(id.substring(0, 2));
  if (!provinces[provinceCode]) {
    errors.push("省份代码无效");
  } else {
    info.province = provinces[provinceCode];
  }

  // 出生日期检查
  const year = parseInt(id.substring(6, 10));
  const month = parseInt(id.substring(10, 12));
  const day = parseInt(id.substring(12, 14));
  const birthDate = new Date(year, month - 1, day);

  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    errors.push("出生日期无效");
  } else {
    info.birthday = `${year}年${month}月${day}日`;
    info.age = new Date().getFullYear() - year;
  }

  // 性别
  info.gender = parseInt(id[16]) % 2 === 1 ? "男" : "女";

  // 校验码检查
  const expectedCheck = calcCheckCode(id.substring(0, 17));
  if (id[17] !== expectedCheck) {
    errors.push(`校验码错误，应为 ${expectedCheck}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    info,
  };
});

// 生成身份证
const genProvince = ref("11");
const genYear = ref(1990);
const genMonth = ref(1);
const genDay = ref(1);
const genGender = ref("1");
const generatedIds = ref([]);

const generateId = () => {
  const results = [];
  for (let i = 0; i < 5; i++) {
    // 地区码 (使用省份 + 随机市区)
    const areaCode =
      genProvince.value +
      String(Math.floor(Math.random() * 90) + 10).padStart(2, "0") +
      String(Math.floor(Math.random() * 90) + 10).padStart(2, "0");

    // 出生日期
    const birth = `${genYear.value}${String(genMonth.value).padStart(2, "0")}${String(genDay.value).padStart(2, "0")}`;

    // 顺序码 (奇数男，偶数女)
    let seq = Math.floor(Math.random() * 500) * 2;
    if (genGender.value === "1") seq += 1;
    const seqCode = String(seq).padStart(3, "0");

    const id17 = areaCode + birth + seqCode;
    const checkCode = calcCheckCode(id17);

    results.push(id17 + checkCode);
  }
  generatedIds.value = results;
};
</script>

<template>
  <div class="tool-card">
    <h2>🪪 身份证工具</h2>

    <!-- 校验部分 -->
    <div style="margin-bottom: 30px">
      <h3 style="margin-bottom: 16px; font-size: 1.1rem">身份证校验</h3>
      <div class="input-group">
        <label>输入身份证号</label>
        <input
          v-model="idCard"
          type="text"
          placeholder="输入18位身份证号..."
          maxlength="18"
        />
      </div>

      <div
        v-if="validateResult"
        class="result-box"
        :style="{ background: validateResult.valid ? '#dcfce7' : '#fee2e2' }"
      >
        <div style="font-weight: bold; margin-bottom: 10px">
          {{ validateResult.valid ? "✅ 身份证号有效" : "❌ 身份证号无效" }}
        </div>
        <div v-if="validateResult.errors.length">
          <div
            v-for="err in validateResult.errors"
            :key="err"
            style="color: var(--error)"
          >
            • {{ err }}
          </div>
        </div>
        <div
          v-if="Object.keys(validateResult.info).length"
          style="margin-top: 10px"
        >
          <div v-if="validateResult.info.province">
            省份: {{ validateResult.info.province }}
          </div>
          <div v-if="validateResult.info.birthday">
            出生日期: {{ validateResult.info.birthday }}
          </div>
          <div v-if="validateResult.info.age">
            年龄: {{ validateResult.info.age }} 岁
          </div>
          <div v-if="validateResult.info.gender">
            性别: {{ validateResult.info.gender }}
          </div>
        </div>
      </div>
    </div>

    <!-- 生成部分 -->
    <div>
      <h3 style="margin-bottom: 16px; font-size: 1.1rem">
        身份证生成 (仅供测试)
      </h3>
      <div
        style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px"
      >
        <div class="input-group" style="margin: 0; min-width: 120px">
          <label>省份</label>
          <select v-model="genProvince">
            <option v-for="(name, code) in provinces" :key="code" :value="code">
              {{ name }}
            </option>
          </select>
        </div>
        <div class="input-group" style="margin: 0; width: 100px">
          <label>年</label>
          <input v-model="genYear" type="number" min="1900" max="2024" />
        </div>
        <div class="input-group" style="margin: 0; width: 80px">
          <label>月</label>
          <input v-model="genMonth" type="number" min="1" max="12" />
        </div>
        <div class="input-group" style="margin: 0; width: 80px">
          <label>日</label>
          <input v-model="genDay" type="number" min="1" max="31" />
        </div>
        <div class="input-group" style="margin: 0; width: 100px">
          <label>性别</label>
          <select v-model="genGender">
            <option value="1">男</option>
            <option value="0">女</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary" @click="generateId">生成</button>

      <div
        v-if="generatedIds.length"
        class="result-box"
        style="margin-top: 16px"
      >
        <div
          v-for="id in generatedIds"
          :key="id"
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6px 0;
          "
        >
          <code>{{ id }}</code>
          <button
            class="btn btn-secondary"
            style="padding: 4px 10px; font-size: 12px"
            @click="copy(id)"
          >
            {{ copied ? "✓" : "复制" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
