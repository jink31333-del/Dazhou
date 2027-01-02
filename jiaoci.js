// 大周校词：每条回复写完以后查一遍正文里的错称，拿得准的当场改好，拿不准的列在正文下面让人点选。全部在本地查，不调用接口
const W = window.parent, D = W.document, KEY = 'dzjc-1', ID = 'dzjc';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const S = (() => { try { return Object.assign({ auto: true, mine: [] }, JSON.parse(W.localStorage.getItem(KEY) || '{}')); } catch (e) { return { auto: true, mine: [] }; } })();
const save = () => { try { W.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- 规矩表 ---------- */
// [找什么, 改成什么(字符串或函数；函数返回空就转为待定), { at:'q'只查对话 'n'只查叙述, opt:[待定时给的选项], why:说明, ask:true 一律待定 }]
const SUR = '赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨朱秦许何吕张孔曹严华金魏陶姜戚谢邹苏潘葛范彭鲁韦马方俞任袁柳史唐薛贺倪汤罗毕郝安常傅齐康伍余顾孟黄穆萧尹姚邵汪毛宋庞熊纪舒屈项祝董梁杜阮蓝季贾江颜郭梅盛林钟徐邱骆高夏蔡田樊胡凌霍虞万柯卢莫丁邓洪崔龚程裴陆荣翁段侯宁武刘景叶白蒲温庄晏瞿阎习容向易耿满匡文寇关沙曾游权岳楚';
const NUM = { 大: '大', 二: '二', 三: '三', 四: '四', 五: '五', 六: '六', 七: '七', 八: '八', 九: '九', 十: '十' }, N = '大二三四五六七八九十';
const EUN = /内侍|中使|都知|押班|黄门|内臣|太监|公公|宦/;
const near = (c, r, n = 90) => r.test(c.text.slice(Math.max(0, c.i - n), c.i + n));
const SEAT = '(?:贵|淑|德|贤|宸|丽|惠|华|顺|端|良|敬|庄|柔|昭|婉)妃|昭仪|昭容|昭媛|修仪|修容|修媛|充仪|充容|充媛|婕妤|美人|才人|贵人';
const RULES = [
  [/太皇太后娘娘/g, c => c.q ? '娘娘' : '太皇太后'],
  [/太后娘娘/g, c => c.q ? '娘娘' : '太后'],
  [/太妃娘娘/g, c => c.q ? '娘娘' : '太妃'],
  [/(?:中宫)?(?:皇后|中宫)娘娘/g, c => c.q ? '圣人' : '皇后'],
  [new RegExp('(' + SEAT + ')娘娘', 'g'), c => c.m[1]],
  [/皇后姐姐/g, '圣人'],
  [/万岁爷|皇帝陛下/g, '官家'],
  [/先帝爷/g, '先帝'],
  [/(?<![太先])(?<!太上)皇上/g, '官家'],
  [/皇阿玛|父皇/g, '爹爹'],
  [/(?<!祖)母后/g, c => c.q ? '娘娘' : '', { opt: ['太后', '皇后', '娘娘'] }],
  [/皇祖母/g, c => c.q ? '娘娘' : '太后'],
  [/皇兄|皇弟|皇叔|皇姐|皇妹/g, '', { at: 'q', opt: ['官家', '哥哥', '二哥', '二叔', '二姐'], why: '只用在叙述和文书里，当面按家里的排行叫' }],
  [/小王爷/g, '', { opt: ['大郎', '郎君'], why: '王公之子按排行称某郎' }],
  [/王爷/g, c => c.q && /^[，。！？、…—\s"”]/.test(c.after) && !/郡王/.test(c.text) ? '殿下' : '', { opt: ['殿下'], why: '亲王当面称殿下，提起称“某王”；郡王不称殿下' }],
  [/本王(?!朝)/g, '我', { at: 'q' }],
  [/(?<!太)侧妃/g, '', { opt: ['妾室', '二姐'], why: '亲王只有一位正妻，其余都是妾' }],
  [/(?<!太)王妃/g, '', { opt: ['王夫人', '夫人'], why: '前面带封号的改“王夫人”（雍王夫人），单说的改“夫人”' }],
  [/福晋/g, '夫人'],
  [/小侯爷|小公爷/g, '郎君'],
  [/世子/g, '', { opt: ['大郎', '郎君'], why: '此间没有世子' }],
  [/格格|贝勒|(?<![\u4e00-\u9fa5])阿哥/g, '', { opt: ['小娘子', '郎君'], why: '清代的叫法' }],
  [/(?:长|大长)?公主府邸?|驸马府邸?/g, c => c.m[0].replace(/驸马府邸?/, '公主宅').replace(/府邸?$/, '宅')],
  [/太子府邸?|东宫府邸?/g, '东宫'],
  [/(亲王|郡王)宅/g, c => c.m[1] + '府'],
  [/(?<![\u4e00-\u9fa5])王宅/g, '', { opt: ['王府', '王家'], why: '亲王、郡王住王府；姓王的人家写王家' }],

  [/哀家/g, '吾'],
  [/本宫(?![佛中里内外])/g, '我', { at: 'q' }],
  [/臣妾身|臣妾/g, c => c.m[0] === '臣妾身' ? '妾身' : '妾', { at: 'q' }],
  [/(?<!妃)嫔妾(?!室)/g, '妾', { at: 'q' }],
  [/(?<![大功朝忠群外重老近使])(?:臣妇|臣女)(?![儿婿眷子])/g, '妾', { at: 'q' }],
  [/民妇|民女/g, c => near(c, /知县|知州|知府|公堂|衙|推官|开封|提刑|通判/) ? '小妇人' : '妾', { at: 'q' }],
  [/妾身(?![子上边体旁后侧前世份])/g, '妾', { at: 'q' }],
  [/儿臣/g, '', { opt: ['臣', '儿'], why: '当众对天子称臣，私下对父母称儿' }],
  [/臣弟|臣叔|臣侄/g, '臣', { at: 'q' }],
  [/草民/g, '小人'],
  [/咱家|杂家/g, c => near(c, EUN) ? '我' : '', { at: 'q', opt: ['我', '我家'] }],
  [/老奴才|狗奴才/g, '', { opt: ['混账'], why: '“奴才”不用' }],
  [/老奴|奴才/g, c => near(c, EUN) ? '臣' : '', { opt: ['臣', '小人', '婢子'], why: '宦官对天子后妃称臣、对旁人称我，男仆称小人，女使宫人称婢子' }],
  [/奴婢(?!们?(?:买卖|名籍|身契))/g, c => near(c, EUN) || near(c, /女官|尚宫|尚仪|尚服|尚食|尚寝|尚功|宫正|[司典掌][记言簿闱籍乐宾赞宝衣饰仗膳酝药饎设舆苑灯制珍彩计]/, 60) ? '' : '婢子', { at: 'q', opt: ['婢子', '妾', '臣'], why: '寻常宫人女使称婢子，女官称妾，宦官称臣' }],

  [/小太监/g, '小黄门'],
  [/太监/g, '内侍'],
  [/公公/g, '', { opt: ['中使', '都知', '押班', '内侍'], why: '称职名：某都知、某押班，奉旨出宫的称中使' }],
  [/掌事姑姑/g, '尚宫'],
  [/嬷嬷/g, c => near(c, /宫人|尚宫|殿|内侍|大内/) ? '' : '妈妈', { opt: ['妈妈', '内人'], why: '家里的老仆称某妈妈，宫里的称内人或职名' }],
  [/丫鬟/g, c => near(c, /慈寿宫|宝慈宫|保庆宫|东宫|六宫|宫里|宫中|宫人|[宁寿睢]殿|殿[内外中]|阁中|内侍/, 160) ? '宫人' : '女使', { opt: ['女使', '宫人'] }],
  [/(?<!小)丫头/g, '', { opt: ['女使', '小娘子'], why: '家中婢女称女使，自家女孩按排行称' }],
  [/小丫头/g, '', { opt: ['小女使', '小娘子'] }],

  [new RegExp('([' + N + '])小姐(?![姐妹])', 'g'), c => c.m[1] + '娘子'],
  [/(?<![大])小姐(?![姐妹])/g, c => near(c, /行首|歌妓|官妓|勾栏|瓦子|女伎/, 60) ? '' : '小娘子', { opt: ['小娘子'], why: '“小姐”在宋代称歌妓女伎，良家女子称小娘子' }],
  [new RegExp('([' + N + '])姑娘', 'g'), c => c.m[1] + '娘子'],
  [/(?<!老)姑娘/g, '小娘子'],
  [/大少奶奶|大少夫人/g, '大郎娘子'],
  [new RegExp('([二三四五六七八九十])(?:少奶奶|少夫人)', 'g'), c => c.m[1] + '郎娘子'],
  [/少奶奶|少夫人|少主母/g, '娘子'],
  [new RegExp('([' + N + '])少爷', 'g'), c => c.m[1] + '郎'],
  [/小少爷|少爷/g, '郎君'],
  [/我(这|一|这个|一个)?老太太/g, c => '我' + (c.m[1] || '') + '老婆子'],
  [/老太太/g, '', { opt: ['太夫人', '老婆子', '老妇人'], why: '官宦人家称太夫人；老人说笑自称老婆子；寻常老妇写老妇人' }],
  [/老夫人(?!微)|老太君|老封君/g, '太夫人'],
  [/老祖宗/g, '', { opt: ['婆婆', '娘娘', '太夫人'], why: '孙辈称婆婆，宫里称娘娘' }],
  [/青天大老爷|大老爷/g, '相公'],
  [new RegExp('([' + SUR + '])老爷(?![子庙])', 'g'), c => c.m[1] + '官人'],
  [/老爷(?![子庙])/g, c => c.q ? '阿郎' : '', { opt: ['阿郎', '官人'], why: '下人称男主人阿郎、官人' }],
  [/姨太太/g, '', { opt: ['二姐', '三姐'], why: '妾按排行称，冠她本人的姓' }],
  [/(?<![老姑])太太(?![平后妃])/g, '娘子'],
  [/(?<![少姑])奶奶/g, '', { opt: ['婆婆', '娘子'], why: '祖母称婆婆，主妇称娘子' }],
  [/姨娘/g, '', { opt: ['二姐', '三姐'], why: '妾按排行称，冠她本人的姓，如陈二姐' }],
  [/通房/g, '', { opt: ['妾', '女使'] }],
  [/侧室/g, '妾室'],
  [/三妻四妾/g, '姬妾成群'],
  [/平妻/g, '', { opt: ['妾'], why: '此间一夫一妻' }],
  [/相爷/g, '相公'],
  [/这位爷/g, '这位官人'],
  [/(?<![老少王大小相])([二三四五六七八九])爷(?![爷们孙])/g, c => c.m[1] + '郎'],
  [/小爷(?!爷)/g, '我', { at: 'q' }],
  [new RegExp('([' + SUR + '])大人(?!家|物|们?孩)', 'g'), '', { opt: c => [c.m[1] + '相公', c.m[1] + '官人'], why: '官员最好称官职，如张侍郎' }],
  [/(?<![\u4e00-\u9fa5])大人(?=[，。！？、…—])/g, '', { at: 'q', opt: ['相公', '官人'], why: '官员称官职或相公；“大人”只指父母长辈' }],

  [/众位?爱卿|众卿家|爱卿们/g, '卿等'],
  [/爱卿/g, '卿'],
  [/圣旨到/g, '有旨'],
  [/谢主隆恩/g, '谢陛下恩典'],
  [/奉天承运[，,、 ]?皇帝诏曰[：:，,]?/g, '', { opt: ['门下：'], why: '制书以“门下”起首' }],
  [/奉天承运/g, '', { opt: ['门下'], why: '制书以“门下”起首' }],
  [/钦此/g, '', { opt: ['主者施行'], why: '制书以“主者施行”作结；口谕说完即止' }],
  [/御书房|养心殿/g, '', { opt: ['崇政殿', '延和殿', '垂拱殿'], why: '视朝在垂拱殿，看章奏在崇政殿、延和殿' }],
  [/上书房/g, '资善堂'],
  [/万福金安/g, '万福'],
  [/请安(?![坐心歇置排顿静])/g, '问安'],
  [/跪安吧|跪安罢/g, '退下罢'],
  [/跪安/g, '', { opt: ['告退'] }],
  [/打千儿?|蹲安/g, '', { opt: ['作揖', '道了个万福'], why: '男子作揖唱喏，女子道万福' }],
  [/(太皇太后|太后|皇后|官家|陛下|娘娘|圣人|殿下|娘子)(?:万福)?吉祥(?!话)/g, c => c.m[1] + '万福'],
  [/(?<![\u4e00-\u9fa5])喳(?![\u4e00-\u9fa5])/g, '是', { at: 'q' }],
  [/保重[龙凤]体/g, '保重'],
  [/[龙凤]体(?:欠安|违和|有恙|不适)/g, '不豫'],
  [/龙体/g, '', { opt: ['圣躬', '身子'], why: '奏疏书信写圣躬，当面只说身子' }],
  [/凤体/g, '', { opt: ['慈躬', '身子'], why: '太后写慈躬，当面只说身子' }],
  [/(太皇太后|太后|娘娘)(的)?圣躬/g, c => c.m[1] + (c.m[2] || '') + '慈躬'],
  [/甚么/g, '什么'],
  [/仔细(?=着凉|脚下|烫|摔|伤|手|别)/g, '当心'],
  [/(?<=[个名位些群]|刚刚|方才|那|叫|让|唤|命)婢子|婢子们/g, '', { opt: c => /们/.test(c.m[0]) ? ['宫人们', '女使们', '婢子等'] : ['宫人', '女使'], why: '“婢子”只能自称，说起别人要用宫人、女使' }],
  [/(?!封)[\u4e00-\u9fa5]国夫人/g, c => '', { opt: ['夫人'], why: '平日不叫全衔，提起称娘家姓＋夫人。可以自己填，如“刘夫人”', skip: c => near(c, /诏|告身|制书|制曰|册|敕|朝贺|特封|进封|封为|加封/, 30) }]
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
function scan(t) {
  const { no, q, id } = mask(t), used = new Uint8Array(t.length), hit = [];
  const mine = S.mine.map(([a, b]) => [new RegExp(esc(a), 'g'), b, { mine: true }]);
  for (const [re, to, o = {}] of [...mine, ...RULES]) for (const m of t.matchAll(re)) {
    const i = m.index, n = m[0].length;
    let bad = false; for (let k = i; k < i + n; k++) if (no[k] || used[k]) { bad = true; break; }
    if (bad || (o.at === 'q' && !q[i]) || (o.at === 'n' && q[i])) continue;
    const c = { text: t, i, m, q: !!q[i], after: t.slice(i + n, i + n + 2) };
    if (!o.mine && /国夫人/.test(m[0]) && id[i]) continue;
    if (o.skip && o.skip(c)) continue;
    const r = typeof to === 'function' ? to(c) : to;
    used.fill(1, i, i + n);
    hit.push({ i, w: m[0], to: r, opt: typeof o.opt === 'function' ? o.opt(c) : o.opt || (r ? [r] : []), why: o.why || '', mine: !!o.mine });
  }
  return hit.sort((a, b) => a.i - b.i);
}
// 返回改好的正文和清单；清单里的 i 是改后正文里的位置
function fix(t, auto = S.auto) {
  let out = '', last = 0; const done = [], ask = [];
  for (const h of scan(t)) {
    out += t.slice(last, h.i);
    if (h.to && h.to !== h.w && (auto || h.mine)) { done.push({ ...h, i: out.length }); out += h.to; }
    else if (h.to !== h.w) { ask.push({ ...h, opt: h.opt.length ? h.opt : [h.to], i: out.length }); out += h.w; }
    else out += h.w;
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
  if (!hand && st && st.id === id && st.text === m.mes) return draw();
  const r = fix(m.mes);
  st = { id, text: r.text, done: r.done, ask: r.ask, open: hand || false };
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
.o button,.f button{min-height:34px;padding:3px 12px;border:1px solid #b99f6b;border-radius:3px;background:#fffaf0}.o button.p{background:#8b2f20;border-color:#8b2f20;color:#fff8ea}
.o input[type=text]{width:7.5em;min-height:34px;padding:3px 8px;border:1px solid #b99f6b;border-radius:3px;background:#fffdf7}.o label{display:flex;gap:5px;align-items:center;min-height:34px;color:#665540;font-size:13px}
.f{display:flex;flex-wrap:wrap;gap:8px;padding-top:9px;border-top:1px solid #dccba3;color:#665540;font-size:13px}`;
const host = el('div'); host.id = ID; const root = host.attachShadow({ mode: 'open' });
['touchstart', 'touchmove', 'touchend', 'pointerdown', 'mousedown', 'click', 'keydown', 'keyup', 'keypress'].forEach(k => host.addEventListener(k, e => e.stopPropagation(), { passive: true }));
const clear = () => host.remove();
function snip(h, now) {
  const t = st.text, a = Math.max(0, h.i - 14), p = el('div', 's');
  p.append((a ? '…' : '') + t.slice(a, h.i).replace(/\s+/g, ' ')); if (now !== h.w) p.append(el('s', '', h.w)); p.append(el('mark', '', now));
  p.append(t.slice(h.i + now.length, h.i + now.length + 14).replace(/\s+/g, ' ') + '…'); return p;
}
function draw() {
  if (!st) return clear();
  const all = st.done.length + st.ask.length, mes = D.querySelector('#chat .mes[mesid="' + st.id + '"]'), at = mes && mes.querySelector('.mes_text');
  if (!all || !at) return clear();
  const top = (root.querySelector('.l') || {}).scrollTop || 0;
  root.replaceChildren(el('style', '', CSS)); const b = el('div', 'b'), h = el('button', 'h'); root.append(b); b.append(h);
  const s = el('span'); s.append(el('b', '', '校词'), '　' + [st.done.length && '已改 ' + st.done.length + ' 处', st.ask.length && st.ask.length + ' 处等你定'].filter(Boolean).join('，'));
  h.append(s, el('em', '', st.open ? '收起' : '点开看')); h.setAttribute('aria-expanded', String(!!st.open)); h.onclick = () => { st.open = !st.open; draw(); };
  if (st.open) {
    const l = el('div', 'l'); b.append(l);
    for (const x of st.ask) {
      const r = el('div', 'r'), o = el('div', 'o'), box = el('input'), lab = el('label'), inp = el('input'), ok = el('button', '', '改');
      r.append(snip(x, x.w)); if (x.why) r.append(el('div', 'y', x.why));
      box.type = 'checkbox'; lab.append(box, '以后都这样改');
      const go = to => { st.ask = st.ask.filter(y => y !== x); st.done.push({ ...x, to }); const n = st.done[st.done.length - 1]; swap(n, x.w, to, box.checked); };
      for (const w of x.opt) { const k = el('button', 'p', w); k.onclick = () => go(w); o.append(k); }
      inp.type = 'text'; inp.placeholder = '自己填'; inp.setAttribute('aria-label', '把' + x.w + '改成'); inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim()) go(inp.value.trim()); };
      ok.onclick = () => inp.value.trim() && go(inp.value.trim());
      const no = el('button', '', '不改'); no.onclick = () => { st.ask = st.ask.filter(y => y !== x); draw(); };
      o.append(inp, ok, no, lab); r.append(o); l.append(r);
    }
    for (const x of st.done) { const r = el('div', 'r'), o = el('div', 'o'), k = el('button', '', '改回去'); k.onclick = () => { st.done = st.done.filter(y => y !== x); swap(x, x.to, x.w); }; r.append(snip(x, x.to)); o.append(k); r.append(o); l.append(r); }
    const f = el('div', 'f'), a = el('button', '', S.auto ? '自动改：开' : '自动改：关'); a.onclick = () => { S.auto = !S.auto; save(); draw(); }; f.append(a);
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
W.__dzjc = { fix, scan, run };
