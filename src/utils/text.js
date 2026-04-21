function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function normalizeList(values) {
  return Array.isArray(values)
    ? values
        .map((item) => String(item || "").trim())
        .filter(Boolean)
    : [];
}

module.exports = {
  normalizeText,
  normalizeList
};
