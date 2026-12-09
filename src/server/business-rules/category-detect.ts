var CATEGORY_RULES: { category: string; pattern: RegExp }[] = [
    { category: 'id_card', pattern: /\b(?:id|id\s*card|identity\s*card|student\s*card|college\s*card|hall\s*ticket)\b/ },
    { category: 'laptop', pattern: /\b(?:laptops?|macbook|chromebook|dell|hp|lenovo|asus|acer|thinkpad)\b/ },
    { category: 'phone', pattern: /\b(?:phones?|mobile|iphone|smartphone|android|samsung|redmi|oneplus|vivo|oppo|realme)\b/ },
    { category: 'keys', pattern: /\b(?:keys?|keychain|key\s*chain|key\s*ring)\b/ },
    { category: 'wallet', pattern: /\b(?:wallets?|purse)\b/ },
    { category: 'book', pattern: /\b(?:books?|textbook|notebook|record\s*book|notes)\b/ },
    { category: 'bag', pattern: /\b(?:bags?|backpack|handbag|sling\s*bag)\b/ },
    { category: 'accessory', pattern: /\b(?:watch|earbuds|airpods|earphones|headphones|charger|spectacles|glasses|bottle|umbrella|calculator)\b/ },
]

/**
 * Category from free text using whole-word rules (LF-08). "inside", "did", "monkey" do not match.
 */
export function detectCategory(text: string): string {
    var lower = String(text || '').toLowerCase()
    for (var i = 0; i < CATEGORY_RULES.length; i++) {
        if (CATEGORY_RULES[i].pattern.test(lower)) return CATEGORY_RULES[i].category
    }
    return 'other'
}
