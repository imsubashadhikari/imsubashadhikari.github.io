/** Page designs for the ebooks, in the website's colours and typefaces. Page size: 6 x 8.5 in (576 x 816 px). */
import { pathToFileURL } from "node:url";
import path from "node:path";
const url = (p) => pathToFileURL(path.resolve(p)).href;
const img = (n) => url(`ebooks/photos/out/${n}.jpg`);
const font = (f, fam, w, s = "normal") => `@font-face{font-family:${fam};src:url("${url(`src/fonts/${f}`)}") format("woff2");font-weight:${w};font-style:${s}}`;

export const css = `
${font("cormorant-garamond-latin-300-normal.woff2", "Corm", 300)}
${font("cormorant-garamond-latin-300-italic.woff2", "Corm", 300, "italic")}
${font("cormorant-garamond-latin-400-normal.woff2", "Corm", 400)}
${font("cormorant-garamond-latin-400-italic.woff2", "Corm", 400, "italic")}
${font("inter-latin-400-normal.woff2", "Int", 400)}
${font("inter-latin-500-normal.woff2", "Int", 500)}
${font("tiro-devanagari-hindi-devanagari-400-normal.woff2", "Tiro", 400)}
@page{size:6in 8.5in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Corm,serif;font-weight:400;color:#3b2220;font-size:20px;line-height:1.46}
.pg{position:relative;width:576px;height:816px;overflow:hidden;break-after:page;background:#f4ede3;--ac:#8c3b33;--mu:#6d4f49;--ln:rgba(140,59,51,.28)}
.pg:last-child{break-after:auto}
.sand{background:#eadcc7}
.maroon{background:#4b2624;color:#f2e9dc;--ac:#d2ab7c;--mu:#d9c5b4;--ln:rgba(210,171,124,.35)}
.deep{background:#3a1d1c;color:#f2e9dc;--ac:#d2ab7c;--mu:#d9c5b4;--ln:rgba(210,171,124,.35)}
.in{position:absolute;inset:66px 62px 74px}
.col{display:flex;flex-direction:column}.mid{justify-content:center}.end{justify-content:flex-end}.ctr{text-align:center;align-items:center}
.eb{font:500 10px/1.5 Int;letter-spacing:.3em;text-transform:uppercase;color:var(--ac)}
.dv{font-family:Tiro,Corm,serif;font-weight:400;color:var(--ac);line-height:1.35}
h1,h2,h3{font-weight:300;letter-spacing:-.015em;line-height:1.02}
h2{font-size:46px}
p+p{margin-top:13px}
.mu{color:var(--mu)}
.folio{position:absolute;bottom:32px;left:62px;right:62px;display:flex;justify-content:space-between;font:400 9px/1 Int;letter-spacing:.22em;text-transform:uppercase;color:var(--mu)}
.folio .dv{font-size:13px;letter-spacing:0;color:var(--ac)}
.full{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.onp{color:#f6eee3;--ac:#e2c49c;--mu:#eadccb}
.str{display:block;width:100%;height:26px;overflow:visible}
.arch{border-radius:999px 999px 0 0;overflow:hidden;position:relative}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
ol.st{list-style:none;counter-reset:s}
ol.st li{counter-increment:s;position:relative;padding:12px 0 12px 46px;border-top:1px solid var(--ln)}
ol.st li:before{content:counter(s);position:absolute;left:4px;top:7px;font:300 italic 30px/1.2 Corm;color:var(--ac)}
ol.st li:last-child{border-bottom:1px solid var(--ln)}
.w{border-bottom:1px solid var(--ln);height:35px}
.toc{width:100%}.toc div{display:grid;grid-template-columns:118px 1fr auto;gap:14px;align-items:baseline;padding:10px 0;border-top:1px solid var(--ln)}
.toc .dv{font-size:20px}.toc .n{font:400 11px Int;color:var(--mu)}
.src p:not(.eb){font-size:15px;line-height:1.35;margin-top:8px}
`;

const str = (amp = 9, op = 1) => {
  const line = (a, o) => { let d = "M0 13"; for (let x = 0; x <= 452; x += 4) d += `L${x} ${(13 + a * Math.sin((x / 452) * Math.PI) * Math.sin((x / 452) * Math.PI * 5)).toFixed(2)}`; return `<path d="${d}" fill="none" stroke="#c39a6b" stroke-width=".9" opacity="${o * op}"/>`; };
  return `<svg class="str" viewBox="0 0 452 26" preserveAspectRatio="none">${line(amp, 0.95)}${line(-amp, 0.4)}${line(amp / 2, 0.45)}${line(-amp / 2, 0.25)}</svg>`;
};
const paras = (t) => t.trim().split(/\n\s*\n/).map((p) => `<p>${p.trim()}</p>`).join("");

/** Turns a book description into one HTML document. */
export function render(b) {
  let n = 0;
  const pages = [];
  const marks = {};
  const add = (cls, html, { folio = true, mark } = {}) => {
    n++;
    if (mark) marks[mark] = n;
    pages.push(`<section class="pg ${cls}" data-n="${n}">${html}${folio ? `<div class="folio"><span class="dv">${b.deva}</span><span>${n}</span></div>` : ""}</section>`);
  };
  const T = {
    cover: () => add(b.ground, `
      <div class="in col ctr" style="inset:42px 50px 30px">
        <p class="eb">Subash Adhikari</p>
        <div class="arch" style="width:356px;height:466px;margin-top:24px;border:1px solid var(--ln);padding:9px"><div class="arch" style="width:100%;height:100%"><img src="${img(b.cover)}" style="object-position:${b.pos ?? "50% 50%"}"></div></div>
        <div style="margin:-13px -50px 0;width:576px;position:relative">${str(10)}</div>
        <p class="dv" style="font-size:${b.devaSize ?? 58}px;margin-top:4px;line-height:1.3">${b.deva}</p>
        <h1 style="font-size:32px;font-style:italic;margin-top:2px">${b.en}</h1>
        <p class="mu" style="font-size:18px;margin-top:9px;line-height:1.3">${b.line}</p>
      </div>`, { folio: false }),
    epigraph: ({ deva, en, ref, ground = "" }) => add(ground, `<div class="in col mid ctr"><p class="dv" style="font-size:29px;line-height:1.6">${deva}</p><div style="width:170px;margin:24px 0">${str(6)}</div><p style="font-size:25px;font-style:italic;font-weight:300;line-height:1.35;max-width:370px">${en}</p><p class="eb" style="margin-top:24px;font-size:9px">${ref}</p></div>`, { folio: false }),
    letter: ({ title, body, sign = true }) => add("", `<div class="in col mid"><p class="eb">${title}</p><div style="margin-top:24px">${paras(body)}</div>${sign ? `<p style="font-style:italic;font-size:25px;margin-top:22px;color:var(--ac)">Subash</p>` : ""}</div>`),
    toc: () => add("sand", `<div class="in col mid"><p class="eb">Inside</p><div class="toc" style="margin-top:22px;border-bottom:1px solid var(--ln)">@@TOC@@</div></div>`),
    /** Full-page photo with the chapter's name over it. */
    opener: ({ photo, deva, roman, title, line, kicker }) => add("onp deep", `<img class="full" src="${img(photo + "-v")}"><div class="in col end" style="bottom:58px"><p class="eb">${kicker ?? roman}</p><p class="dv" style="font-size:60px;line-height:1.35">${deva}</p><h2>${title}</h2>${line ? `<p class="mu" style="font-style:italic;font-size:21px;margin-top:12px;max-width:390px;line-height:1.35">${line}</p>` : ""}</div>`, { folio: false, mark: title }),
    text: ({ head, body, ground = "", drop }) => add(ground, `<div class="in col mid">${head ? `<h2 style="font-size:35px;margin-bottom:20px">${head}</h2>` : ""}<div>${paras(body)}</div>${drop ? `<p style="font-style:italic;font-weight:300;font-size:28px;line-height:1.25;color:var(--ac);margin-top:26px;padding-top:22px;border-top:1px solid var(--ln)">${drop}</p>` : ""}</div>`),
    /** Wide photo on top, words beneath. */
    band: ({ photo, head, body, ground = "", kicker }) => add(ground, `<img src="${img(photo)}" style="position:absolute;top:0;left:0;width:576px;height:330px;object-fit:cover"><div class="in" style="top:364px">${kicker ? `<p class="eb" style="margin-bottom:9px">${kicker}</p>` : ""}<h2 style="font-size:34px;margin-bottom:13px">${head}</h2>${paras(body)}</div>`),
    practice: ({ deva = "अभ्यास", title, time, steps, note, ground = "maroon" }) => add(ground, `<div class="in col mid"><div style="display:flex;justify-content:space-between;align-items:baseline"><p class="dv" style="font-size:25px">${deva}</p><p class="eb">${time ?? "Practice"}</p></div><h2 style="font-size:37px;margin:8px 0 22px">${title}</h2><ol class="st">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>${note ? `<p class="mu" style="font-style:italic;margin-top:20px;font-size:19px">${note}</p>` : ""}</div>`),
    quote: ({ text, ground = "deep" }) => add(ground, `<div class="in col mid ctr"><p style="font-size:41px;font-weight:300;font-style:italic;line-height:1.18;letter-spacing:-.01em">${text}</p><div style="width:230px;margin-top:34px">${str(8)}</div></div>`, { folio: false }),
    photo: ({ photo, text }) => add("onp deep", `<img class="full" src="${img(text ? photo + "-v" : photo)}">${text ? `<div class="in col end" style="bottom:60px"><p style="font-size:31px;font-weight:300;font-style:italic;line-height:1.22">${text}</p></div>` : ""}`, { folio: false }),
    write: ({ title, prompts, lines = 3, ground = "sand" }) => add(ground, `<div class="in col mid"><p class="eb">For your own hand</p><h2 style="font-size:35px;margin:9px 0 14px">${title}</h2>${prompts.map((p) => `<p style="margin-top:20px;font-style:italic">${p}</p>${'<div class="w"></div>'.repeat(lines)}`).join("")}</div>`),
    day: ({ d, deva, roman, title, body, today, ground = "" }) => add(ground, `<div class="in col mid" style="top:50px"><div style="display:flex;justify-content:space-between;align-items:flex-end"><div><p class="eb">Day ${d} · ${roman}</p><p class="dv" style="font-size:44px;margin-top:3px">${deva}</p></div><p style="font-size:104px;font-weight:300;line-height:.8;color:var(--ac);opacity:.32">${d}</p></div><h2 style="font-size:37px;margin:7px 0 18px">${title}</h2>${paras(body)}<div style="margin-top:22px;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln);padding:15px 0"><p class="eb">Today</p><p style="margin-top:6px;font-size:21px;line-height:1.35">${today}</p></div><p class="mu" style="font-style:italic;font-size:17px;margin-top:16px">What I noticed</p><div class="w" style="height:24px"></div><div class="w"></div></div>`),
    table: ({ title, head, rows, note, ground = "", eb, first = 150 }) => add(ground, `<div class="in col mid"><p class="eb">${eb}</p><h2 style="font-size:36px;margin:9px 0 22px">${title}</h2><div><div style="display:grid;grid-template-columns:${first}px repeat(${head.length},1fr);text-align:center;font:500 9px Int;letter-spacing:.1em;color:var(--mu);padding-bottom:9px"><span></span>${head.map((h) => `<span>${h}</span>`).join("")}</div>${rows.map((r) => `<div style="display:grid;grid-template-columns:${first}px repeat(${head.length},1fr);align-items:center;justify-items:center;border-top:1px solid var(--ln);padding:12px 0"><span style="justify-self:start;font-size:20px;line-height:1.2">${r}</span>${head.map(() => `<i style="width:19px;height:19px;border:1px solid var(--ac);border-radius:50%"></i>`).join("")}</div>`).join("")}</div>${note ? `<p class="mu" style="font-style:italic;margin-top:22px;font-size:19px">${note}</p>` : ""}</div>`),
    list: ({ title, eb, items, ground = "maroon", note }) => add(ground, `<div class="in col mid"><p class="eb">${eb}</p><h2 style="font-size:37px;margin:9px 0 20px">${title}</h2>${items.map(([a, c, t]) => `<div style="display:grid;grid-template-columns:92px 1fr auto;gap:14px;align-items:baseline;border-top:1px solid var(--ln);padding:12px 0"><span class="dv" style="font-size:20px">${a}</span><span style="line-height:1.3">${c}</span><span style="font:400 11px Int;color:var(--ac)">${t ?? ""}</span></div>`).join("")}${note ? `<p class="mu" style="font-style:italic;margin-top:18px;font-size:19px">${note}</p>` : ""}</div>`),
    tanpura: ({ head, body, n: k = 3 }) => add("sand", `<img src="${url(`ebooks/photos/out/tanpura${k}.png`)}" style="position:absolute;right:20px;top:88px;height:620px;width:200px;object-fit:contain"><div class="in col mid" style="right:228px"><h2 style="font-size:35px;margin-bottom:18px">${head}</h2>${paras(body)}</div>`),
    author: () => {
      add("onp deep", `<img class="full" src="${img("singing-v")}"><div class="in col end" style="bottom:58px"><p class="eb">The author</p><p class="dv" style="font-size:44px">लेखक</p><h2>Subash Adhikari</h2></div>`, { folio: false, mark: "About the author" });
      add("", `<div class="in col mid"><p class="eb">About the author</p><h2 style="font-size:37px;margin:10px 0 20px">Still learning,<br><i>all of it.</i></h2>${paras(`
Subash Adhikari is a student of Dhrupad, one of the oldest living forms of Indian classical vocal music. He learns under Pt. Bishnu Acharya in Nepal, and came to Dhrupad after earlier training in Khayal.

With Abin Acharya, a fellow student of the same guru, he co-founded Manasukh Dhvani, which teaches classical music in Nepal and online and is home to the conversation series Dhvani Samvad.

His days are built from small tunings: meditation, yoga, riyaz with the tanpura, a simple vegetarian meal, boxing, and the hills when he can reach them.

He writes as a student, not as a therapist or a teacher of wellness. These books are notes from the practice.`)}<div style="margin-top:20px;padding-top:15px;border-top:1px solid var(--ln);font-size:18px"><a href="https://subashadhikari111.com.np" style="font:400 13px Int;color:var(--ac);text-decoration:none">subashadhikari111.com.np</a><span class="mu" style="font:400 13px Int"> &nbsp;·&nbsp; @imsubashadhikari</span></div></div>`);
    },
    sources: ({ items }) => add("sand", `<div class="in col mid src"><p class="eb">Sources and notes</p>${items.map((s) => `<p>${s}</p>`).join("")}<p style="margin-top:18px;padding-top:14px;border-top:1px solid var(--ln)">This book offers reflection and simple practice. It is not medical or psychological advice. If you are unwell, please speak to someone qualified, and move or breathe only in ways that are comfortable for you.</p><p>Portraits in white by Glamour Clicks. Other photographs from the author's collection.</p><p>&copy; 2026 Subash Adhikari. Free to read and to share, whole and unchanged. Not for sale.</p></div>`),
    back: ({ others }) => add("deep", `<div class="in col mid ctr"><p class="dv" style="font-size:25px">ॐ नादब्रह्मणे नमः</p><div style="width:576px;margin:28px 0">${str(10)}</div><p style="font-size:42px;font-weight:300;line-height:1.12">Less noise.<br><i>More life.</i></p><p class="eb" style="margin-top:52px">Also free to read</p><div style="margin-top:15px">${others.map(([d, e]) => `<p style="margin-top:7px"><span class="dv" style="font-size:20px">${d}</span> &nbsp; <i>${e}</i></p>`).join("")}</div><p style="margin-top:42px;font-size:18px"><a href="https://subashadhikari111.com.np/#library" style="font:400 13px Int;color:var(--ac);text-decoration:none">subashadhikari111.com.np</a></p></div>`, { folio: false }),
  };
  for (const [type, data] of b.pages) T[type](data ?? {});
  const toc = b.toc.map(([d, t]) => { if (!marks[t]) throw new Error(`${b.slug}: no page for "${t}"`); return `<div><span class="dv">${d}</span><span>${t}</span><span class="n">${marks[t]}</span></div>`; }).join("");
  return { count: n, html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${b.roman}: ${b.en} | Subash Adhikari</title><meta name="author" content="Subash Adhikari"><style>${css}</style></head><body>${pages.join("").replace("@@TOC@@", toc)}<script>document.fonts.ready.then(()=>{const bad=[];document.querySelectorAll('.pg').forEach(p=>{const i=p.querySelector('.in');if(!i)return;const r=i.getBoundingClientRect();let lo=1e9,hi=-1e9;for(const c of i.children){const q=c.getBoundingClientRect();lo=Math.min(lo,q.top);hi=Math.max(hi,q.bottom)}if(lo<r.top-1||hi>r.bottom+1||i.scrollWidth>i.clientWidth+1&&!i.querySelector('.str'))bad.push(p.dataset.n+':'+Math.round(Math.max(r.top-lo,hi-r.bottom)))});document.documentElement.dataset.overflow=bad.join(',')||'none'})</script></body></html>` };
}
