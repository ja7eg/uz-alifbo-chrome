let mode = 'toNew';
const src = document.getElementById('src');
const dst = document.getElementById('dst');
const btnNew = document.getElementById('toNew');
const btnOld = document.getElementById('toOld');
const btnCopy = document.getElementById('copy');

function eskiToYangi(text) {
  const protectedTokens = [];
  let res = String(text).replace(/(https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/gi, (m) => {
    const key = `\u0000${protectedTokens.length}\u0000`;
    protectedTokens.push(m);
    return key;
  });
  const ap = "['‘’ʻʼ`′]";
  res = res
    .replace(new RegExp(`O${ap}`, 'g'), 'Ö').replace(new RegExp(`o${ap}`, 'g'), 'ö')
    .replace(new RegExp(`G${ap}`, 'g'), 'Ğ').replace(new RegExp(`g${ap}`, 'g'), 'ğ')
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

function render() {
  dst.value = mode === 'toNew' ? eskiToYangi(src.value) : yangiToEski(src.value);
}

btnNew.onclick = () => { mode = 'toNew'; btnNew.classList.add('active'); btnOld.classList.remove('active'); render(); };
btnOld.onclick = () => { mode = 'toOld'; btnOld.classList.add('active'); btnNew.classList.remove('active'); render(); };
src.oninput = render;
btnCopy.onclick = async () => {
  if (!dst.value) return;
  await navigator.clipboard.writeText(dst.value);
  btnCopy.textContent = 'Nusxalandi ✓';
  setTimeout(() => { btnCopy.textContent = 'Natijani nusxalash'; }, 1200);
};
