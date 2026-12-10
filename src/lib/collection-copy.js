const names = {
  zh: { portfolio: "人像・活動", street: "街景" },
  en: { portfolio: "Portrait / Events", street: "Street" },
  ja: { portfolio: "人物・イベント", street: "ストリート" },
};

export function collectionLabel(id, locale) {
  return (names[locale] ?? names.zh)[id] ?? id;
}
