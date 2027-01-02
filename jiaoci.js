// 大周校词：每条回复写完以后查一遍正文里的错称，认清是谁在说话，直接换成这个人该用的词；改了哪些列在正文下面，可以改回去。全部在本地查，不调用接口
const W = window.parent, D = W.document, KEY = 'dzjc-1', ID = 'dzjc';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const S = (() => { try { return Object.assign({ auto: true, show: false, mine: [] }, JSON.parse(W.localStorage.getItem(KEY) || '{}')); } catch (e) { return { auto: true, show: false, mine: [] }; } })();
const save = () => { try { W.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- 认人 ---------- */
// 身份归类：宦 女官 妃 皇嗣 宫人 女使 男仆
const ROLE = [
  ['宦', /内侍|中使|都知|押班|黄门|内臣|太监|公公|宦官|御药院|供奉官/],
  ['女官', /女官|尚宫|尚仪|尚服|尚食|尚寝|尚功|宫正|司正|典正|[司典掌](?:记|言|簿|闱|籍|乐|宾|赞|宝|衣|饰|仗|膳|酝|药|饎|设|舆|苑|灯|制|珍|彩|计)(?!人)/],
  ['皇嗣', /太子(?!妃)|皇子|公主|亲王|嗣王|[大二三四五六七八九]大王|(?<!郡)王｜/],
  ['妃', /太皇太后|太后|皇后|太妃|贵妃|淑妃|德妃|贤妃|宸妃|[\u4e00-\u9fa5]妃|昭仪|昭容|昭媛|修仪|修容|修媛|充仪|充容|充媛|婕妤|美人(?!儿)|才人|贵人|良娣/],
  ['宫人', /宫人|内人|宫女|小殿直/],
  ['女使', /女使|丫鬟|丫头|婢女|妈妈|嬷嬷|乳母|妳婆|养娘/],
  ['男仆', /老仆|男仆|仆人|小厮|管家|管事|长随|家丁|护院|门子|车夫|马夫|院子里的人/]
];
const roleOf = s => { let b = null; for (const [r, re] of ROLE) { const m = re.exec(s); if (m && (!b || m.index < b.i)) b = { r, i: m.index }; } return b; };
// 从状态栏里抄名册：名讳、身份；人际栏里的“某某（关系）”也算
function roster(texts, lore) {
  const R = new Map(), put = (n, d) => { n = (n || '').trim(); d = (d || '').trim(); if (n && d && n.length <= 8 && !/^无/.test(n)) R.set(n, d); };
  for (const t of texts) {
    for (const m of t.matchAll(/名讳[：:]\s*([^\n｜|（(]+)[^\n]*\n(?:(?!名讳)[^\n]*\n)*?身份[：:]\s*([^\n]+)/g)) put(m[1], m[2]);
    for (const m of t.matchAll(/人际[：:]\s*([^\n]+)/g)) for (const x of m[1].matchAll(/([^、，；\s（(]+)[（(]([^）)·]+)/g)) if (!R.has(x[1])) put(x[1], x[2]);
  }
  if (lore) for (const [n, d] of lore.R) R.set(n, R.has(n) ? R.get(n) + '｜' + d : d);
  R.lore = lore ? lore.text : ''; return R;
}
// 世界书、角色卡、玩家人设里写过的人：认“姓名：…／身份：…”“刘某某（贵妃）”和以人名作标题的条目
const KNOW = /尚书|侍郎|御史|中丞|学士|舍人|郎中|少卿|知县|知州|知府|通判|太尉|指挥使|宰相|首相|次相|参知|枢密|国公|夫人|郡君|淑人|宜人|安人|孺人/;
function people(docs) { // docs: [标题, 正文]
  const R = new Map(), put = (n, d) => { if (n && d && !R.has(n)) R.set(n, d.slice(0, 120)); }, nm = new RegExp('^[' + SUR + '][\\u4e00-\\u9fa5]{1,3}$');
  for (const [title, body] of docs) {
    const ls = body.split('\n');
    ls.forEach((l, k) => {
      const m = l.match(/^[\s\-*·#>"'【\[]*(?:姓名|名讳|名字|本名|全名)["'】\]]*\s*[：:]\s*["']?([\u4e00-\u9fa5]{2,4})/); if (!m) return;
      const d = []; for (let j = k; j < Math.min(ls.length, k + 14); j++) { if (j > k && /(?:姓名|名讳|本名|全名)["'】\]]*\s*[：:]/.test(ls[j])) break; const x = ls[j].match(/(?:身份|官职|职位|职务|差遣|封号|诰命|位份|位分|头衔|爵位|称号)["'】\]]*\s*[：:]\s*(.+)/); if (x) d.push(x[1].replace(/["',]+$/, '')); }
      put(m[1], d.join('｜'));
    });
    for (const m of body.matchAll(new RegExp('([' + SUR + '][\\u4e00-\\u9fa5]{1,2})[（(]([^（()）\\n]{2,40})[）)]', 'g'))) if (KNOW.test(m[2]) || roleOf(m[2])) put(m[1], m[2]);
    const t = (title || '').replace(/^[【\[（(][^】\]）)]*[】\]）)]\s*/, '').split(/[·\-—_｜|（(：:，,\s]/).filter(x => nm.test(x))[0];
    if (t) { const d = body.replace(/\s+/g, ' ').slice(0, 80); if (KNOW.test(d) || roleOf(d)) put(t, d); }
  }
  return { R, text: docs.map(d => d[0] + '\n' + d[1]).join('\n') };
}
// 大周世界书自带的条目是规矩，里头的人名只是举例，不算人物；玩家自己加进去的条目照查
const OWN = new Set('货币｜物价｜市井风气｜民间百业｜各行称谓｜财政、内库与商税｜民间文书与契约｜京城街市与去处｜大内·居所｜大内·六尚女官｜大内·机构与去处｜宫女·名目与规矩｜内侍·诸司与阶次｜内侍·权力与往来｜京中机构位置｜官制·改制、结衔与品阶｜官制·六部与寺监职掌｜官制·寄禄阶表｜官制·贴职次序｜官制·兼职与临时差遣｜官制·台谏｜官制·官服｜公文体系｜命妇封号｜宗室与辈分｜勋爵｜科举细则｜军队构成与武阶｜作息与朝参｜地方官与外任｜社会阶层｜官员处分与刑罚｜五服与丁忧｜庙号谥号｜行礼对照｜士大夫文化｜婚姻与女性｜家族、继承与宅院｜节令｜饮食起居与游艺｜宗教与民间信仰｜服饰·男子｜服饰·女子｜服饰·阶层与衣料｜服饰·禁用清单｜服饰·天子冠服、戎服与年少者｜刑杀与律法｜家族与各房｜消息流通｜宫闱之事｜地理·山川与水道｜地理·京城布局与京畿｜地理·北原路｜地理·陉西路｜地理·西京路｜地理·东海路｜地理·淮阳路｜地理·江东路｜地理·南楚路｜地理·锦川路｜地理·海门路｜地理·南岭路｜地理·北庭镇抚司｜地理·河西镇抚司｜地理·辽东镇抚司｜地理·西南镇抚司｜地理·疆域之外｜地理·路程表｜世家·清河崔氏｜世家·陇西李氏｜世家·太原王氏｜世家·会稽虞氏｜世家·汝南袁氏｜世家·五家关系｜京城司法与诏狱｜朝会与奏对｜皇家称谓与名讳细则｜官场雅称与书信｜闺名与女子名字｜亲属称谓与亲疏细则｜官宦子女称呼｜后妃入宫、册封与礼制｜外戚｜储君与东宫｜王府与公主宅｜妾室与婚前纳妾｜联姻门槛与入宫之家｜赘婿｜男女大防｜教坊与伶人｜日常饮食｜富贵与寻常人家｜择日、合婚与兆头｜鬼神、巫医、生育与丧葬｜天象与祥瑞｜医药与疫病｜治安、救火与验尸｜灾荒与荒政｜读书与学校｜赋税与差役｜田地与租佃｜报时与更漏｜丧礼与居丧｜宫中宴集'.split('｜'));
// 读眼下开着的世界书
async function lore() {
  const c = ctx(), H = W.TavernHelper || {}, names = new Set(), add = x => [].concat(x || []).forEach(n => n && names.add(n)), tr = f => { try { return f(); } catch (e) { return null; } };
  add(tr(() => H.getGlobalWorldbookNames && H.getGlobalWorldbookNames())); add(tr(() => H.getLorebookSettings && H.getLorebookSettings().selected_global_lorebooks));
  const k = tr(() => (H.getCharWorldbookNames ? H.getCharWorldbookNames('current') : H.getCharLorebooks && H.getCharLorebooks())); if (k) { add(k.primary); add(k.additional); }
  const ch = c.characters && c.characters[c.characterId]; add(tr(() => ch.data.extensions.world)); add(tr(() => c.chatMetadata.world_info)); add(tr(() => c.powerUserSettings.persona_description_lorebook));
  add(tr(() => [...D.querySelectorAll('#world_info option:checked')].map(o => o.textContent.trim())));
  const docs = [], sub = x => String(x || '').replace(/\{\{user\}\}/gi, c.name1 || '').replace(/\{\{char\}\}/gi, c.name2 || '');
  if (ch) docs.push([ch.name || '', sub([ch.description, ch.personality, ch.scenario].filter(Boolean).join('\n'))]);
  const per = tr(() => c.powerUserSettings.persona_description); if (per) docs.push([c.name1 || '', sub(per)]);
  for (const n of names) { const b = await Promise.race([Promise.resolve(tr(() => c.loadWorldInfo(n))).catch(() => null), new Promise(r => setTimeout(r, 3000))]); if (!b || !b.entries) continue;
    for (const e of Object.values(b.entries)) if (!e.disable && !OWN.has((e.comment || '').trim()) && !/^【常驻】/.test(e.comment || '')) docs.push([e.comment || (e.key || [])[0] || '', sub(e.content)]); }
  return people(docs);
}
// 这句话是谁说的：先看引号前后的话头，再看前一段
function speaker(t, i, R) {
  const L = Math.max(t.lastIndexOf('\n', i - 1) + 1, 0); let E = t.indexOf('\n', i); if (E < 0) E = t.length;
  const op = '“「"', cl = '”」"'; let a = i, b = i;
  while (a > L && !op.includes(t[a])) a--; while (b < E && !cl.includes(t[b])) b++;
  const back = t.slice(L, a), fore = t.slice(b + 1, E);
  const cut = s => s.split(/[“”「」"]/);
  const pre = cut(back).pop(), post = cut(fore)[0];
  const find = (s, tail) => { // tail：取最后一句里最先出现的人
    if (!s) return null; if (tail) { const p = s.replace(/[：:，,。\s]+$/, '').split(/[。！？；]/); s = p.pop() || ''; }
    let best = null; for (const [n, d] of R) { const k = s.indexOf(n); if (k >= 0 && (!best || k < best.i)) { const r = roleOf(n + '｜' + d + '｜'); best = { i: k, r: r ? r.r : '旁人', n }; } }
    const r = roleOf(s); if (r && (!best || r.i < best.i)) best = r; return best;
  };
  const lead = /[：:]\s*$/.test(pre) || /[道说问答禀回应]\s*[，,]?\s*$/.test(pre);
  let w = lead ? find(pre, true) || find(post) : find(post) || find(pre, true);
  if (w) return { r: w.r, sure: true };
  // 同段别处的话头，再往前一段
  w = find(back.replace(/[“「"][^”」"]*[”」"]/g, '，'), true); if (w) return { r: w.r, sure: true };
  const P = t.slice(0, Math.max(0, L - 1)).split('\n').filter(x => x.trim() && !/^<|^[^“]{1,4}[：:]/.test(x)).pop() || '';
  w = find(P.replace(/[“「"][^”」"]*[”」"]/g, '，'), true);
  return w ? { r: w.r, sure: false } : { r: '', sure: false };
}
// 在不在宫里：先信时间栏的地点，没有再看附近的字
const PAL = /大内|禁中|慈寿宫|宝慈宫|保庆宫|东宫|六宫|后宫|宫里|宫中|宫人|[\u4e00-\u9fa5]{1,2}殿(?!下)|殿[内外中上]|尚\S局/;
const palace = c => { if (!('pal' in c.S)) { const m = c.text.match(/<timebar>([\s\S]*?)<\/timebar>/i), l = m && m[1].split('\n')[2]; c.S.pal = l && l.trim() ? PAL.test(l) && !/宅|府|坊|街|茶|酒楼/.test(l) : undefined; } return c.S.pal != null ? c.S.pal : near(c, PAL, 160); };

/* ---------- 规矩表 ---------- */
// [找什么, 改成什么, { at:'q'只查对话 'n'只查叙述, opt:另外几种可选的, why:说明, keep:可以记住, skip:放过的情形 }]
// 改成什么：字符串，或函数；函数用 G(词) 表示“猜的”
const SUR = '赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨朱秦许何吕张孔曹严华金魏陶姜戚谢邹苏潘葛范彭鲁韦马方俞任袁柳史唐薛贺倪汤罗毕郝安常傅齐康伍余顾孟黄穆萧尹姚邵汪毛宋庞熊纪舒屈项祝董梁杜阮蓝季贾江颜郭梅盛林钟徐邱骆高夏蔡田樊胡凌霍虞万柯卢莫丁邓洪崔龚程裴陆荣翁段侯宁武刘景叶白蒲温庄晏瞿阎习容向易耿满匡文寇关沙曾游权岳楚';
const N = '大二三四五六七八九十', KING = '秦晋齐楚燕韩赵魏梁吴越蜀鲁卫郑宋陈蔡曹荆雍豫兖徐扬冀益岐颍濮邠申邓沂祁虢代潞滕薛许隋唐汉周福寿康瑞端恭景庄惠嘉靖昌信诚睿礼郡';
const G = w => ({ w, guess: true });
const near = (c, r, n = 90) => r.test(c.text.slice(Math.max(0, c.i - n), c.i + n));
const HIGH = /官家|皇上|万岁|父皇|母后|王爷|陛下|天子|太后|皇后|太妃|娘娘|圣人|贵妃|[\u4e00-\u9fa5]妃|昭仪|婕妤|殿下/;
const SEAT = '(?:贵|淑|德|贤|宸|丽|惠|华|顺|端|良|敬|庄|柔|昭|婉)妃|昭仪|昭容|昭媛|修仪|修容|修媛|充仪|充容|充媛|婕妤|美人|才人|贵人';
// 下人、宦官、女官的自称，按说话人来定
const self = c => {
  const s = c.who(), up = near(c, HIGH, 120), k = w => s.sure ? w : G(w);
  if (s.r === '宦') return k(up ? '臣' : '我');
  if (s.r === '女官') return k(up ? '妾' : '我');
  if (s.r === '妃') return k('妾');
  if (s.r === '宫人' || s.r === '女使') return k('婢子');
  if (s.r === '男仆') return k('小人');
  return G(/奴才/.test(c.m[0]) ? (palace(c) ? '臣' : '小人') : '婢子');
};
const SELFO = { at: 'q', opt: ['婢子', '妾', '臣', '我', '小人'], why: '按说话人定：宫人女使称婢子，女官称妾，宦官称臣（对旁人称我），男仆称小人' };
const maid = c => palace(c) ? '宫人' : '女使';
const OFF = /(尚书|侍郎|御史|中丞|学士|舍人|郎中|员外郎|少卿|谏议|司谏|正言|祭酒|博士|校书|知县|知州|知府|通判|推官|提刑|转运使|太尉|指挥使)/;
const office = c => { const s = c.m[1]; for (const [n, d] of c.R) if (n[0] === s) { const h = d.split(/[｜|]/)[0]; if (/首相|次相|宰相|参知|左丞|右丞|枢密|仆射/.test(h)) return s + '相公'; const o = h.match(OFF); if (o) return s + o[1].replace('员外郎', '员外'); } return G(s + '相公'); };
const noble = c => { const t = c.m[0]; for (const [n, d] of c.R) if (d.includes(t) && SUR.includes(n[0])) return n[0] + '夫人'; for (const x of [c.R.lore || '', c.text]) { const m = x.match(new RegExp('([' + SUR + '])(?:氏|[\\u4e00-\\u9fa5]{1,2}[，,（(：:\\s])[^。\\n]{0,16}' + t)) || x.match(new RegExp(t + '[，,（(：:\\s]{0,2}([' + SUR + '])(?:氏|[\\u4e00-\\u9fa5]{1,2}(?=[，,。）)\\s]))')); if (m) return m[1] + '夫人'; } return G('夫人'); };
const king = c => { const all = [...c.R.values()].join('｜') + c.text, s = new Set([...all.matchAll(new RegExp('([' + KING + '])王(?!爷|妃|朝|氏)', 'g'))].map(m => m[1]).filter(x => x !== '郡')); return s.size === 1 ? [...s][0] + '王' : ''; };
const RULES = [
  [/太皇太后娘娘/g, c => c.q ? '娘娘' : '太皇太后'],
  [/太后娘娘/g, c => c.q ? '娘娘' : '太后'],
  [/太妃娘娘/g, c => c.q ? '娘娘' : '太妃'],
  [/(?:皇后|中宫)娘娘/g, c => { if (!c.q) return '皇后'; const s = c.who(); return s.sure && s.r === '皇嗣' ? '娘娘' : '圣人'; }, { opt: ['圣人', '娘娘'], why: '旁人当面称圣人，她自己的子女称娘娘' }],
  [new RegExp('(' + SEAT + ')娘娘', 'g'), c => c.m[1]],
  [/皇后姐姐/g, '圣人'],
  [/梓童|爱后(?![悔来面果])/g, '皇后', { at: 'q' }],
  [/爱妃/g, '娘子', { at: 'q' }],
  [/万岁爷|皇帝陛下/g, '官家'],
  [/先帝爷/g, '先帝'],
  [/(?<![太先])(?<!太上)皇上/g, '官家'],
  [/皇阿玛|父皇/g, '爹爹'],
  [/(?<!祖)母后/g, c => c.q ? '娘娘' : G(near(c, /太后|慈寿宫/, 200) ? '太后' : '皇后'), { opt: ['太后', '皇后', '娘娘'] }],
  [/皇祖母/g, c => c.q ? '娘娘' : '太后'],
  [/皇兄/g, c => near(c, /官家|陛下/) ? '官家' : G('哥哥'), { at: 'q', opt: ['官家', '哥哥', '二哥'], why: '只用在叙述和文书里，当面按家里的排行叫' }],
  [/皇(弟|姐|妹)/g, c => ({ 弟: '弟弟', 姐: '姐姐', 妹: '妹妹' })[c.m[1]], { at: 'q' }],
  [/皇叔/g, () => G('叔父'), { at: 'q', opt: ['叔父', '二叔', '伯父'], why: '当面按家里的排行叫' }],
  [/小王爷/g, '郎君'],
  [new RegExp('([' + KING + '])王爷', 'g'), c => c.m[1] + '王'],
  [/王爷/g, c => { if (c.q && /^[，。！？、…—\s"”」]/.test(c.after)) return /郡王/.test(c.text) ? G(king(c) || '殿下') : '殿下'; return king(c) || (c.q ? '殿下' : G('殿下')); }, { opt: ['殿下'], why: '亲王当面称殿下，提起称“某王”；郡王不称殿下' }],
  [/本王(?!朝)/g, '我', { at: 'q' }],
  [new RegExp('([' + SUR + '])侧妃', 'g'), c => G(c.m[1] + '二姐'), { opt: c => [c.m[1] + '二姐', c.m[1] + '三姐', c.m[1] + '氏'], why: '亲王只有一位正妻，其余都是妾，按排行称', keep: true }],
  [/侧妃/g, '妾室'],
  [new RegExp('([' + KING + '])王妃', 'g'), c => c.m[1] + '王夫人'],
  [/(?<!太)王妃/g, '夫人'],
  [/福晋/g, '夫人'],
  [/小侯爷|小公爷|世子|贝勒|(?<![\u4e00-\u9fa5])阿哥/g, '郎君'],
  [/格格/g, '小娘子'],
  [/公主府邸?|驸马府邸?/g, c => '公主宅'],
  [/太子府邸?|东宫府邸?/g, '东宫'],
  [/(亲王|郡王)宅/g, c => c.m[1] + '府'],
  [new RegExp('([' + KING.replace('郡', '') + '])王宅', 'g'), c => c.m[1] + '王府'],
  [/(?<![\u4e00-\u9fa5])王宅/g, c => near(c, /亲王|郡王|殿下/) ? '王府' : G('王家'), { opt: ['王府', '王家'], why: '亲王、郡王住王府；姓王的人家写王家' }],

  [/哀家/g, '吾'],
  [/本宫(?![佛中里内外])/g, '我', { at: 'q' }],
  [/臣妾(?:身(?!子))?/g, '妾', { at: 'q', skip: c => near(c, /上表|表文|表笺|谢表|贺表|笺文|札子|奏状|稽首|顿首|诚惶/, 60) }],
  [/(?<![大小])朕(?![兆])/g, c => { const k = c.quote(); return /(?:^|[，。！？、\s])(?:大?娘娘|太皇太后|太后)[，。！？、…—]/.test(k) ? '臣' : null; }, { at: 'q', opt: ['臣', '儿', '朕'], why: '天子对太后、太皇太后称臣，极私下才称儿' }],
  [/(?<!妃)嫔妾(?!室)/g, '妾', { at: 'q' }],
  [/(?<![大功朝忠群外重老近使])(?:臣妇|臣女)(?![儿婿眷子])/g, '妾', { at: 'q' }],
  [/民妇|民女/g, c => near(c, /知县|知州|知府|公堂|衙|推官|开封|提刑|通判/) ? '小妇人' : '妾', { at: 'q' }],
  [/妾身(?![子上边体旁后侧前世份])/g, '妾', { at: 'q' }],
  [/儿臣/g, c => near(c, /垂拱殿|紫宸殿|大庆殿|崇政殿|朝会|百官|朝堂|上表|札子|陛下/, 160) ? '臣' : '儿', { opt: ['臣', '儿'], why: '当众对天子称臣，私下对父母称儿' }],
  [/臣弟|臣叔|臣侄/g, '臣', { at: 'q' }],
  [/草民/g, '小人'],
  [/咱家|杂家/g, c => c.who().r === '宦' || near(c, ROLE[0][1]) ? '我' : '我家', { at: 'q', opt: ['我', '我家'] }],
  [/老奴才|狗奴才/g, '混账'],
  [/大胆(?:狗)?奴才/g, '大胆'],
  [/(?<=这个|那个|好个|该死的)奴才(?!们)/g, '东西'],
  [/(?:奴才|奴婢|老奴|婢子)们/g, c => { const s = c.who(), k = { 宦: '臣等', 女官: '妾等', 妃: '妾等', 宫人: '婢子们', 女使: '婢子们', 男仆: '小人们' }[s.r]; if (c.m[0] === '婢子们' && (k === '婢子们' || !s.sure)) return null; return k && c.q && s.r !== '妃' ? k : maid(c) + '们'; }, { opt: ['宫人们', '下人们', '婢子们'] }],
  [/老奴|奴才|奴婢(?!们?(?:买卖|名籍|身契))/g, self, SELFO],
  [/(?<=[个名位些群]|刚刚|方才|那|叫|让|唤|命)婢子(?!们)/g, maid, { why: '“婢子”只能自称，说起别人要用宫人、女使', opt: ['宫人', '女使'] }],
  // 用对了词、却不该由这个人说的
  [/婢子/g, c => { const s = c.who(); return s.sure && /^(宦|女官|妃|男仆)$/.test(s.r) ? self(c) : null; }, { ...SELFO, own: true }],
  [/(?<![大功朝忠群外重老近使内诸众贤良权奸谏谋君])臣(?![子下僚工服民妾妻女等家属公])/g, c => { const s = c.who(); return s.sure && s.r === '女官' ? (near(c, HIGH, 120) ? '妾' : '我') : null; }, { at: 'q', opt: ['妾', '我', '臣'], why: '女官对天子、后妃称妾，不称臣' }],

  [/小太监/g, '小黄门'],
  [/太监/g, '内侍'],
  [new RegExp('([' + SUR + '])公公', 'g'), c => { for (const [n, d] of c.R) if (n[0] === c.m[1]) { const o = (n + d).match(/都知|押班|供奉|殿头|高品/); if (o) return c.m[1] + o[0]; } return G(c.m[1] + '押班'); }, { opt: c => [c.m[1] + '押班', c.m[1] + '都知', c.m[1] + '供奉'], why: '宦官称职名', keep: true }],
  [/公公/g, c => !c.q ? '内侍' : near(c, /有旨|口谕|传旨|宣旨|圣旨/) ? '中使' : G('押班'), { opt: ['押班', '都知', '中使'], why: '宦官称职名，奉旨出宫的称中使' }],
  [/掌事姑姑/g, '尚宫'],
  [/嬷嬷/g, c => palace(c) ? '内人' : '妈妈', { opt: ['妈妈', '内人'], why: '家里的老仆称某妈妈，宫里的称内人' }],
  [/丫鬟/g, maid],
  [/(?:小|傻|鬼|疯|死|臭|坏|你这|这|那)+丫头(?!们)/g, c => c.q ? c.m[0].replace(/[小死臭]?丫头/, '孩子') : '小' + maid(c), { opt: ['这孩子', '小女使', '小宫人'] }],
  [/丫头/g, maid],

  [new RegExp('([' + N + '])小姐(?![姐妹])', 'g'), c => c.m[1] + '娘子'],
  [/(?<!大)小姐(?![姐妹])/g, '小娘子', { skip: c => near(c, /行首|歌妓|官妓|勾栏|瓦子|女伎/, 60) }],
  [new RegExp('([' + N + '])姑娘', 'g'), c => c.m[1] + '娘子'],
  [/(?<!老)姑娘/g, '小娘子'],
  [/大少奶奶|大少夫人/g, '大郎娘子'],
  [/([二三四五六七八九十])(?:少奶奶|少夫人)/g, c => c.m[1] + '郎娘子'],
  [/少奶奶|少夫人|少主母/g, '娘子'],
  [new RegExp('([' + N + '])少爷', 'g'), c => c.m[1] + '郎'],
  [/小少爷|少爷/g, '郎君'],
  [/我(这|一|这个|一个)?老太太/g, c => '我' + (c.m[1] || '') + '老婆子'],
  [/老太太/g, c => near(c, /卖|市井|巷|摊|街坊|村|乡下|茶肆/, 60) ? '老妇人' : '太夫人', { opt: ['太夫人', '老妇人', '老婆子'], why: '官宦人家称太夫人，寻常老妇写老妇人' }],
  [/老夫人(?!微)|老太君|老封君/g, '太夫人'],
  [/老祖宗/g, c => palace(c) ? '娘娘' : '婆婆', { opt: ['婆婆', '娘娘', '太夫人'] }],
  [/青天大老爷|大老爷/g, '相公'],
  [new RegExp('([' + SUR + ']家?)老爷(?![子庙])', 'g'), c => c.m[1] + '官人'],
  [/老爷(?![子庙])/g, c => c.q ? '阿郎' : '官人', { opt: ['阿郎', '官人'] }],
  [new RegExp('([' + SUR + '])(?:姨娘|姨太太|姨奶奶)', 'g'), c => G(c.m[1] + '二姐'), { opt: c => [c.m[1] + '二姐', c.m[1] + '三姐'], why: '妾按排行称，冠她本人的姓', keep: true }],
  [/姨太太|姨奶奶|姨娘/g, () => G('二姐'), { opt: ['二姐', '三姐'], why: '妾按排行称，冠她本人的姓，如陈二姐' }],
  [/(?<![老姑])太太(?![平后妃])/g, '娘子'],
  [/([大二三四五六])奶奶/g, c => c.m[1] + '郎娘子'],
  [/(?<![少姑])奶奶/g, '婆婆', { opt: ['婆婆', '娘子'], why: '祖母称婆婆，主妇称娘子' }],
  [/通房(?:丫头|丫鬟)?/g, '侍妾'],
  [/侧室/g, '妾室'],
  [/三妻四妾/g, '姬妾成群'],
  [/平妻/g, '妾'],
  [/相爷/g, '相公'],
  [/这位爷/g, '这位官人'],
  [/(?<![老少王大小相])([二三四五六七八九])爷(?![爷们孙])/g, c => c.m[1] + '郎'],
  [/小爷(?!爷)/g, '我', { at: 'q' }],
  [new RegExp('([' + SUR + '])大人(?!家|物|们?孩)', 'g'), office, { opt: c => [c.m[1] + '相公', c.m[1] + '官人'], why: '官员称官职，如张侍郎', keep: true }],
  [/(?<![\u4e00-\u9fa5])大人(?=[，。！？、…—])/g, '相公', { at: 'q', opt: ['相公', '官人'], why: '官员称官职或相公；“大人”只指父母长辈' }],

  [/众位?爱卿|众卿家|爱卿们/g, '卿等'],
  [/爱卿/g, '卿'],
  [/圣旨到/g, '有旨'],
  [/谢主隆恩/g, '谢陛下恩典'],
  [/奉天承运[，,、 ]?皇帝诏曰[：:，,]?/g, '门下：'],
  [/奉天承运/g, '门下'],
  [/[，。,]?\s*钦此/g, c => near(c, /门下|奉天承运|制书/, 400) ? '。主者施行' : ''],
  [/御书房|养心殿/g, '崇政殿', { opt: ['崇政殿', '延和殿', '垂拱殿'], why: '视朝在垂拱殿，看章奏在崇政殿、延和殿' }],
  [/上书房/g, '资善堂'],
  [/万福金安/g, '万福'],
  [/请安(?![坐心歇置排顿静])/g, '问安'],
  [/跪安吧|跪安罢/g, '退下罢'],
  [/跪安/g, '告退'],
  [/打千儿?/g, '作揖'],
  [/蹲安/g, '道了个万福'],
  [/(太皇太后|太后|皇后|官家|陛下|娘娘|圣人|殿下|娘子)(?:万福)?吉祥(?!话)/g, c => c.m[1] + '万福'],
  [/(?<![\u4e00-\u9fa5])喳(?![\u4e00-\u9fa5])/g, '是', { at: 'q' }],
  [/保重[龙凤]体/g, '保重'],
  [/[龙凤]体(?:欠安|违和|有恙|不适)/g, '不豫'],
  [/龙体/g, c => c.q ? '身子' : '圣躬', { opt: ['圣躬', '身子'] }],
  [/凤体/g, c => !c.q && near(c, /太后/, 40) ? '慈躬' : '身子', { opt: ['慈躬', '身子'] }],
  [/(太皇太后|太后|娘娘)(的)?圣躬/g, c => c.m[1] + (c.m[2] || '') + '慈躬'],
  [/甚么/g, '什么'],
  [/仔细(?=着凉|脚下|烫|摔|伤|手|别)/g, '当心'],
  [/(?!封)[\u4e00-\u9fa5]国夫人/g, noble, { opt: ['夫人'], keep: true, why: '平日不叫全衔，提起称娘家姓＋夫人', skip: c => near(c, /诏|告身|制书|制曰|册|敕|朝贺|特封|进封|封为|加封/, 30) }]
];

/* ---------- 查 ---------- */
// 不查的地方：思维链、代码、注释、标签本身；状态栏“身份”一行只放过国夫人全衔
function mask(t) {
  const no = new Uint8Array(t.length), q = new Uint8Array(t.length), id = new Uint8Array(t.length);
  const fill = (a, r) => { for (const m of t.matchAll(r)) a.fill(1, m.index, m.index + m[0].length); };
  fill(no, /<(think|thinking|reasoning|cot|thought|思考|思维链)>[\s\S]*?<\/\1>/gi);
  const e = t.match(/^[\s\S]*<\/(?:think|thinking|thought|思考|思维链)>/i); if (e) no.fill(1, 0, e[0].length);
  fill(no, /```[\s\S]*?(?:```|$)/g); fill(no, /<!--[\s\S]*?-->/g); fill(no, /<[^<>\n]{1,200}>/g);
  fill(id, /^身份[：:].*$/gm);
  let on = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === '\n') on = false;
    else if (no[i]) continue;
    else if (ch === '“' || ch === '「') on = true;
    else if (ch === '”' || ch === '」') on = false;
    else if (ch === '"') on = !on;
    else if (on) q[i] = 1;
  }
  return { no, q, id };
}
function scan(t, R = roster([t])) {
  const { no, q, id } = mask(t), used = new Uint8Array(t.length), hit = [], memo = {};
  const mine = S.mine.map(([a, b]) => [new RegExp(esc(a), 'g'), b, { mine: true }]);
  for (const [re, to, o = {}] of [...mine, ...RULES]) for (const m of t.matchAll(re)) {
    const i = m.index, n = m[0].length;
    let bad = false; for (let k = i; k < i + n; k++) if (no[k] || used[k]) { bad = true; break; }
    if (bad || (o.at === 'q' && !q[i]) || (o.at === 'n' && q[i])) continue;
    const c = { text: t, i, m, R, S: memo, q: !!q[i], after: t.slice(i + n, i + n + 2), who: () => speaker(t, i, R), quote: () => { let a = i, b = i; while (a > 0 && !/[“「"\n]/.test(t[a - 1])) a--; while (b < t.length && !/[”」"\n]/.test(t[b])) b++; return t.slice(a, b); } };
    if (!o.mine && /国夫人/.test(m[0]) && id[i]) continue;
    if (o.skip && o.skip(c)) continue;
    let r = typeof to === 'function' ? to(c) : to; if (r == null) continue;
    const guess = !!r.guess; if (guess) r = r.w;
    used.fill(1, i, i + n);
    const opt = (typeof o.opt === 'function' ? o.opt(c) : o.opt || []).filter(x => x !== r);
    hit.push({ i, w: m[0], to: r, opt, guess, why: o.why || '', keep: !!o.keep || !!o.mine, mine: !!o.mine });
  }
  return hit.sort((a, b) => a.i - b.i);
}
// 返回改好的正文和清单；清单里的 i 是改后正文里的位置
function fix(t, auto = S.auto, R) {
  let out = '', last = 0; const done = [], ask = [];
  for (const h of scan(t, R)) {
    if (h.to === h.w) continue;
    out += t.slice(last, h.i);
    if (auto || h.mine) { done.push({ ...h, i: out.length }); out += h.to; } else { ask.push({ ...h, i: out.length }); out += h.w; }
    last = h.i + h.w.length;
  }
  return { text: out + t.slice(last), done, ask };
}

/* ---------- 写回 ---------- */
const ctx = () => W.SillyTavern && W.SillyTavern.getContext();
const el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let st = null, busy = false; // 当前这条的清单
async function write(id, text) {
  const c = ctx(), m = c.chat[id]; if (!m) return;
  m.mes = text; if (Array.isArray(m.swipes) && m.swipes[m.swipe_id || 0] != null) m.swipes[m.swipe_id || 0] = text;
  if (m.extra && m.extra.display_text) delete m.extra.display_text;
  busy = true;
  try {
    if (c.updateMessageBlock) { c.updateMessageBlock(id, m); const T = c.eventTypes || c.event_types; await c.eventSource.emit(T.MESSAGE_UPDATED, id); }
    else if (W.TavernHelper && W.TavernHelper.setChatMessages) await W.TavernHelper.setChatMessages([{ message_id: id, message: text }], { refresh: 'affected' });
    if (c.saveChat) await c.saveChat();
  } catch (e) { console.error('[大周校词]', e); } finally { busy = false; }
}
async function run(id, hand) {
  const c = ctx(); if (!c || !c.chat) return;
  if (id == null) for (id = c.chat.length - 1; id >= 0 && (c.chat[id].is_user || c.chat[id].is_system); id--);
  const m = c.chat[+id]; id = +id;
  if (!m || m.is_user || m.is_system || !m.mes) return;
  if (st && st.id === id && st.text === m.mes && (!hand || st.done.length + st.ask.length)) { if (hand) { st.peek = !(st.peek && host.isConnected); st.open = true; } return draw(); }
  const old = c.chat.slice(Math.max(0, id - 30), id + 1).filter(x => x && !x.is_user && x.mes).map(x => x.mes), who = await lore().catch(e => (console.warn('[大周校词] 世界书没读到', e), null)), r = fix(m.mes, S.auto, roster(old, who));
  if (!c.chat[id] || c.chat[id] !== m) return;
  st = { id, text: r.text, done: r.done, ask: r.ask, open: hand || false, peek: !!hand };
  if (r.text !== m.mes) await write(id, r.text);
  if (hand && !r.done.length && !r.ask.length) { try { W.toastr.success('这一条没有查出错称', '大周校词'); } catch (e) {} }
  draw();
}
// 把清单里某一处换掉，并把后面的位置顺移
async function swap(h, from, to, remember) {
  const m = ctx().chat[st.id]; if (!m || m.mes !== st.text) { clear(); st = null; return; }
  if (st.text.substr(h.i, from.length) !== from) return;
  st.text = st.text.slice(0, h.i) + to + st.text.slice(h.i + from.length);
  const d = to.length - from.length; for (const x of [...st.done, ...st.ask]) if (x !== h && x.i > h.i) x.i += d;
  if (remember && from !== to) { S.mine = S.mine.filter(x => x[0] !== h.w); S.mine.push([h.w, to]); save(); }
  await write(st.id, st.text); draw();
}

/* ---------- 清单 ---------- */
const CSS = `:host{all:initial;display:block;margin:10px 0 4px}*{box-sizing:border-box;margin:0;padding:0}[hidden]{display:none!important}
.b{font:14px/1.65 'Songti SC','STSong','Noto Serif SC','SimSun',serif;color:#2b2117;background:#f6eedb;border:1px solid #cdb98c;border-radius:4px;overflow:hidden;text-align:left}
button,input{font:inherit;color:inherit}button{background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}:focus-visible{outline:2px solid #8b2f20;outline-offset:-2px}
.h{display:flex;width:100%;align-items:center;gap:10px;padding:8px 12px;min-height:40px;text-align:left}.h b{color:#8b2f20}.h span{flex:1}.h em{font-style:normal;color:#665540}
.l{border-top:1px solid #dccba3;max-height:min(46vh,340px);overflow:auto;overscroll-behavior:contain;padding:2px 12px 8px}
.r{padding:9px 0;border-bottom:1px solid #e6d9b8}.r:last-of-type{border:0}.s{word-break:break-all}.s mark{background:#f0d4b0;color:#8b2f20;font-weight:700;padding:0 2px}.s s{color:#8a795f;margin-right:3px}
.y{color:#665540;font-size:13px}.o{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}
.o button,.f button{min-height:34px;padding:3px 12px;border:1px solid #b99f6b;border-radius:3px;background:#fffaf0}.o button.p{border-color:#8b2f20;color:#8b2f20}
.o input[type=text]{width:7.5em;min-height:34px;padding:3px 8px;border:1px solid #b99f6b;border-radius:3px;background:#fffdf7}.o label{display:flex;gap:5px;align-items:center;min-height:34px;color:#665540;font-size:13px}
.f{display:flex;flex-wrap:wrap;gap:8px;padding-top:9px;border-top:1px solid #dccba3;color:#665540;font-size:13px}`;
const host = el('div'); host.id = ID; const root = host.attachShadow({ mode: 'open' });
['touchstart', 'touchmove', 'touchend', 'pointerdown', 'mousedown', 'click', 'keydown', 'keyup', 'keypress'].forEach(k => host.addEventListener(k, e => e.stopPropagation(), { passive: true }));
const clear = () => host.remove();
function snip(h, now) {
  const t = st.text, a = Math.max(0, h.i - 14), p = el('div', 's');
  p.append((a ? '…' : '') + t.slice(a, h.i).replace(/^.*>/s, '').replace(/\s+/g, ' ')); if (now !== h.w) p.append(el('s', '', h.w)); p.append(el('mark', '', now || '（删去）'));
  p.append(t.slice(h.i + now.length, h.i + now.length + 14).replace(/\s+/g, ' ') + '…'); return p;
}
function draw() {
  if (!st) return clear();
  const all = st.done.length + st.ask.length, mes = D.querySelector('#chat .mes[mesid="' + st.id + '"]'), at = mes && mes.querySelector('.mes_text');
  if (!all || !at || !(S.show || st.peek || st.ask.length)) return clear(); // 平时不露面；关了自动改才需要人来定
  const top = (root.querySelector('.l') || {}).scrollTop || 0;
  root.replaceChildren(el('style', '', CSS)); const b = el('div', 'b'), h = el('button', 'h'); root.append(b); b.append(h);
  const gs = st.done.filter(x => x.guess).length, s = el('span'); s.append(el('b', '', '校词'), '　' + [st.done.length && '已改 ' + st.done.length + ' 处', gs && gs + ' 处是猜的', st.ask.length && st.ask.length + ' 处等你定'].filter(Boolean).join('，'));
  h.append(s, el('em', '', st.open ? '收起' : '点开看')); h.setAttribute('aria-expanded', String(!!st.open)); h.onclick = () => { st.open = !st.open; draw(); };
  if (st.open) {
    const l = el('div', 'l'); b.append(l);
    const row = (x, now) => {
      const r = el('div', 'r'), o = el('div', 'o'), box = el('input'), lab = el('label'), inp = el('input'), ok = el('button', '', '改'), fresh = now === x.w;
      r.append(snip(x, now)); if (x.guess || (fresh && x.why)) r.append(el('div', 'y', (x.guess && !fresh ? '这处是猜的。' : '') + x.why));
      box.type = 'checkbox'; lab.append(box, '以后都这样改');
      const go = to => { st.ask = st.ask.filter(y => y !== x); if (!st.done.includes(x)) st.done.push(x); const keep = box.checked; x.opt = [...new Set([now, x.to, ...x.opt])].filter(y => y !== to && y !== x.w && y); x.to = to; x.guess = false; swap(x, now, to, keep); };
      for (const w of fresh ? [x.to, ...x.opt] : x.opt) { if (!w) continue; const k = el('button', 'p', w); k.onclick = () => go(w); o.append(k); }
      if (fresh || x.guess || x.keep) {
        inp.type = 'text'; inp.placeholder = '自己填'; inp.setAttribute('aria-label', '把' + x.w + '改成'); inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) go(inp.value.trim()); };
        ok.onclick = () => inp.value.trim() && go(inp.value.trim()); o.append(inp, ok);
      }
      const no = el('button', '', fresh ? '不改' : '改回去');
      no.onclick = () => { if (fresh) { st.ask = st.ask.filter(y => y !== x); draw(); } else { st.done = st.done.filter(y => y !== x); swap(x, now, x.w); } };
      o.append(no); if (x.keep) o.append(lab); r.append(o); l.append(r);
    };
    st.ask.forEach(x => row(x, x.w));
    [...st.done].sort((a, b) => b.guess - a.guess || a.i - b.i).forEach(x => row(x, x.to));
    const f = el('div', 'f'), a = el('button', '', S.auto ? '自动改：开' : '自动改：关'); a.onclick = () => { S.auto = !S.auto; save(); draw(); }; f.append(a);
    const v = el('button', '', S.show ? '每轮都显示：开' : '每轮都显示：关'), z = el('button', '', '藏起来'); v.onclick = () => { S.show = !S.show; st.peek = true; save(); draw(); }; z.onclick = () => { S.show = false; st.peek = false; save(); draw(); }; f.append(v, z);
    for (const [w, to] of S.mine) { const k = el('button', '', w + ' 改 ' + to + '　×'); k.title = '删掉这条记住的改法'; k.onclick = () => { S.mine = S.mine.filter(y => y[0] !== w); save(); draw(); }; f.append(k); }
    l.append(f); l.scrollTop = top;
  }
  if (host.previousElementSibling !== at) at.after(host);
}

/* ---------- 挂上 ---------- */
if (W.__dzjcOff) try { W.__dzjcOff(); } catch (e) {}
const offs = []; let tm = 0;
(function boot(n) {
  const c = ctx(); if (!c || !c.eventSource) { if (n < 60) setTimeout(() => boot(n + 1), 500); return; }
  const T = c.eventTypes || c.event_types, on = (k, f) => { if (!k) return; c.eventSource.on(k, f); offs.push(() => c.eventSource.removeListener(k, f)); };
  const got = (id, type) => { if (busy || type === 'first_message' || type === 'impersonate') return; clearTimeout(tm); tm = setTimeout(() => run(id), 250); };
  on(T.MESSAGE_RECEIVED, got); on(T.CHARACTER_MESSAGE_RENDERED, got);
  const gone = () => { if (!busy) { st = null; clear(); } };
  on(T.CHAT_CHANGED, gone); on(T.MESSAGE_SWIPED, gone); on(T.MESSAGE_DELETED, gone); on(T.MESSAGE_EDITED, gone); on(T.GENERATION_STARTED, (t, o, dry) => { if (!dry) gone(); });
  try { if (typeof eventOn === 'function' && typeof getButtonEvent === 'function') eventOn(getButtonEvent('校词'), () => run(null, true)); } catch (e) {}
})(0);
W.__dzjcOff = () => { offs.forEach(f => f()); clearTimeout(tm); clear(); };
window.addEventListener('pagehide', () => W.__dzjcOff && W.__dzjcOff());
W.__dzjc = { fix, scan, run, roster, speaker, people };
