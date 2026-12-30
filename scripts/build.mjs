/**
 * 从 卡网比价（https://kawangbijia.com）的公开 Markdown 页拉每天的快照：AI 订阅的卡网最低价涨跌和历史价。
 * data/history.csv 每天追加一天，不覆盖以前的日子。本地：SOURCE=http://127.0.0.1:3631 node scripts/build.mjs。不装依赖。
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
const SITE = 'https://kawangbijia.com';
const SOURCE = (process.env.SOURCE || SITE).replace(/\/+$/, '');
const [OWNER, REPO] = (process.env.GITHUB_REPOSITORY || 'kawangbijia/ai-price-history').split('/');
const PAGES = `https://${OWNER.toLowerCase()}.github.io/${REPO}/`;
const get = async p => {
  const r = await fetch(SOURCE + p, { headers: { 'user-agent': `${REPO}-sync (+https://github.com/${OWNER}/${REPO})` }, signal: AbortSignal.timeout(60_000) });
  if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`);
  return (await r.text()).replaceAll(SOURCE, SITE);
};
const table = (md, first, second) => {
  const L = md.split('\n'), i = L.findIndex(l => l.startsWith(`| ${first} | ${second}`));
  if (i < 0) return [];
  const cells = l => l.slice(1, -1).split('|').map(s => s.trim()), h = cells(L[i]), out = [];
  for (let k = i + 2; L[k]?.startsWith('|'); k++) { const c = cells(L[k]); out.push(Object.fromEntries(h.map((x, j) => [x, c[j]]))); }
  return out;
};
const AI = /^(gpt|claude|gemini|grok|supergrok|cursor|copilot|perplexity|midjourney|suno|kling|runway)-?/;
// claude-pro 不收：采集时设了固定的价格下限，算出来的最低价等于那条线，不是行情
const num = s => { const n = Number(String(s ?? '').replace(/[¥,]/g, '')); return Number.isFinite(n) && s ? n : null; };
// 四舍五入后是 0 的涨跌写“持平”
const flat = s => (/[-+]?0(\.0+)?%/.test(s) && !/[1-9]\d*(\.\d+)?%|0\.\d*[1-9]\d*%/.test(s) ? '持平' : s);
const changes = await get('/md/price-changes.md');
const rows = table(changes, '商品', '今日有货最低').map(r => ({ name: r['商品'], low: r['今日有货最低'], prev: r['前一天'], d1: flat(r['较前一天']), d7: flat(r['较 7 天前']), mid: r['中位价'], shops: Number(r['有货店铺'].replace(/,/g, '')), id: r['比价页'].split('/').pop() }))
  .filter(r => r.id !== 'claude-pro' && AI.test(r.id) && !r.id.endsWith('-free') && r.shops >= 20);
if (rows.length < 5) throw new Error('数据太少，不更新');
const day = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
const front = (link, t, d) => ['---', ...(link ? [`permalink: ${link}`] : []), `title: ${JSON.stringify(t)}`, `description: ${JSON.stringify(d)}`, '---', ''].join('\n');
const url = p => `${PAGES}${p.id}/`;
const topics = [];
for (const p of rows) {
  const md = await get(`/md/subscriptions/${p.id}.md`);
  const sec = md.split(/^## /m).find(s => /历史价/.test(s.split('\n')[0]));
  const weeks = table(sec ?? '', '周', '当周最低');
  const now = sec?.match(/今天卡网有货最低 (¥[\d,.]+?)。/)?.[1];
  if (sec && now && weeks.length >= 3) topics.push({ ...p, now, title: md.split('\n')[0].replace(/^# /, '').split(' 卡网')[0], lead: sec.split('\n').filter(l => l && !l.startsWith('|')).slice(1, 2).join(''), weeks });
  await new Promise(r => setTimeout(r, 500));
}
if (topics.length < 5) throw new Error('历史价太少，不更新');
await mkdir('data', { recursive: true }); await rm('docs/plans', { recursive: true, force: true }); await mkdir('docs/plans', { recursive: true });
const HEAD = 'date,id,name,lowest_cny,median_cny,shops_in_stock';
const old = (await readFile('data/history.csv', 'utf8').catch(() => HEAD)).trim().split('\n').slice(1).filter(l => l && !l.startsWith(`${day},`));
await writeFile('data/history.csv', [HEAD, ...old, ...rows.map(r => [day, r.id, r.name, num(r.low), num(r.mid), r.shops].join(','))].join('\n') + '\n');
await writeFile('data/weekly.json', JSON.stringify({ source: '卡网比价（kawangbijia.com）', license: 'CC BY 4.0', date: day, plans: topics.map(t => ({ id: t.id, name: t.title, weeks: t.weeks })) }, null, 2) + '\n');
const has = new Map(topics.map(t => [t.id, t]));
const main = ['| 套餐 | 今天最低 | 较前一天 | 较 7 天前 | 店铺中位价 | 有货店铺 |', '| --- | ---: | --- | --- | ---: | ---: |',
  ...[...rows].sort((a, b) => b.shops - a.shops).map(p => `| ${has.has(p.id) ? `[${has.get(p.id).title}](${url(p)})` : p.name} | ${p.low} | ${p.d1} | ${p.d7} | ${p.mid} | ${p.shops} |`)];
const down = rows.filter(r => r.d1.startsWith('↓')), up = rows.filter(r => r.d1.startsWith('↑'));
const say = a => a.slice(0, 3).map(r => `${r.name} ${r.prev} → ${r.low}`).join('、');
const lead = [`${day}，${rows.length} 个 AI 订阅里，卡网最低价有 **${down.length} 个下降、${up.length} 个上涨**。${down.length ? `降的有 ${say(down)}。` : ''}${up.length ? `涨的有 ${say(up)}。` : ''}`, '',
  `由 [卡网比价（kawangbijia.com）](${SITE}/) 维护，价格从 2026-10-26 起每天记录，本仓库每天自动同步一次。只比价，不卖商品。`, ''];
const how = ['## 怎么看这些数', '', '- **最低价**会跳：最便宜的那家卖完或下架，最低价就换成第二家的。只看它容易误判。', '- **中位价**更稳：每家有货店铺取一个最低报价，再取中间那个，接近“多数店卖多少钱”。', '- 只算有货、最近核对过的标准商品；拼车、日抛、多月卡、引流价不算。', '- 没有 Claude Pro：采集时对它设了固定的价格下限，算出来的最低价不能代表市场最低。', `- 完整规则：[数据说明](${SITE}/methodology)`, '',
  '第三方店铺可能违反服务商条款，账号有被封或被收回的风险，标价也不等于成交价。', ''];
await writeFile('README.md', ['# AI 订阅卡网价格历史：每天涨跌和每周最低价', '', ...lead, `网页版：[${PAGES}](${PAGES}) · 每日数据：[data/history.csv](data/history.csv) · 每周数据：[data/weekly.json](data/weekly.json)（[CC BY 4.0](LICENSE)，署名“卡网比价，kawangbijia.com”）`, '', '## 今天的价格和涨跌', '', ...main, '', ...how].join('\n'));
await writeFile('docs/index.md', front('', `AI 会员今天涨了还是跌了？卡网价格历史（${day}）`, `ChatGPT Plus、Gemini、Grok 等 ${rows.length} 个 AI 订阅的卡网最低价、较前一天和 7 天前的涨跌、店铺中位价。数据来自卡网比价（kawangbijia.com），每日更新。`) + ['# AI 订阅卡网价格历史（每日更新）', '', ...lead, '## 今天的价格和涨跌', '', ...main, '', ...how].join('\n'));
for (const p of topics) await writeFile(`docs/plans/${p.id}.md`, front(`/${p.id}/`, `${p.title} 历史价格：每周最低价和中位价（${day}）`, `${p.title} 卡网今天最低 ${p.now}，店铺中位价 ${p.mid}，${p.shops} 家有货。附最近 ${p.weeks.length} 周的最低价和中位价走势。`) + [`# ${p.title} 卡网历史价格`, '',
  p.lead, '', '| 周 | 当周最低 | 常见最低价 | 店铺中位价 | 有货店铺 |', '| --- | ---: | ---: | ---: | ---: |', ...p.weeks.map(w => `| ${w['周']} | ${w['当周最低']} | ${w['常见最低价']} | ${w['店铺中位价']} | ${w['有货店铺']} |`), '',
  '最低价只算有货的标准商品，个别日子的极低价可能很快就下架。判断贵不贵，看中位价更可靠。', '', `每家店现在的报价：**[卡网比价 · ${p.title}](${SITE}/subscriptions/${p.id})** · [今日涨跌](${SITE}/price-changes)`, '',
  '## 其他套餐', '', topics.filter(q => q !== p).map(q => `[${q.title}](${url(q)})`).join(' · '), '', `[← 全部套餐今日涨跌](${PAGES})`, ''].join('\n'));
console.log(`ok ${day}：${rows.length} 个套餐，${topics.length} 个历史价页，降 ${down.length} 涨 ${up.length}`);
