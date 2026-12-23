const CONVERTER_FN = (toNew) => {
  function eskiToYangi(text) {
    const protectedTokens = [];
    let res = String(text).replace(/(https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/gi, (m) => {
      const key = `\u0000${protectedTokens.length}\u0000`;
      protectedTokens.push(m);
      return key;
    });
    const ap = "['‘’ʻʼ`′]";
    res = res
      .replace(new RegExp(`O${ap}`, 'g'), 'Ö')
      .replace(new RegExp(`o${ap}`, 'g'), 'ö')
      .replace(new RegExp(`G${ap}`, 'g'), 'Ğ')
      .replace(new RegExp(`g${ap}`, 'g'), 'ğ')
      .replace(/SH/g, 'Ş').replace(/Sh/g, 'Ş').replace(/sh/g, 'ş')
      .replace(/CH/g, 'Ç').replace(/Ch/g, 'Ç').replace(/ch/g, 'ç');
    return res.replace(/\u0000(\d+)\u0000/g, (_, i) => protectedTokens[Number(i)]);
  }
  function isUpper(ch) { return Boolean(ch && ch === ch.toUpperCase() && ch !== ch.toLowerCase()); }
  function yangiToEski(text) {
    const res = String(text)
      .replace(/Ö/g, 'Oʻ').replace(/ö/g, 'oʻ')
      .replace(/Ğ/g, 'Gʻ').replace(/ğ/g, 'gʻ')
      .replace(/ş/g, 'sh').replace(/ç/g, 'ch');
    let out = '';
    for (let i = 0; i < res.length; i++) {
      const ch = res[i];
      if (ch === 'Ş' || ch === 'Ç') {
        const allCaps = isUpper(res[i + 1]) || isUpper(res[i - 1]);
        out += ch === 'Ş' ? (allCaps ? 'SH' : 'Sh') : (allCaps ? 'CH' : 'Ch');
      } else out += ch;
    }
    return out;
  }

  const sel = window.getSelection();
  const raw = sel ? sel.toString() : '';
  if (!raw) return;
  const converted = toNew ? eskiToYangi(raw) : yangiToEski(raw);

  // Input/textarea ichida bo'lsa to'g'ridan-to'g'ri almashtiramiz
  const active = document.activeElement;
  if (active && (active.tagName === 'TEXTAREA' || (active.tagName === 'INPUT' && /text|search|url/i.test(active.type)))) {
    const start = active.selectionStart;
    const end = active.selectionEnd;
    if (start !== end) {
      active.setRangeText(converted, start, end, 'select');
      active.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
  }
  // Oddiy sahifa matni bo'lsa nusxalab qo'yamiz
  navigator.clipboard.writeText(converted).catch(() => {});
  alert(converted);
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'uz-to-new', title: 'Eski → Yangi (Ö, Ğ, Ş, Ç)', contexts: ['selection'] });
  chrome.contextMenus.create({ id: 'uz-to-old', title: 'Yangi → Eski (Oʻ, Gʻ, Sh, Ch)', contexts: ['selection'] });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab?.id) return;
  if (info.menuItemId !== 'uz-to-new' && info.menuItemId !== 'uz-to-old') return;
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: CONVERTER_FN,
    args: [info.menuItemId === 'uz-to-new']
  });
});
