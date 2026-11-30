// 各語言會依清單順序輪播。可用 \n 在同一則文字內換行。
export const bioPhrases = {
  zh: ["個寫程式的", "個愛拍照的人", "個喜歡聽歌的人", "個喜歡打遊戲的人", "個愛看書的人", "個愛找好吃的人"],
  en: ["a coder", "into photography", "a music lover", "a casual gamer", "a bookworm", "a foodie"],
  ja: ["コードを書いてます", "写真を撮るのが好きです", "音楽が好きです", "ゲームも好きです", "本を読むのが好きです", "おいしいものが好きです"],
};

export const bioMessages = {
  zh: { greeting: "您好，", beforePhrase: "我是", afterPhrase: "。", invitation: "隨意逛逛，慢慢看就好。" },
  en: { greeting: "Hey, thanks for stopping by!", beforePhrase: " I'm ", afterPhrase: ".", invitation: "Take your time and have a look around." },
  ja: { greeting: "来てくれてありがとう！", beforePhrase: "", afterPhrase: "。", invitation: "よかったら、ゆっくり見ていってね。" },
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
