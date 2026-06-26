const sourcePrompt = document.querySelector("#sourcePrompt");
const stylePreset = document.querySelector("#stylePreset");
const ratioPreset = document.querySelector("#ratioPreset");
const detailPreset = document.querySelector("#detailPreset");
const resultPrompt = document.querySelector("#resultPrompt");
const negativePrompt = document.querySelector("#negativePrompt");
const replacementList = document.querySelector("#replacementList");
const charCount = document.querySelector("#charCount");
const toast = document.querySelector("#toast");

const styleMap = {
  photo: "high-end realistic photography, natural skin texture, accurate materials",
  cinematic: "cinematic still, expressive lighting, film color grading, realistic composition",
  anime: "high quality anime illustration, clean line art, expressive character design",
  illustration: "polished digital illustration, clean shapes, detailed lighting",
  product: "premium product photography, studio lighting, crisp edges, commercial quality",
  logo: "clean vector logo concept, simple geometry, strong silhouette, brand-ready"
};

const shootingTypeMap = {
  photo: "realistic photo",
  cinematic: "cinematic shot",
  anime: "anime illustration",
  illustration: "digital illustration",
  product: "product photo",
  logo: "logo concept"
};

const detailMap = {
  balanced: "clear subject, coherent scene, precise details",
  rich: "clear subject, coherent scene, precise details, layered background, refined textures, intentional composition",
  short: "clear subject, simple composition"
};

const negativeBase = [
  "low quality",
  "blurry",
  "distorted",
  "deformed",
  "bad anatomy",
  "extra limbs",
  "cropped subject",
  "messy composition",
  "watermark"
];

const replacements = [
  ["かわいい", "cute, charming"],
  ["かっこいい", "stylish, cool"],
  ["美しい", "beautiful, elegant"],
  ["綺麗", "beautiful, clean"],
  ["きれい", "beautiful, clean"],
  ["高画質", "high resolution, sharp focus"],
  ["高解像度", "high resolution"],
  ["リアル", "realistic"],
  ["実写", "photorealistic"],
  ["映画", "cinematic"],
  ["シネマ", "cinematic"],
  ["アニメ", "anime style"],
  ["漫画", "manga style"],
  ["イラスト", "digital illustration"],
  ["水彩", "watercolor"],
  ["油絵", "oil painting"],
  ["ロゴ", "logo design"],
  ["商品", "product photography"],
  ["人物", "person"],
  ["女性", "woman"],
  ["男性", "man"],
  ["少女", "young girl"],
  ["少年", "young boy"],
  ["猫", "cat"],
  ["犬", "dog"],
  ["街", "city street"],
  ["東京", "Tokyo"],
  ["京都", "Kyoto"],
  ["日本", "Japan"],
  ["路地", "narrow alley"],
  ["部屋", "room"],
  ["森", "forest"],
  ["海", "ocean"],
  ["山", "mountain"],
  ["空", "sky"],
  ["夜", "night"],
  ["朝", "morning"],
  ["夕方", "golden hour"],
  ["雨", "rain"],
  ["雪", "snow"],
  ["桜", "cherry blossoms"],
  ["ネオン", "neon lights"],
  ["サイバーパンク", "cyberpunk"],
  ["ファンタジー", "fantasy"],
  ["未来", "futuristic"],
  ["レトロ", "retro"],
  ["白背景", "white background"],
  ["黒背景", "black background"],
  ["透明感", "translucent, airy"],
  ["逆光", "backlit"],
  ["柔らかい光", "soft light"],
  ["自然光", "natural light"],
  ["広角", "wide angle"],
  ["接写", "macro close-up"],
  ["全身", "full body"],
  ["顔アップ", "close-up portrait"],
  ["横顔", "side profile"],
  ["正面", "front view"],
  ["俯瞰", "top-down view"],
  ["背景ぼかし", "shallow depth of field"],
  ["文字", "legible text"],
  ["看板", "signage"],
  ["ポスター", "poster design"],
  ["着物", "kimono"],
  ["ドレス", "dress"],
  ["スーツ", "suit"],
  ["制服", "school uniform"],
  ["傘", "umbrella"],
  ["帽子", "hat"],
  ["眼鏡", "glasses"],
  ["メガネ", "glasses"],
  ["アクセサリー", "accessories"],
  ["ナチュラルメイク", "natural makeup"],
  ["メイク", "makeup"],
  ["黒髪", "black hair"],
  ["金髪", "blonde hair"],
  ["長髪", "long hair"],
  ["ショートヘア", "short hair"],
  ["笑顔", "smiling"],
  ["無表情", "neutral expression"],
  ["座る", "sitting"],
  ["立つ", "standing"],
  ["歩く", "walking"]
];

const phraseRules = [
  [/雨上がり/g, "after the rain"],
  [/映画のワンシーンのように/g, "like a scene from a film"],
  [/高級感/g, "premium and refined"],
  [/手描き風/g, "hand-drawn style"],
  [/SNS用/g, "optimized for social media"],
  [/スマホ壁紙/g, "smartphone wallpaper"],
  [/縦長/g, "vertical composition"],
  [/横長/g, "wide composition"],
  [/余白/g, "clean negative space"],
  [/中央配置/g, "centered composition"],
  [/左右対称/g, "symmetrical composition"]
];

const categoryMatchers = {
  subjectDetails: ["人物", "女性", "男性", "少女", "少年", "猫", "犬", "商品", "ロゴ", "全身"],
  clothingAccessories: ["服", "服装", "着物", "ドレス", "スーツ", "制服", "傘", "帽子", "眼鏡", "メガネ", "アクセサリー", "靴", "バッグ"],
  makeupHair: ["メイク", "髪", "髪型", "黒髪", "金髪", "長髪", "ショートヘア", "ヘア", "リップ", "アイメイク"],
  expressionPose: ["表情", "笑顔", "無表情", "ポーズ", "立つ", "座る", "歩く", "横顔", "正面", "俯瞰", "振り向く"],
  backgroundEnvironment: ["背景", "街", "東京", "京都", "日本", "路地", "部屋", "森", "海", "山", "空", "夜", "朝", "夕方", "雨", "雪", "桜", "ネオン", "白背景", "黒背景", "看板"],
  lighting: ["光", "ライティング", "逆光", "柔らかい光", "自然光", "照明", "影", "夕方"],
  cameraLens: ["カメラ", "レンズ", "広角", "接写", "顔アップ", "背景ぼかし", "ボケ", "マクロ", "望遠"],
  style: ["映画", "シネマ", "アニメ", "漫画", "イラスト", "水彩", "油絵", "サイバーパンク", "ファンタジー", "未来", "レトロ", "高級感", "手描き風", "SNS用", "スマホ壁紙", "ポスター"],
  resolution: ["高画質", "高解像度", "解像度", "4K", "8K", "縦長", "横長"]
};

const categoryOrder = [
  "clothingAccessories",
  "makeupHair",
  "expressionPose",
  "backgroundEnvironment",
  "lighting",
  "cameraLens",
  "style",
  "resolution",
  "subjectDetails"
];

function normalizeJapanese(text) {
  return text
    .replace(/[、，]/g, ", ")
    .replace(/[。．]/g, ". ")
    .replace(/[「」『』]/g, "\"")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanPromptText(text) {
  return text
    .replace(/[ぁ-んァ-ン一-龯々]/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/,\s*,+/g, ",")
    .replace(/\s+\./g, ".")
    .replace(/\s+/g, " ")
    .replace(/^,\s*|,\s*$/g, "")
    .trim();
}

function translateFragment(text, notes) {
  let working = normalizeJapanese(text);

  for (const [pattern, replacement] of phraseRules) {
    pattern.lastIndex = 0;
    if (pattern.test(working)) {
      pattern.lastIndex = 0;
      working = working.replace(pattern, ` ${replacement} `);
      notes.push(`${pattern.source.replaceAll("\\", "")} -> ${replacement}`);
    }
  }

  for (const [from, to] of replacements) {
    if (working.includes(from)) {
      working = working.split(from).join(` ${to} `);
      notes.push(`${from} -> ${to}`);
    }
  }

  return cleanPromptText(working);
}

function detectCategory(fragment) {
  for (const category of categoryOrder) {
    const keywords = categoryMatchers[category];
    if (keywords.some((keyword) => fragment.includes(keyword))) {
      return category;
    }
  }
  return "subjectDetails";
}

function pushUnique(list, value) {
  if (value && !list.includes(value)) {
    list.push(value);
  }
}

function adaptPrompt(text) {
  const normalized = normalizeJapanese(text);
  const fragments = normalized
    .split(/[,/＋+]| and /i)
    .map((fragment) => fragment.trim())
    .filter(Boolean);
  const notes = [];
  const categories = {
    subjectDetails: [],
    clothingAccessories: [],
    makeupHair: [],
    expressionPose: [],
    backgroundEnvironment: [],
    lighting: [],
    cameraLens: [],
    style: [],
    resolution: []
  };

  for (const fragment of fragments.length ? fragments : [normalized]) {
    const translated = translateFragment(fragment, notes);
    if (!translated) {
      continue;
    }
    pushUnique(categories[detectCategory(fragment)], translated);
  }

  return { categories, notes };
}

function joinCategory(items, fallback) {
  return items.length ? items.join(", ") : fallback;
}

function buildOrderedPrompt(categories) {
  const styleValue = stylePreset.value;
  const shootingType = shootingTypeMap[styleValue] || "image";
  const subject = joinCategory(categories.subjectDetails, "main subject");
  const clothing = joinCategory(categories.clothingAccessories, "natural clothing and accessories");
  const makeupHair = joinCategory(categories.makeupHair, "natural makeup and hair styling");
  const expressionPose = joinCategory(categories.expressionPose, "natural expression and pose");
  const background = joinCategory(categories.backgroundEnvironment, "clean background and environment");
  const lighting = joinCategory(categories.lighting, "balanced lighting");
  const cameraLens = joinCategory(categories.cameraLens, "standard camera perspective");
  const style = [joinCategory(categories.style, styleMap[styleValue]), detailMap[detailPreset.value]].filter(Boolean).join(", ");
  const resolution = [`aspect ratio ${ratioPreset.value}`, ...categories.resolution];

  if (document.querySelector("#qualityBoost").checked) {
    resolution.push("clean composition, high visual fidelity");
  }

  if (document.querySelector("#textSafe").checked) {
    resolution.push("clear readable lettering only when text is requested");
  }

  return [
    `${shootingType} of ${subject}`,
    clothing,
    makeupHair,
    expressionPose,
    background,
    lighting,
    cameraLens,
    style,
    [...new Set(resolution)].join(", ")
  ].join(" + ");
}

function buildPrompt() {
  const source = sourcePrompt.value;
  charCount.textContent = String(source.length);

  if (!source.trim()) {
    resultPrompt.value = "";
    negativePrompt.value = "";
    replacementList.innerHTML = "";
    return;
  }

  const { categories, notes } = adaptPrompt(source);
  resultPrompt.value = buildOrderedPrompt(categories);

  const negative = [...negativeBase];
  if (document.querySelector("#handSafe").checked) {
    negative.push("bad hands", "extra fingers", "missing fingers");
  }
  if (document.querySelector("#textSafe").checked) {
    negative.push("gibberish text", "misspelled text", "broken typography");
  }
  negativePrompt.value = negative.join(", ");

  replacementList.innerHTML = "";
  const uniqueNotes = [...new Set(notes)].slice(0, 18);
  if (uniqueNotes.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No replacements";
    replacementList.append(li);
    return;
  }

  for (const note of uniqueNotes) {
    const li = document.createElement("li");
    li.textContent = note;
    replacementList.append(li);
  }
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label}をコピーしました`);
  } catch {
    showToast("コピーできませんでした。長押しで選択してください");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 1800);
}

document.querySelector("#copyPrompt").addEventListener("click", () => copyText(resultPrompt.value, "Prompt"));
document.querySelector("#copyNegative").addEventListener("click", () => copyText(negativePrompt.value, "Negative"));
document.querySelector("#clearButton").addEventListener("click", () => {
  sourcePrompt.value = "";
  sourcePrompt.focus();
  buildPrompt();
});

for (const element of document.querySelectorAll("textarea, select, input")) {
  element.addEventListener("input", buildPrompt);
  element.addEventListener("change", buildPrompt);
}

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js");
}

buildPrompt();


