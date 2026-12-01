// 各語言會依清單順序輪播。可用 \n 在同一則文字內換行。
export const bioPhrases = {
  zh: ["寫程式的一位碼農", "按快門的人", "碰草的人", "打遊戲的人", "看書的人", "找好吃的人"],
  en: ["writing code", "taking photos", "touching grass", "playing video games", "reading books", "finding good food"],
  ja: ["コードを書く", "シャッターを切る", "外に出て草に触れる", "ゲームをする", "本を読む", "おいしいものを探す"],
};

export const bioMessages = {
  zh: { greeting: "您好，", beforePhrase: "我是個喜歡", afterPhrase: "。", invitation: "歡迎隨意逛逛" },
  en: { greeting: "Hi!", beforePhrase: " I like ", afterPhrase: ".", invitation: "Feel free to look around." },
  ja: { greeting: "こんにちは。", beforePhrase: "", afterPhrase: "のが好きです。", invitation: "気軽に見ていってください。" },
};

export const bioTypography = {
  fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
  fontWeight: 400,
  lineHeight: 1.5,
  letterSpacing: "normal",
  color: "var(--muted)",
};

export const bioAnimation = {
  effect: "slide", // slide、fade 或 none
  intervalMs: 3000, // 設為 0 時固定顯示第一則
  enterMs: 360,
  leaveMs: 220,
  distance: "8px", // slide 的垂直位移
};
