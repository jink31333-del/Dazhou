// 周室承平卷轴：把消息里的 <chengping>…</chengping>（及紧随其后的 <yutu>…</yutu>）画成可展开的卷轴：一段小序，加“我的身份”表
const W = window.parent, D = W.document;
const RE = /<chengping>([\s\S]*?)<\/chengping>/i, RY = /<yutu>[\s\S]*?<\/yutu>/gi;
const CSS = ".jz0{max-width:660px;margin:8px auto;padding:0 12px;box-sizing:border-box;font-family:'Songti SC','STSong','Noto Serif SC','Source Han Serif SC','SimSun',serif;color:#3b2c1a;line-height:1.7;text-shadow:none;}\n.jz0 *{box-sizing:border-box;}\n.jz0 summary{list-style:none;cursor:default;}.jz0 summary::-webkit-details-marker{display:none;}\n.jz0 b,.jz0 i,.jz0 span,.jz0 p,.jz0 label{font-family:inherit;text-shadow:none;}\n.jz0 i{font-style:normal;}\n.jz0 p{margin:0;color:inherit;}\n.jrod{display:block;position:relative;margin:0 -10px;padding:0 13px;}\n.jrod::before,.jrod::after{content:\"\";position:absolute;top:50%;width:15px;height:26px;margin-top:-13px;border-radius:3px;background:linear-gradient(180deg,#8a6a45,#d9bd8c 32%,#7b5733 70%,#4a3019);}\n.jrod::before{left:0;}.jrod::after{right:0;}\n.jcy{display:flex;align-items:center;justify-content:center;position:relative;height:58px;border-radius:4px;background:linear-gradient(180deg,#1f2d3a,#465d72 28%,#34475a 55%,#1b2733);box-shadow:0 4px 12px rgba(0,0,0,.4);}\n.jcy b{padding:5px 12px 5px 18px;background:#f4ead4;border:1px solid #8b3a2b;color:#2d2418;font-size:19px;font-weight:700;letter-spacing:6px;white-space:nowrap;}\n.jcy i{position:absolute;right:16px;color:#e2d4b4;font-size:13px;letter-spacing:2px;}\n.jcl{display:none;}.js[open] .jcl{display:none;}.js[open] .jop{display:none;}\n.jbot .jcy{height:26px;}\n.jpaper{margin:0 8px;max-height:690px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#b39a6c #e6d6b2;background:linear-gradient(90deg,#d6c296,#f2e7cf 5%,#f4ead3 50%,#f2e7cf 95%,#d6c296);border-left:9px solid #3d5266;border-right:9px solid #3d5266;}\n.jclip{overflow:hidden;position:relative;}.jrod{z-index:1;}\n.jz0 .jh{margin:24px 0 4px;padding-left:9px;border-left:3px solid #8b3a2b;color:#2d2418;font-weight:700;font-size:15px;line-height:1.5;letter-spacing:1px;}.jz0 .jh:first-child{margin-top:6px;}\n.jin{padding:20px 18px 14px;}\n.jhd{text-align:center;font-size:13px;color:#6b5a40;letter-spacing:2px;}\n.jz0 .jint{margin:10px 0 4px;font-size:14px;text-align:justify;}\n.jg{margin:28px 0 6px;color:#8b3a2b;font-size:13px;font-weight:700;letter-spacing:4px;}\n.je{border-top:1px solid rgba(110,70,40,.32);}\n.je summary{display:flex;align-items:baseline;gap:10px;padding:14px 2px;}\n.je summary:hover b{color:#8b3a2b;}\n.je summary b{font-size:17px;font-weight:700;letter-spacing:2px;color:#2d2418;}\n.je summary i{font-size:12.5px;color:#6b5a40;}\n.je summary::after{content:\"＋\";margin-left:auto;color:#8b3a2b;font-size:14px;font-weight:700;}\n.je[open] summary::after{content:\"－\";}\n.jc{padding:4px 4px 26px;font-size:14.5px;line-height:1.8;}\n.jz0 .jl{position:relative;margin:8px 0;padding-left:15px;}\n.jl::before{content:\"\";position:absolute;left:2px;top:.72em;width:5px;height:5px;background:#8b3a2b;transform:rotate(45deg);}\n.jz0 .jn{margin:9px 0;font-size:13.5px;color:#5d4c34;}\n.jk{display:flex;gap:16px;padding:8px 0;border-bottom:1px dotted rgba(110,70,40,.35);}\n.jk b{flex:0 0 100px;color:#8b3a2b;font-weight:700;}.jk span{flex:1;}\n.jw{display:flex;justify-content:space-between;gap:12px;padding:4px 0;border-bottom:1px dotted rgba(110,70,40,.35);}.jw b{font-weight:600;text-align:right;color:#8b3a2b;}\n.jfs{display:flex;flex-direction:column;}\n.jf{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;padding:7px 0;border-bottom:1px dotted rgba(110,70,40,.35);}.jf b{color:#8b3a2b;font-size:16px;letter-spacing:1px;}.jf i{font-size:12.5px;color:#6b5a40;}.jf span{flex:0 0 100%;}\n.jend{margin:16px 0 0;border-top:1px solid rgba(110,70,40,.32);padding-top:10px;text-align:center;color:#6b5a40;font-size:12.5px;letter-spacing:3px;}\n@media (max-width:480px){.jz0{padding:0 8px;}.jin{padding:16px 10px 12px;}.jpaper{border-left-width:5px;border-right-width:5px;}.jcy b{font-size:16px;letter-spacing:3px;padding:4px 8px 4px 11px;}.jcy i{right:8px;font-size:12px;letter-spacing:0;}.jv{padding:7px 8px;font-size:12.5px;}.jt{font-size:12.5px;}.jk b{flex-basis:78px;}.jk{gap:12px;}}html,body{margin:0;padding:0;background:transparent;}\n[hidden]{display:none !important;}\n.jpaper{max-height:min(1000px,calc(100vh - 170px));min-height:420px;}\n.jz0 .fin{margin:0 0 6px;font-size:13.5px;color:#5d4c34;}\n.fr{padding:15px 0;}.fr+.fr{border-top:1px dotted rgba(110,70,40,.38);}.sec{margin:26px 0 4px;padding:7px 12px;background:rgba(139,58,43,.1);border-left:4px solid #8b3a2b;color:#8b3a2b;font-size:17px;font-weight:700;letter-spacing:2px;}\n.fx{align-self:center;font-size:15px;color:#3b2c1a;white-space:nowrap;}.f2+.fi{margin-top:10px;}\n.fl{margin-bottom:7px;font-size:16px;font-weight:700;color:#2d2418;letter-spacing:1px;}\n.fl i{margin-left:10px;font-size:12.5px;font-weight:400;color:#6b5a40;letter-spacing:0;}\n.fi{display:block;width:100%;padding:9px 11px;border:1px solid rgba(90,70,48,.55);border-radius:2px;background:#fbf5e6;color:#2d2418;font:inherit;font-size:16px;line-height:1.6;}\ntextarea.fi{resize:vertical;}.fi::placeholder{color:#8c7a5c;opacity:1;}\n.fi:focus,.ch:focus-visible,.go:focus-visible,.db:focus-visible,.lk:focus-visible,.dl:focus-visible,.cl:focus-visible{outline:2px solid #34475a;outline-offset:1px;}\n.fn{width:120px;}.fs{width:auto;min-width:118px;}.f2{display:flex;gap:10px;}\n.fc{display:flex;flex-wrap:wrap;gap:9px;}div+.fi,.sub{margin-top:11px;}.fi+.fi{margin-top:9px;}.jk0{padding:5px 0;}\n.ch{padding:6px 12px;border:1px solid rgba(90,70,48,.5);border-radius:2px;background:#f9f1de;color:#3b2c1a;font:inherit;font-size:14.5px;cursor:pointer;transition:background .15s;}\n.ch:hover{background:#eddfba;}.ch[aria-pressed=true]{background:#8b3a2b;border-color:#8b3a2b;color:#fbf3e0;}\n.fg{display:block;margin:17px 0 8px;font-size:13.5px;font-weight:700;color:#8b3a2b;}.fg:first-child{margin-top:0;}.fg i{margin-left:8px;font-weight:400;font-size:12.5px;color:#6b5a40;}\n.ck{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:15px;}.ck input{width:17px;height:17px;accent-color:#8b3a2b;}.ck+.fi{margin-top:9px;}\n.jz0 .fe{font-size:14px;color:#6b5a40;}.jz0 .er{margin-top:7px;color:#b3261e;font-size:13.5px;}.bad .fi{border-color:#b3261e;}\n.ft p{margin:0 0 8px !important;padding:8px 11px;background:#f9f1de;border:1px solid rgba(139,58,43,.4);font-size:13.5px;}\n.gd{margin:14px 0 4px;padding:9px 13px;border-left:3px solid #2c4a68;background:#f8efd9;color:#43352a;font-size:15px;line-height:1.8;text-align:left;}.gd b{color:#8b3a2b;}\n.go{display:block;width:100%;margin:10px 0 0;padding:14px 8px;border:0;border-radius:3px;background:#8b3a2b;color:#fbf3e0;font:inherit;font-size:18px;font-weight:700;letter-spacing:2px;cursor:pointer;}.go:hover{background:#a24534;}\n.cl{display:block;margin:12px auto 4px;padding:4px 10px;border:0;background:none;color:#6b5a40;font:inherit;font-size:13.5px;text-decoration:underline;cursor:pointer;}\n.f2>.fi{margin-top:0;}.fb>div>.fg:first-child{margin-top:0;}.fb>div~div>.fg:first-child{margin-top:17px;}\n.fb>div[hidden]+.f2{margin-top:0;}.fb>div+.f2{margin-top:11px;}\n.xu{padding:20px 18px 2px;}.jp-id{padding-top:8px;}.jz0 .xu p{margin:10px 0 0;font-size:15px;line-height:1.95;text-align:justify;text-indent:2em;}.jz0 .xu .jhd{text-indent:0;}\n.dr{margin:14px 0 6px;padding:14px 15px 12px;background:#fbf5e6;border:1px solid rgba(139,58,43,.45);}\n.dh{margin-bottom:10px;font-size:17px;font-weight:700;color:#8b3a2b;letter-spacing:2px;}.dh i{margin-left:10px;font-size:12.5px;font-weight:400;color:#6b5a40;letter-spacing:0;}\n.db{display:block;width:100%;margin:12px 0 0;padding:11px 8px;border:0;border-radius:3px;background:#34475a;color:#f7efdc;font:inherit;font-size:16.5px;font-weight:700;letter-spacing:3px;cursor:pointer;}.db:hover{background:#465d72;}\n.dc{margin:14px 0 0;padding:12px 0 2px;border-top:1px dotted rgba(110,70,40,.5);}.dc b{font-size:20px;color:#2d2418;letter-spacing:2px;}.dk{margin-left:12px;font-size:14.5px;color:#5d4c34;}\n.jz0 .dc p{margin:4px 0 0;font-size:15px;line-height:1.75;}.jz0 .dc .do{margin-top:9px;padding-left:11px;border-left:3px solid #8b3a2b;color:#43352a;}.jz0 .dc .dw{color:#b3261e;font-size:13.5px;}\n.jz0 .dn{margin:11px 0 0;font-size:13px;line-height:1.7;color:#6b5a40;}.jz0 .dm{margin:9px 0 0;font-size:13.5px;color:#b3261e;}\n.dl{display:block;margin:6px auto 0;padding:4px 10px;border:0;background:none;color:#6b5a40;font:inherit;font-size:13.5px;text-decoration:underline;cursor:pointer;}\n.lk{float:right;margin:0 0 0 8px;padding:2px 10px;border:1px solid rgba(90,70,48,.5);border-radius:2px;background:#f9f1de;color:#5a4630;font:inherit;font-size:12.5px;font-weight:400;letter-spacing:0;cursor:pointer;}.lk[aria-pressed=true]{background:#34475a;border-color:#34475a;color:#f7efdc;}\n@media (max-width:480px){.xu{padding:16px 10px 0;}.dr{padding:12px 11px 10px;}.dr .fc{gap:6px;}.dr .ch{padding:6px 7px;font-size:14px;}}\n";
const HTML = "<div class=\"jz0\"><details class=\"js\"><summary class=\"jrod\"><span class=\"jcy\"><b>周室承平录<\/b><i class=\"jop\">展卷<\/i><i class=\"jcl\">收卷<\/i><\/span><\/summary><div class=\"jclip\"><div class=\"jpaper\"><div class=\"xu\"><div class=\"jhd\">$1<\/div><p>国号周，国姓赵，定都宣京。太祖马上得天下，传到如今，四境臣服，正是太平年月。天子与士大夫共治，武臣的分量也不轻；清河崔、陇西李、太原王、会稽虞、汝南袁五姓，仍是人人高看一眼的门第。<\/p><p>京城里，运河上的粮船一早就挤在水门外，州桥夜市的灯火要到四更才歇。天下千万户人家，各过各的日子，您是其中哪一个？<\/p><\/div><div class=\"jin jp-id\"><\/div><\/div><\/div><div class=\"jrod jbot\"><span class=\"jcy\"><\/span><\/div><\/details><\/div>";
function wire(R,host){
var root=R.querySelector(".js"),paper=R.querySelector(".jpaper"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var head=R.querySelector(".jrod"),foot=R.querySelector(".jbot"),clip=R.querySelector(".jclip"),run=null;
function flip(){if(run){run.want=!run.want;run.a.forEach(function(x){x.reverse();});return;}
var opening=!root.open;if(opening)root.open=true;if(calm||!clip.animate){if(!opening)root.open=false;return;}
var h=clip.offsetHeight,o={duration:opening?460:300,easing:opening?"cubic-bezier(.2,.75,.25,1)":"cubic-bezier(.5,0,.7,.4)",fill:"both",direction:opening?"normal":"reverse"};
if(!opening)o.easing="cubic-bezier(.3,.6,.5,1)";
function mv(el,from){el.style.willChange="transform";return el.animate([{transform:"translate3d(0,"+from+"px,0)"},{transform:"translate3d(0,0,0)"}],o);}
var me=run={want:opening,a:[mv(clip,-h),mv(paper,h),mv(foot,-h)]};
me.a[0].onfinish=function(){if(!me.want){root.open=false;root.scrollIntoView({block:"nearest"});}me.a.forEach(function(x){x.cancel();});[clip,paper,foot].forEach(function(e){e.style.willChange="";});run=null;};}
root.open=true;head.tabIndex=-1;head.addEventListener("click",function(e){e.preventDefault();});
host.tabIndex=-1;var fld=function(e){var t=e.composedPath()[0];return !!(t&&t.matches&&t.matches("input,textarea,select,option,button,label,label *"));};host.addEventListener("click",function(e){if(!fld(e))host.focus({preventScroll:true});});["keydown","keyup","keypress"].forEach(function(n){host.addEventListener(n,function(e){if(fld(e))e.stopPropagation();});});["touchstart","touchmove","touchend"].forEach(function(n){host.addEventListener(n,function(e){e.stopPropagation();},{passive:true});});
}
// 门第：[名目, 类型, 本人性别, 常见年纪, 备注提示]。R=可有妾室 P=寻常人家 M=宗女 S=只能是本人 T=天子 H=太子
const ROLES = {
  '宗室': [
    ['天家', [['天子','T','m',0,'如：在位几年、年号'],['太上皇','R','m',40],['皇太子','H','m']]],
    ['有爵的宗亲', [['亲王','R','m',0,'封号，如：雍王'],['嗣王','R','m',0,'封号，如：嗣濮王'],['郡王','R','m',0,'封号，如：安定郡王'],['国公','R','m',0,'封号，如：许国公'],['郡公','R','m'],['县公','R','m'],['侯','R','m'],['伯','R','m'],['子','R','m'],['男','R','m']], '不论男女，先选家里是哪一等'],
    ['无爵的远宗', [['袒免亲（出了五服）','P','m']]],
    ['宗女', [['公主（未嫁）','S','f',0,'封号两字，如：昭淑公主'],['公主（已出降）','M','f',0,'国号，如：鲁国公主'],['长公主','M','f',0,'国号；并写明未嫁或已出降'],['大长公主','M','f',30,'国号'],['郡主','M','f',0,'封号'],['县主','M','f',0,'封号'],['疏属宗女','M','f']]]],
  '勋爵': [['家里是哪一等爵', [['郡王（异姓，极罕见）','R','m',45,'封号'],['国公','R','m',45,'封号，如：魏国公'],['郡公','R','m',42,'封号'],['开国公','R','m',42,'封号'],['开国郡公','R','m',40,'封号'],['开国县公','R','m',38,'封号'],['开国侯','R','m',35,'封号'],['开国伯','R','m',32,'封号'],['开国子','R','m',30,'封号'],['开国男','R','m',28,'封号']], '爵位只及本人，子孙不袭']],
  '世家': [['在族中是哪一支', [['家主一支','R','m',45,'当家人的名字、官职'],['长房','R','m',35,'当家人的名字、官职'],['其他房头','R','m',35,'第几房，当家人任什么官'],['旁支','P','m',0,'离本家多远']]]],
  '文官之家': [
    ['中枢', [['首相','R','m',48],['次相','R','m',46],['执政','R','m',43,'如：中书侍郎、尚书左丞'],['枢密院长官','R','m',43,'如：同知枢密院事']]],
    ['侍从', [['六部尚书','R','m',42,'哪一部'],['六部侍郎','R','m',38,'哪一部'],['翰林学士','R','m',36],['给事中','R','m',36],['中书舍人','R','m',35],['御史中丞','R','m',38]]],
    ['台谏', [['御史','R','m',30,'如：监察御史'],['谏官','R','m',30,'如：右司谏']]],
    ['朝官', [['寺监长官','R','m',36,'如：太常少卿'],['六部郎中','R','m',33,'哪一司'],['六部员外郎','R','m',30,'哪一司'],['馆职','P','m',24,'如：校书郎、著作佐郎']]],
    ['地方', [['转运使','R','m',38,'哪一路'],['提点刑狱','R','m',38,'哪一路'],['知州','R','m',34,'哪一州'],['通判','R','m',31,'哪一州'],['知县','P','m',27,'哪一县'],['县丞、主簿、县尉','P','m',21,'哪一县、哪一职']]],
    ['退居', [['致仕老臣','R','m',65,'原任什么官']]]],
  '将门之后': [
    ['高位', [['枢密院武臣','R','m',46],['三衙管军','R','m',43,'如：殿前都指挥使'],['镇抚使','R','m',41,'北庭、河西、辽东、西南'],['节度使（荣衔）','R','m',45,'哪一军']]],
    ['中下层', [['禁军将官','R','m',28,'如：某将副将'],['边军将官','R','m',26,'在哪一镇'],['班直军官','P','m',20],['走马承受','P','m',26,'派在哪里'],['都头、十将','P','m',22]]]],
  '商户': [
    ['大买卖', [['大商号东家','R','a',28,'做什么买卖'],['海商','R','m',25,'跑哪条海路'],['盐商','R','m',30],['茶商','R','m',28],['正店酒楼东家','R','a',28,'店名']]],
    ['寻常铺面', [['质库东家','R','m',28],['金银铺主','R','m',26],['香药铺主','P','a',25],['书坊主','P','a',25],['小铺主','P','a',22,'卖什么'],['行商','P','m',18,'贩什么、走哪里'],['牙人','P','a',22]]]],
  '平民': [
    ['读书', [['寒门读书人','P','m',17],['塾师','P','m',22],['代写书状的','P','m',20]]],
    ['乡间', [['自耕农','P','a'],['佃户','P','a'],['渔户','P','a'],['樵夫','P','m']]],
    ['手艺与小买卖', [['匠人','P','a',18,'哪一行'],['摊贩','P','a',0,'卖什么'],['茶坊酒楼伙计','P','a'],['医人','P','a',22],['厨娘','P','f',18],['绣娘','P','f'],['稳婆','P','f',35],['媒婆','P','f',35],['卖花的','P','f'],['说话人','P','a'],['杂剧、百戏艺人','P','a']]],
    ['衙门与军中', [['押司、书吏','P','m',22],['衙役','P','m',18],['禁军士兵','P','m',17],['边军士兵','P','m',17]]],
    ['在人家里', [['女使','P','f',0,'在哪家当差'],['乳母','P','f',20,'在哪家当差'],['人力、小厮','P','m',0,'在哪家当差'],['学徒','S','a',0,'学什么手艺']]],
    ['宫里', [['寻常宫女','S','f',0,'在哪一殿'],['小殿直','S','f'],['女官','S','f',22,'哪一局、什么职'],['内侍','S','m',18,'什么职名、在哪里当差'],['小黄门','S','m']]],
    ['方外', [['僧人','S','m'],['尼姑','S','f'],['道士','S','m'],['女冠','S','f']]],
    ['无家', [['孤儿','S','a',0,'流落在哪里、靠什么过活']]]],
  '自定': []
};
const BO = ['汝南伯', 'R', 'm', 25, '特旨世袭，别家没有'];
const CLANS = ['清河崔氏','陇西李氏','太原王氏','会稽虞氏','汝南袁氏'];
const PIN = ['太仪','贵仪','淑仪','淑容','顺仪','顺容','婉仪','婉容','昭仪','昭容','昭媛','修仪','修容','修媛','充仪','充容','充媛'];
const CONS = ['皇后', '贵妃','淑妃','德妃','贤妃','嫔','婕妤','美人','才人','贵人','御侍'];
const EAST = ['良娣','良媛','承徽','昭训','奉仪'];
const NTH = ['第二','第三','第四','第五','第六','第七','第八','第九','第十'];
const MON = ['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','腊月'];
const DAY = (() => { const n = '一二三四五六七八九十'.split(''), o = []; for (let i = 1; i <= 30; i++) o.push(i <= 10 ? '初' + n[i-1] : i < 20 ? '十' + n[i-11] : i === 20 ? '二十' : i < 30 ? '廿' + n[i-21] : '三十'); return o; })();
const KEY = 'zsjz-identity2', OLD = 'zsjz-identity';
const NEEDS = ['name', 'sex', 'age', 'fam', 'role', 'rel', 'det', 'open'];
let HOLD = null;
function load() {
  if (HOLD) { const h = HOLD; HOLD = null; return h; }
  try { const n = JSON.parse(W.localStorage.getItem(KEY)); if (n) return n; const o = JSON.parse(W.localStorage.getItem(OLD)); if (o) { delete o.role; delete o.rolex; return o; } } catch (e) {}
  return {};
}
const groupsOf = s => { const g = (ROLES[s.fam] || []).slice(); if (s.fam === '世家' && s.clan === '汝南袁氏') g.unshift(['袁氏独有', [BO]]); return g; };
function spec(s) {
  if (s.fam === '自定' || s.role === '自定') return ['自定', 'R', 'a', 0, ''];
  for (const g of groupsOf(s)) for (const x of g[1]) if (x[0] === s.role) return x;
  return null;
}
// 与门第的关系
function relsOf(s) {
  const x = spec(s); if (!x) return [];
  const t = x[1], m = s.sex !== '女', f = s.sex !== '男', g = [['', ['本人']]];
  if (t === 'S') {
    const q = /^公主/.test(s.role) ? [['身边的人', [].concat(m ? ['近身内侍'] : [], f ? ['近身宫人', '乳母', '伴读的小娘子'] : [])]]
      : /宫女|小殿直|女官/.test(s.role) ? [['宫里的人', f ? [s.role === '女官' ? '手下的宫人' : '同屋的宫人', '跟着她学差事的人'] : []], ['宫外的家人', [].concat(m ? ['兄弟', '父亲'] : [], f ? ['姐妹', '母亲'] : [])]]
      : /内侍|小黄门/.test(s.role) ? [['宫里的人', m ? (s.role === '内侍' ? ['养子', '手下的小黄门'] : ['同屋的小黄门', '带他的内侍']) : []], ['宫外的家人', [].concat(m ? ['兄弟', '父亲'] : [], f ? ['姐妹', '母亲'] : [])]]
      : /僧人|尼姑|道士|女冠/.test(s.role) ? [['寺观里的人', ['徒弟', '师父', '寺观收养的孩子', '寄住的香客']], ['俗家的人', [].concat(m ? ['兄弟', '父亲'] : [], f ? ['姐妹', '母亲'] : [])]]
      : s.role === '学徒' ? [['铺子里的人', ['师父', '一同学艺的']], ['家人', [].concat(m ? ['兄弟', '父亲'] : [], f ? ['姐妹', '母亲'] : [])]]
      : [['相依的人', [].concat(m ? ['兄弟'] : [], f ? ['姐妹'] : [], ['结伴流落的人', '收留他的人'])]];
    q.forEach(y => y[1].length && g.push(y)); g.push(['都不是', ['其他']]); return g;
  }
  g.push(['孩子', [].concat(m ? ['长男'] : [], f ? ['长女'] : [], m && f ? ['独生子', '独生女', '孩子'] : m ? ['独生子', '孩子'] : ['独生女', '孩子']), '“长”就是同性别里第一个出生的']);
  if (t !== 'P' && t !== 'M') g.push(['分嫡庶的孩子', [].concat(m ? ['嫡长子', '嫡子', '庶长子', '庶子'] : [], f ? ['嫡长女', '嫡女', '庶长女', '庶女'] : []), '家里有妾室才有嫡庶之分']);
  let o;
  if (t === 'T') o = [].concat(m ? ['皇孙', '兄弟', '叔伯'] : [], f ? ['皇后', '妃嫔', '皇太后', '太妃', '皇孙女', '姐妹', '姑母'] : []);
  else if (t === 'H') o = [].concat(m ? ['兄弟'] : [], f ? ['太子妃', '东宫内职', '姐妹'] : []);
  else if (t === 'M') o = [].concat(m ? [/公主/.test(s.role) ? '驸马都尉' : '夫婿', '夫家兄弟'] : [], f ? ['婆母', '夫家姐妹', '近身女使'] : []);
  else if (x[2] === 'f') o = [].concat(m ? ['丈夫', '兄弟', '父亲', '孙子'] : [], f ? ['姐妹', '母亲', '儿媳', '孙女'] : [], ['寄居的亲戚']);
  else o = [].concat(m ? ['兄弟', '父亲', '孙子', '赘婿'] : [], m && x[2] === 'a' ? ['丈夫'] : [], f ? [t === 'P' ? '妻子' : '正室', t === 'P' ? '寡妇当家' : '寡居主母', '儿媳', '孙女', '姐妹', '母亲'] : [], f && t === 'R' ? ['妾室'] : [], ['寄居的亲戚']);
  if (o.length) g.push(['家里其他人', o]);
  g.push(['都不是', ['其他']]);
  return g;
}
const isKid = r => /^(长男|长女|独生子|独生女|孩子|嫡长子|嫡子|庶长子|庶子|嫡长女|嫡女|庶长女|庶女)$/.test(r || '');
const needNth = r => /^(孩子|嫡子|庶子|嫡女|庶女)$/.test(r || '');
const blood = r => r === '本人' || isKid(r) || /^(孙子|孙女|皇孙|皇孙女|兄弟|姐妹|叔伯|姑母)$/.test(r || '');
// 如今在做什么（可不选）
function nowsOf(s) {
  const x = spec(s); if (!x || !s.rel || s.rel === '本人' || !(isKid(s.rel) || /孙|兄弟|姐妹|寄居|其他/.test(s.rel))) return [];
  const t = x[1], m = s.sex !== '女', f = s.sex !== '男', low = s.fam === '平民' || s.fam === '商户'; let o = [];
  if (s.fam === '宗室' && t !== 'M' && isKid(s.rel)) {
    if (t === 'T') return [].concat(m ? ['皇太子', '已封亲王', '已封郡王', '已封国公', '尚未封爵'] : [], f ? ['未嫁公主', '已出降公主'] : []);
    return [].concat(m ? ['已封爵', '尚未封爵', '在宗学读书', '应举做官'] : [], f ? ['已封郡主', '已封县主', '没有封号', '已出嫁'] : []);
  }
  if (m) o = o.concat(low ? ['在读书', '备考举子', '帮家里干活', '外出学手艺', '从军'] : ['在家读书', '备考举子', '太学生', '新科进士', '恩荫得官', '在朝为官', '外任地方', '军中任职', '打理家业']).concat(['已成亲', '尚公主为驸马']);
  if (f) o = o.concat(['在家未嫁', '已定亲', '已出嫁', '和离归家', '寡居']).concat(low ? ['帮家里干活', '出门做女使', '入宫做宫女'] : ['入宫为妃嫔', '入东宫']).concat(['入宫为女官', '出家修行']);
  return o.filter((v, i) => o.indexOf(v) === i);
}
const wantCons = s => s.rel === '妃嫔' && spec(s) && spec(s)[1] === 'T' || s.now === '入宫为妃嫔';
const wantEast = s => s.rel === '东宫内职' || s.now === '入东宫';
const any = a => a[Math.floor(Math.random() * a.length)];
function consort(s) {
  if (wantCons(s)) { const c = CONS.includes(s.cons) ? s.cons : any(['嫔', '婕妤', '美人', '才人']); if (c === '皇后') return '皇后'; return c === '嫔' ? (s.pin || any(PIN)) + '（嫔位）' : c; }
  if (wantEast(s)) return (EAST.concat('太子妃').includes(s.cons) ? s.cons : any(EAST)) + '（东宫）';
  return '';
}
function female(s) { return s.sex === '女' || /女$/.test(bornAs(s)); }
// 排行：替AI把先后算清
const bornAs = s => isKid(s.rel) ? s.rel : s.brank === '第几个' ? '孩子' : /^(长男|长女|独生子|独生女)$/.test(s.brank || '') ? s.brank : '';
const bornsOf = s => [].concat(s.sex !== '女' ? ['长男', '独生子'] : [], s.sex !== '男' ? ['长女', '独生女'] : [], ['第几个']);
function order(s) {
  const r = bornAs(s), a = +s.age; if (!r) return '';
  const f = female(s), neutral = s.sex === '自定' && r === '孩子';
  if (/^独生/.test(r)) return '独生，没有任何同胞兄弟姊妹，从前没有，如今也没有。不得写出亲兄、亲姐、亲弟、亲妹。';
  const kid = neutral ? '孩子' : f ? '女儿' : '儿子', up = neutral ? '兄姐' : f ? '姐姐' : '兄长', dn = neutral ? '弟妹' : f ? '妹妹' : '弟弟', ot = f ? '兄弟' : '姐妹';
  const less = '现年一律小于' + a + '岁';
  if (/^长/.test(r)) return '全家第一个出生的' + kid + '。出生那天，家里没有' + up + '，也没有' + dn + '；所有' + dn + '都在其后出生，' + less + '。' + ot + '不受此限。';
  if (/^庶长/.test(r)) return '庶出，又是全家第一个出生的' + kid + '。出生那天，家里没有' + up + '，也没有' + dn + '；嫡出庶出的' + dn + '都在其后出生，' + less + '。' + ot + '不受此限。';
  if (/^嫡长/.test(r)) return '正室所生的第一个' + kid + '。出生那天，正室名下没有别的' + kid + '；嫡出的' + dn + '都在其后出生，' + less + '。若没有写明另有庶出的' + up + '，便也是全家第一个' + kid + '。' + ot + '不受此限。';
  const n = NTH.indexOf(s.nth) + 2, ty = /^嫡/.test(r) ? '嫡出，' : /^庶/.test(r) ? '庶出，' : '';
  if (n < 2) return ty + '排行未填，且不是第一个' + kid + '。请先定下是第几个' + kid + '、上面有谁，再落笔，定了不改。';
  return ty + '全家' + s.nth + '个' + kid + '。上面正好有' + (n - 1) + '个' + up + '，都比其早生、年长；' + dn + '都比其晚生，' + less + '。';
}
function styleName(s) {
  const a = +s.age, v = (s.zi || '').trim(); if (v) return v;
  const learned = ['宗室','勋爵','世家','文官之家','将门之后'].includes(s.fam) || /读书|塾师/.test(s.role || '') || /读书|举子|进士/.test(s.now || '');
  if (s.fam === '自定' || s.sex === '自定') return '未填。请依其身份、年纪斟酌：该有字的，依名拟一字，说是长辈所取；不该有的便没有';
  if (!learned) return '无（此等人家多不取字）';
  const need = s.sex === '女' ? 15 : 20, rite = s.sex === '女' ? '及笄' : '加冠';
  return a >= need ? '未填。已过' + rite + '之年，请依名拟一个合宜的字，说是长辈所取' : '尚未取字，待' + rite + '（' + need + '岁）时由长辈取';
}
// 时局：可不填
const TK = ['iuse', 'tuse', 'tst', 'tpw', 'tab', 'tag', 'tera', 'tyr'];
const TST = ['幼帝在位', '帝尚年少', '正值壮年', '步入晚年', '天子抱病'];
const TAGE = { '幼帝在位': [4, 14], '帝尚年少': [15, 22], '正值壮年': [23, 49], '步入晚年': [50, 85], '天子抱病': [1, 90] };
const TPW = { '幼帝在位': ['太后掌权', '宦官掌权', '大臣掌权'], '帝尚年少': ['天子亲政', '太后掌权', '宦官掌权', '大臣掌权'], '正值壮年': ['天子亲政', '宦官掌权', '大臣掌权'], '步入晚年': ['天子亲政', '宦官掌权', '大臣掌权', '太子监国'], '天子抱病': ['天子亲政', '皇后掌权', '太后掌权', '宦官掌权', '大臣掌权', '太子监国'] };
const TAB = p => p === '天子亲政' ? ['明君', '暴君', '昏君', '中庸'] : ['明君', '暴君', '昏君', '中庸', '傀儡'];
const TDESC = { '幼帝在位': '幼帝在位，尚是孩童，还未亲政，也未立后', '帝尚年少': '年少，十五到二十二岁上下，初登大位或刚刚亲政', '正值壮年': '正值壮年', '步入晚年': '已入晚年，储位与身后事渐成朝野心事', '天子抱病': '抱病在身，病势轻重依剧情而定，朝野人心浮动' };
const PDESC = { '天子亲政': '大政由天子亲自裁决，宰执奉行，台谏规谏', '太后掌权': '太后垂帘听政，诏令出于太后，外臣当面称太后为陛下；太后倚重外戚与亲信大臣，台谏屡请还政', '宦官掌权': '宦官专权，把持内批，交结外臣。此事违背太祖“宦官不得干政”的祖训，是非常之局：士大夫与台谏切齿痛恨，屡劾不止，宦官全凭天子或太后的宠信立足', '大臣掌权': '权臣当国，宰执大权独揽，天子多听其决；台谏或为其爪牙，或与之死争', '太子监国': '皇太子奉诏监国，日常政务由东宫处置，大事仍须奏禀天子', '皇后掌权': '天子病中，皇后代为裁决内外之事，外朝对此多有疑忌' };
const ADESC = { '明君': '勤政明察，知人善任；但也有脾气与私心，不是完人', '暴君': '刚愎多疑，喜怒无常，动辄贬逐大臣；但祖宗家法与台谏仍在，杀士大夫依旧是震动天下的大事', '昏君': '耽于享乐或偏听近幸，怠于政事，朝政多被身边人把持', '中庸': '守成之主，不功不过，遇事多听宰执，偶有糊涂', '傀儡': '大权旁落，诏令出自他人之手，天子本人说话不算' };
const meEmp = s => !s.iuse && s.fam === '宗室' && s.role === '天子' && s.rel === '本人';
const tAge = s => { const n = Number(String(s.tag || '').trim()); return Number.isInteger(n) && n > 0 && n < 120 ? n : 0; };
function clashT(s) {
  if (s.tuse || !s.tst || !TAGE[s.tst]) return '';
  const a = +s.age, r = TAGE[s.tst], sick = s.tst === '天子抱病';
  if (meEmp(s)) return a && !sick && (a < r[0] || a > r[1]) ? '您是天子，今年' + a + '岁，和时局里的“' + s.tst + '”对不上（通常' + r[0] + '到' + r[1] + '岁）。' : '';
  const g = tAge(s); if (g && !sick && (g < r[0] || g > r[1])) return '天子' + g + '岁，和“' + s.tst + '”对不上（通常' + r[0] + '到' + r[1] + '岁）。';
  if (s.iuse) return '';
  const hi = g || r[1], who = g ? '天子才' + g + '岁' : '天子还年轻';
  if (s.fam !== '宗室') return '';
  if (s.role === '天子') {
    if (isKid(s.rel) && a && a + 15 > hi) return who + '，不会有' + a + '岁的儿女。可以改时局，或改年龄。';
    if (/皇孙/.test(s.rel) && hi < 34) return who + '，还不会有孙辈。';
    if ((wantCons(s) || s.rel === '皇后') && hi < 14) return '天子尚是孩童，还没有后妃。';
  }
  if (s.role === '皇太子') {
    if (hi < 14) return '天子尚是孩童，没有皇太子。';
    if (s.rel === '本人' && a && a + 15 > hi) return who + '，太子不会有' + a + '岁。';
    if (s.rel !== '本人' && hi < 31) return who + '，太子尚幼，东宫还没有内眷。';
  }
  return '';
}
function compT(s) {
  const v = k => (s[k] || '').trim(), era = v('tera'), y = Number(v('tyr')), yr = Number.isInteger(y) && y > 0 ? (y === 1 ? '元' : cn(y)) + '年' : '';
  if (s.tuse) return ['', '【时局】', '照已有设定：当今天子是谁、多大年纪、谁在掌权、年号与纪年，一律以世界书与角色设定里已写明的为准，不另行改换；没写到的，顺着已有设定合理推演，定下后沿用。'];
  if (!s.tst && !era && !yr) return [];
  const L = ['', '【时局】'], me = meEmp(s), young = s.tst === '幼帝在位';
  if (s.tst) {
    L.push('天子：' + (me ? '即本人，' : '') + TDESC[s.tst]);
    const g = me ? +s.age : tAge(s);
    if (g) L.push('天子年纪：' + g + '岁'); else if (s.tst === '天子抱病') L.push('天子年纪：未定，请依剧情合理拟定');
    L.push('谁在掌权：' + (s.tpw ? s.tpw + '。' + (young && s.tpw === '大臣掌权' ? '顾命大臣辅政，以天子名义行事，大权在宰执' : PDESC[s.tpw]) : '未定，请依时局自拟'));
  }
  if (s.tab && !me) L.push((young ? '天子资质（尚年幼，这是其性情苗头）：' : '天子为人：') + s.tab + '。' + ADESC[s.tab]);
  if (era && yr) L.push('纪年：今为' + era + yr + '。时间栏的年号照此书写');
  else if (era) L.push('年号：' + era + '。今为第几年请自拟，定下后沿用');
  else if (yr) L.push('纪年：今为某年号' + yr + '，年号请自拟两字，定下后沿用');
  L.push('以上时局是本局的底色：朝中人物、政令、风气与人心都照此写，不得自行改换；除非剧情里天子驾崩、还政、改元，方可随之而变。');
  return L;
}
const kinM = s => s.fam === '宗室' && (spec(s) || [])[1] === 'M' && isKid(s.rel);
function compose(s) {
  if (s.iuse) return composeOwn(s);
  const v = k => (s[k] || '').trim(), x = spec(s);
  const role = x[0] === '自定' ? v('rolex') : s.role, me = s.rel === '本人';
  const L = ['【开局设定】', '姓名：' + v('name'), '字：' + styleName(s), '性别：' + (s.sex === '自定' ? v('sexx') : s.sex), '年龄：' + s.age + '岁（虚岁）'];
  L.push('生日：' + (s.mon ? '农历' + s.mon + (s.day || '') : '未定，可择日自拟'));
  L.push('家世：' + (s.fam === '自定' ? v('famx') : s.fam === '世家' ? '世家·' + s.clan : s.fam));
  const of = me || s.fam === '世家' && role !== '汝南伯' ? '' : kinM(s) ? '（这是母亲的身份）' : /S/.test(x[1]) || x[2] === 'f' ? '（这是对方的身份，不是本人的）' : '（这是当家人的身份，不是本人的）';
  L.push((me ? '身份：' : '门第：') + role + (v('note') ? '，' + v('note') : '') + of);
  if (!me) L.push('与此门第的关系：' + (s.rel === '其他' ? v('relx') : s.rel === '孩子' ? (s.sex === '男' ? '儿子' : s.sex === '女' ? '女儿' : '孩子') : s.rel));
  const o = order(s); if (o) L.push((isKid(s.rel) ? '排行：' : '在自己本家的排行：') + o);
  if (v('sib') && !/^独生/.test(bornAs(s))) L.push('兄弟姊妹：' + v('sib') + '（以此为准）');
  const c = consort(s), now = nowsOf(s).includes(s.now) ? (s.now === '入宫为妃嫔' && c === '皇后' ? '' : s.now) : '';
  if (now || c || v('nown') && nowsOf(s).length) L.push('如今：' + [now, c, nowsOf(s).length ? v('nown') : ''].filter(Boolean).join('，'));
  if (kinM(s)) L.push('名分：皇亲，随父姓，不是宗室，不称殿下');
  if (s.fam === '勋爵' && isKid(s.rel)) L.push('名分：爵位只及当家人本人，子女不袭爵，不称世子');
  if (s.more && v('det')) L.push('补充：' + v('det'));
  L.push(...compT(s));
  L.push('', '【开场】', v('open') || '未写。请择此人寻常日子里的一刻开场，不起大事。', '', '【写法】');
  L.push('请据以上设定写本局开场：先按格式出时间栏，再写正文，末尾出状态栏。');
  L.push('开场所写的时、地、人、事照用，可补环境与旁人；设定未写明的家人、官职、称谓，依世界观补全，并自此沿用。');
  if (o) L.push('凡写到出生、满月、幼年，先算清那一年家里谁已出生、各几岁，再落笔；那时还没出生的人不得在场。');
  L.push('不替' + v('name') + '说话、行动、做决定，也不写其内心；停在可以接话的地方。');
  if (+s.age < 18) L.push('此人未满十八，情节不涉男女情爱，按其年纪写。');
  return L.join('\n');
}
function composeOwn(s) {
  const v = k => (s[k] || '').trim();
  const L = ['【开局设定】', '本人身份：照已有设定。姓名、年纪、家世、处境、家人与称谓，一律以角色卡与世界书中为本人写明的为准，不另行改换；没写到的，顺着已有设定合理补全，定下后沿用。'];
  L.push(...compT(s));
  L.push('', '【开场】', v('open') || '未写。请择此人寻常日子里的一刻开场，不起大事。', '', '【写法】');
  L.push('请据以上设定写本局开场：先按格式出时间栏，再写正文，末尾出状态栏。');
  L.push('开场所写的时、地、人、事照用，可补环境与旁人；设定未写明的家人、官职、称谓，依世界观补全，并自此沿用。');
  L.push('不替本人说话、行动、做决定，也不写其内心；停在可以接话的地方。');
  return L.join('\n');
}
// 随机身份：全在本地抽，只填表，不发送
const SCOPES = ['全随机', '高门', '宫里', '官场', '市井'];
// 家世|身份|五种范围各自的分量|当家人年纪|抽到本人的机会|细写|限定
const ROLL = `宗室|天子|.5,3,16,0,0|36-58|.06
宗室|皇太子|.1,1,5,0,0|18-32|.4
宗室|亲王|.4,5,0,0,0|22-58|.3|岐王/蔚王/沂王/景王/陈王
宗室|郡王|.4,4,0,0,0|24-56|.3|安定郡王/南康郡王/高平郡王/东阳郡王
宗室|国公|.4,3,0,0,0|24-56|.3|许国公/卫国公/莱国公/郓国公
宗室|袒免亲（出了五服）|.8,0,0,1,1|22-50|.4
宗室|公主（未嫁）|.2,2,7,0,0|16-20|1|宁安公主/嘉柔公主/端静公主/惠康公主/永和公主
宗室|公主（已出降）|.1,1.5,0,0,0|18-42|.6|鲁国公主/陈国公主/卫国公主/越国公主
宗室|长公主|.1,1,0,0,0|22-45|.6|秦国长公主，已出降/燕国长公主，已出降
宗室|郡主|.1,1.5,0,0,0|18-40|.7|安和郡主/永嘉郡主/清河郡主
宗室|县主|.1,1.5,0,0,0|17-40|.7|新城县主/长乐县主/宜春县主
宗室|疏属宗女|.5,.5,0,0,0|17-40|.6
勋爵|国公|.4,3,0,0,0|45-66|.12|魏国公/韩国公/邢国公/申国公
勋爵|郡公|.2,2,0,0,0|42-64|.15|南阳郡公/河间郡公
勋爵|开国郡公|.2,1.5,0,0,0|40-62|.15|济阳郡/广平郡
勋爵|开国侯|.5,3,0,0,0|36-60|.2|武功县/临汾县/安丘县
勋爵|开国伯|.5,2,0,0,0|34-58|.2|长葛县/郾城县
勋爵|开国男|.5,1,0,0,0|30-55|.25|咸宁县/高邮县
世家|家主一支|1.3,10,0,0,0|46-68|.08|*
世家|长房|1.7,10,0,0,0|40-62|.1|*
世家|其他房头|2.6,10,0,0,0|38-60|.12|*
世家|旁支|3,3,0,0,0|30-56|.3|离本家已隔五代/本家祭祖时才走动/靠本家接济过两回
世家|汝南伯|.1,.8,0,0,0|40-62|.15
文官之家|首相|.15,2,0,.8,0|52-68|.15
文官之家|次相|.15,2,0,.8,0|50-66|.15
文官之家|执政|.3,3,0,1.5,0|48-66|.2|中书侍郎/门下侍郎/尚书左丞/尚书右丞
文官之家|枢密院长官|.2,2,0,1,0|48-66|.2|知枢密院事/同知枢密院事
文官之家|六部尚书|.4,4,0,2.5,0|45-65|.25|礼部/户部/工部/刑部
文官之家|六部侍郎|.6,4,0,3.5,0|40-62|.3|吏部/户部/礼部/兵部/刑部/工部
文官之家|翰林学士|.3,3,0,3,0|38-60|.4
文官之家|给事中|.3,1,0,2,0|38-58|.4
文官之家|中书舍人|.3,1,0,2,0|37-58|.4
文官之家|御史中丞|.2,1,0,1.5,0|40-60|.4
文官之家|御史|1,0,0,4,0|32-52|.6|监察御史/殿中侍御史
文官之家|谏官|.8,0,0,4,0|33-52|.6|右正言/右司谏/左司谏
文官之家|寺监长官|.9,0,0,3,0|38-60|.45|太常少卿/大理少卿/将作监/司农少卿
文官之家|六部郎中|1.2,0,0,4,0|36-56|.5|户部度支司/刑部都官司/工部屯田司/礼部祠部司
文官之家|六部员外郎|1.5,0,0,5,0|32-52|.6|户部金部司/工部水部司/兵部驾部司/吏部考功司
文官之家|馆职|1.6,0,0,6,0|25-38|.75|校书郎/著作佐郎/秘书郎/正字
文官之家|转运使|.5,0,0,2.5,0|40-60|.5|@路
文官之家|提点刑狱|.5,0,0,2.5,0|40-60|.5|@路
文官之家|知州|1.7,0,0,6,0|36-58|.5|@州
文官之家|通判|1.7,0,0,6,0|33-54|.55|@州
文官之家|知县|3.2,0,0,9,0|28-50|.6|@县
文官之家|县丞、主簿、县尉|3.2,0,0,9,0|22-42|.65|@尉
文官之家|致仕老臣|.8,1,0,1,0|70-78|.15|原任工部侍郎/原任知州/原任太常少卿
将门之后|枢密院武臣|.15,2,0,1,0|48-66|.15|签书枢密院事/同知枢密院事
将门之后|三衙管军|.3,2.5,0,1.5,0|45-62|.2|殿前都虞候/侍卫步军副都指挥使/侍卫马军都指挥使
将门之后|镇抚使|.4,2.5,0,1.5,0|43-62|.2|北庭/河西/辽东/西南
将门之后|禁军将官|1.4,0,0,5,0|30-52|.55|某将副将，驻京城北郊/部将，领一营马军
将门之后|边军将官|1.8,0,0,6,0|28-50|.6|北庭镇/河西镇/辽东镇/西南镇
将门之后|班直军官|1.3,0,1,4,0|22-40|.75
将门之后|走马承受|.4,0,0,2,0|28-48|.7|派在河西/派在北庭/派在辽东
将门之后|都头、十将|1.8,0,0,4,1|24-46|.65
商户|大商号东家|1.3,0,0,0,4|35-60|.25|绸缎，货走运河/木料，供着几处官作/茶与瓷器
商户|海商|.9,0,0,0,3|28-55|.4|跑南溟诸岛/跑南洋，运香药/走海门路，运瓷器
商户|盐商|.8,0,0,0,3|33-60|.25
商户|茶商|.9,0,0,0,3|30-58|.3
商户|正店酒楼东家|1,0,0,0,4|32-60|.35|鹤鸣楼/醉白楼/丰和楼
商户|质库东家|.8,0,0,0,3|32-60|.3
商户|金银铺主|.8,0,0,0,3|30-58|.35
商户|香药铺主|1,0,0,0,3|28-56|.4
商户|书坊主|1.3,0,0,0,4|28-56|.45
商户|小铺主|3,0,0,0,6|24-56|.5|纸马铺/油盐铺/伞铺/扇子铺/灯笼铺/针线铺
商户|行商|2.2,0,0,0,5|20-50|.7|贩药材，走锦川/贩皮货，走北原/贩干果，走西京/贩布，走淮阳
商户|牙人|1,0,0,0,3|24-52|.7
平民|寒门读书人|3.6,0,0,0,7|18-40|.8
平民|塾师|1.6,0,0,0,4|24-60|.75
平民|代写书状的|1.3,0,0,0,3|22-56|.8
平民|自耕农|3.6,0,0,0,4|20-55|.35
平民|佃户|2.6,0,0,0,3|20-55|.35
平民|渔户|1.8,0,0,0,3|18-52|.45
平民|樵夫|.9,0,0,0,2|18-50|.6
平民|匠人|2.8,0,0,0,6|20-56|.6|木作/银匠/染坊/刻书/泥瓦/制伞
平民|摊贩|2.8,0,0,0,7|17-56|.7|卖炊饼/卖馄饨/卖饮子/卖炒栗子/卖熟食
平民|茶坊酒楼伙计|2.3,0,0,0,6|16-40|.9
平民|医人|1.8,0,0,0,5|25-60|.6
平民|厨娘|1.6,0,0,0,5|20-45|.85
平民|绣娘|1.6,0,0,0,5|17-42|.85
平民|稳婆|.5,0,0,0,1.5|38-62|.7
平民|媒婆|.4,0,0,0,1.5|38-62|.8
平民|卖花的|1.6,0,0,0,6|16-45|.9
平民|说话人|1.1,0,0,0,5|20-60|.85
平民|杂剧、百戏艺人|1.1,0,0,0,5|17-45|.9
平民|押司、书吏|1.3,0,0,0,4|24-52|.65
平民|衙役|1.3,0,0,0,4|20-50|.65
平民|禁军士兵|1.7,0,0,0,4|18-42|.8
平民|边军士兵|1.6,0,0,0,3|18-42|.85
平民|女使|2.2,0,0,0,5|16-28|.95|@主
平民|乳母|.4,0,0,0,1|22-36|.9|@主
平民|人力、小厮|1.8,0,0,0,4|16-40|.9|@主
平民|学徒|1.8,0,0,0,5|14-19|1|学木作/学银匠/学刻书/学染布/学做点心/学抓药
平民|寻常宫女|.9,0,12,0,0|16-27|1|@殿
平民|小殿直|.4,0,7,0,0|16-27|1
平民|女官|.6,0,12,0,0|23-50|1|@女官
平民|内侍|.6,0,12,0,0|18-52|1|@内侍
平民|小黄门|.2,0,5,0,0|12-17|1
平民|僧人|.7,0,0,0,1.5|18-60|1
平民|尼姑|.4,0,0,0,1|20-60|1
平民|道士|.7,0,0,0,1.5|18-60|1
平民|女冠|.4,0,0,0,1|20-60|1
平民|孤儿|1,0,0,0,2|10-17|1|流落州桥一带，替摊子跑腿/寄住城西小寺，帮着洒扫/在下码头替人看货
世家|长房|0,0,3.5,0,0|40-62|0|*|入宫为妃嫔
世家|其他房头|0,0,3,0,0|38-60|0|*|入宫为妃嫔
文官之家|六部侍郎|0,0,3.5,0,0|40-62|0|吏部/礼部/工部|入宫为妃嫔
文官之家|知州|.1,0,3,0,0|38-58|0|@州|入宫为妃嫔
将门之后|三衙管军|0,0,2.5,0,0|45-62|0|殿前都虞候|入宫为妃嫔
勋爵|开国侯|0,0,2.5,0,0|38-60|0|武功县/临汾县|入东宫
文官之家|寺监长官|0,0,2.5,0,0|42-60|0|太常少卿/司农少卿|入东宫`.split('\n').map(l => {
  const p = l.split('|'), a = p[3].split('-').map(Number);
  return { fam: p[0], role: p[1], w: p[2].split(',').map(Number), lo: a[0], hi: a[1], self: +p[4], note: p[5] ? p[5].split('/') : [], now: p[6] || '' };
});
const ZHOU = ['扬州', '杭州', '兖州', '青州', '福州', '泉州', '洪州', '潭州', '苏州', '桂州', '广州'];
const XIAN = ['钱塘县', '江都县', '吴县', '闽县', '晋江县', '南昌县', '长沙县', '益都县', '临桂县'];
const LU = ['北原路', '东海路', '淮阳路', '江东路', '南楚路', '锦川路', '海门路'];
const HALLS = ['宁华殿', '含章殿', '蕙芳殿', '关雎殿', '栖梧殿', '颐华殿', '柔仪殿', '宜春殿', '明华殿', '望舒殿', '听澜殿', '凝晖殿', '坤宁殿', '慈寿宫'];
const CLAN_JOB = { '清河崔氏': ['礼部侍郎', '太常少卿', '翰林学士', '著作郎'], '陇西李氏': ['禁军将官', '兵部员外郎', '太仆少卿'], '太原王氏': ['秘书少监', '礼部郎中', '鸿胪少卿'], '会稽虞氏': ['吏部郎中', '中书舍人', '著作佐郎'], '汝南袁氏': ['户部郎中', '户部侍郎', '司农少卿'] };
const CLAN_AT = { '清河崔氏': '清河（北原路）', '陇西李氏': '陇西（西京路以西）', '太原王氏': '太原（陉西路）', '会稽虞氏': '会稽（江东路）', '汝南袁氏': '汝南（淮阳路）' };
const XING = '陈林周吴徐孙胡朱高何郭马罗梁宋郑谢韩唐冯于董萧程曹许邓傅沈曾彭吕苏卢蒋蔡贾丁魏薛叶阎余潘杜戴夏钟汪田任姜范方石姚谭廖邹熊金陆郝孔白康毛邱秦江史顾侯邵孟龙万段雷钱汤尹黎易常武乔贺赖龚文'.split('');
const MING_M = '衡-持平 昀-景明 砚-墨卿 恪-敬之 澄-伯渊 绎-思远 珩-君佩 砺-子坚 沐-仲霖 岑-高叔 谦-受益 徽-文美 竑-仲大 彦-邦直 钧-秉之 桓-季武 济-通之 湛-深甫 修-永叔之 稷-播之 若虚-守中 知白-守玄 仲宁-安之 元礼-执中 景行-行之 怀瑾-握瑜 允文-质夫 思齐-见贤 克明-德昭 载之-厚卿 子野-旷夫 延年-寿卿 伯言-慎之 叔夜-朝阳 观复-静之 敏中-讷夫 师古-述之 希声-大音 致远-宁之 允升-仲孚'.replace('永叔之', '长吉').split(' ').map(x => x.split('-'));
const MING_W = '铮-子鸣 骁-仲骏 定边-靖之 克戎-文远 承勋-绍先 守疆-固之 镇-重之 锐-藏锋 彻-明远 振武-止戈 弼-良佐 毅-弘之 劲松-岁寒 朔-仲北 霆-季声 凌-伯云 破山-平之 延武-继之'.split(' ').map(x => x.split('-'));
const MING_F = '蕴-怀玉 令仪-淑之 静姝-幼安 昭-明徽 若蘅-芳洲 婉-清扬 宛宁-安娘 芷-湘君 琬-君润 明慧-若愚 疏桐-栖月 若水-善下 采薇-归云 知微-见著 雁书-寄云 映雪-夜光 兰-幽谷 绮-素文 韫-藏珠 柔嘉-维则 妙仪-端容 攸宁-安之 澹-静波 望舒-月御 琢玉-成器 弄墨-染香 岚-山色 素-绘之 书瑶-琅如 蓁-夭夭 如璋-半圭 念慈-思春晖'.replace('思春晖', '春晖').replace('夭夭', '宜家').split(' ').map(x => x.split('-'));
const LOW_M = '安 顺 贵 旺 全 福来 长庚 四海 满仓 守田 石头 阿青 小乙 来喜 有余 大川 水生 阿土 春生 根生 保儿 三省 望山 得禄 平'.split(' ');
const LOW_F = '巧儿 春娘 杏儿 阿蛮 小满 云娘 喜儿 兰芽 秋娘 阿圆 绣儿 迎春 玉梅 小荷 腊梅 阿宁 银铃 桃枝 穗儿 青杏 燕燕 谷雨'.split(' ');
const GONG_F = '拂云 听雨 墨竹 晚晴 采蓝 疏影 青黛 凝香 司棋 素秋 霜序 春纤 碧桃 念奴 佩兰 缀玉'.replace('司棋', '持灯').split(' ');
const GONG_M = '守忠 怀恩 继恩 从善 惟简 思恭 承喜 永诚 知礼 德用 允恭 全义'.split(' ');
const SENG = ['慧明', '智圆', '了尘', '法朗', '行云', '道宁', '净松', '觉空'], NI = ['妙音', '净慈', '慧月', '了因', '法莲', '静虚'];
const LOOK_M = ['身量颇高，眉目疏朗', '生得清瘦，眼睛很亮', '相貌平常，笑起来叫人亲近', '浓眉，肩背结实，站得很直', '面皮白净，看着比实际年纪小', '五官端正，左眉上有一道旧疤', '个子不高，手脚利落', '眉眼温和，说话时爱看着人'];
const LOOK_F = ['身量高挑，眉目清朗', '圆脸，一双笑眼', '相貌平常，越看越耐看', '生得清秀，鼻梁上有一粒小痣', '眉色深，不笑时显得严肃', '面色白净，手很巧', '个子小巧，走路很快', '眉眼温和，说话时爱看着人'];
const LOOK_C = ['风仪极好，走到哪里都有人回头', '眉目如画，自己倒不大在意', '容貌出众，神色清淡'];
const LOOK_K = ['个子还没长开，眼睛很亮', '圆脸，晒得有些黑', '瘦，手脚利落', '眉目清秀，看着安静'];
const XQ = ['话少，心里有数，答应的事一定办到', '爱说爱笑，藏不住事', '谨慎，凡事多想一步，有时想得太多', '好强，输了嘴上不说，回去自己练', '脾气软，真踩了底线却半步不让', '好奇，什么都想问个明白', '直来直去，得罪过人也不大自知', '心细，记得住旁人随口说的话', '懒散，遇上喜欢的事却肯下死功夫', '面上随和，轻易不说自己的难处', '急性子，气来得快消得也快', '爱较真，账目和道理都要算清', '胆子大，主意正，不太听劝', '怕生，熟了以后话才多'];
const HAO_H = ['喜欢抄书，字写得很好', '爱听琴，自己弹得一般', '养了一缸鱼，每日亲自喂', '爱下棋，棋力平平，瘾头很大', '收着一匣旧信札和拓片', '会点茶，常拿家里人练手', '爱骑马，得空就往城外去', '爱吃甜的，怕苦药', '喜欢看杂书，正经书看得慢', '种了几盆兰，总养不旺'];
const HAO_L = ['爱听说话，常在瓦子外头站着听', '攒着一小罐铜钱，数得很勤', '会吹口哨，学鸟叫很像', '认得几个字，爱念招牌', '爱吃，哪家的饼厚记得最清楚', '睡得沉，雷打不醒', '会编草虫哄孩子', '养着一只捡来的猫', '记路很准，走过一回就忘不了', '手里总闲不住，爱修修补补'];
const HAO_G = ['夜里爱看月亮，认得几颗星', '会缝补，针脚很细', '攒了几块好看的石子', '记性好，各处的规矩背得最熟', '爱吃蜜煎，得了总分给旁人', '练过字，只是不大给人看'];
const OPEN = {
  '天子': ['退朝回到福宁殿，案上的奏状还剩一摞，内侍刚把灯添亮。', '早起下了雨，我没传辇，自己沿着廊下往垂拱殿走。'],
  '皇太子': ['资善堂讲读刚散，我把没听懂的一条记在纸上，想着明日再问。', '清早往福宁殿问安，路上碰见几位来奏事的大臣，都停步行礼。'],
  '亲王': ['宅里新搭的书斋上梁，工匠请我过去看一眼。', '从宫中赐宴回来，酒有些上头，我在园子里走了一圈散气。'],
  '郡王': ['大宗正司送来一封文书，说的是族里几户远亲的廪给，我看了两遍。', '春日里去城外看马，回来时靴上全是泥。'],
  '国公': ['门房送来一叠请帖，我坐在廊下一封封拆。', '家里新请的先生头一天来，我到书房外头听了一会儿。'],
  '袒免亲（出了五服）': ['宗正司发俸的日子，我揣着凭据去排队，前头还有七八个人。', '赁屋的房主来收这个月的赁钱，我正数着钱袋里还剩多少。'],
  '公主（未嫁）': ['德善堂今日放课早，我带着宫人绕去御花园看新开的海棠。', '尚服局送来两匹新料子，叫我挑一匹做夏衣。'],
  '公主（已出降）': ['主第里的账送来了，我叫人搬了凳子坐下，一笔一笔地对。', '今日入宫问安回来，车走到州桥，前头被一队运粮的车堵住了。'],
  '长公主': ['宫里送来时新果子，我叫人分了一半送去给相熟的几家。', '午后闲着，我让人把旧年的画都拿出来晒。'],
  '郡主': ['娘家送来一筐新摘的枇杷，我正挑着要给谁送去。', '早起核对春宴的单子，少了两样点心。'],
  '县主': ['约好去城外看花，临出门下起雨来，我站在门里等雨小些。', '铺子里送来新打的头面，有一支钗的样子跟我画的不一样。'],
  '疏属宗女': ['我拿着自己绣的两幅帕子去彩帛铺问价。', '堂姐家办喜事，我一早过去帮着理嫁妆单子。'],
  '高门当家': ['早饭后我在前厅见了两拨客人，第三拨的帖子还压在茶盏下头。', '今日休沐，我换了旧衣裳，在书房里找一本找了半个月的书。'],
  '首相': ['天没亮我就到了待漏院，同僚正围着炭盆说昨夜的雨。', '都堂议事散得晚，出来时廊下已经掌了灯。'],
  '次相': ['天没亮我就到了待漏院，同僚正围着炭盆说昨夜的雨。', '都堂里有一份文书，几个人看法不一，又轮到我开口。'],
  '执政': ['都堂议事散得晚，出来时廊下已经掌了灯。', '早朝回来，我在马上打了个盹，到家门口才醒。'],
  '枢密院长官': ['北边送来的军报并无急事，我还是从头看到了尾。', '枢密院今日点检旧档，搬出来的箱子摆了半个院子。'],
  '侍从': ['今日轮我当值，案上的文书不多，窗外有人在扫落叶。', '散衙时同僚约着去吃鱼脍，我一面收拾案上的纸一面想去不去。'],
  '御史': ['台中今日安静，我把昨夜写的札子又改了两个字。', '早起进台，门吏递来一封没写姓名的信。'],
  '谏官': ['札子写到一半，墨干了，我起身去添水。', '散衙后我顺路进了书铺，店主人说新到了一部好版本。'],
  '朝官': ['部里核对旧账，我跟两个书吏已经在库房里待了一上午。', '今日散衙早，我沿着御街慢慢往家走，顺手买了一包炒栗子。'],
  '馆职': ['崇文院里翻出一部缺了两卷的旧书，我正比着目录找缺在哪里。', '馆中晒书，满院子都铺着纸，大家走路都踮着脚。'],
  '监司': ['巡按到一处小县，驿馆屋顶漏雨，驿卒忙着搬盆来接。', '官厅里堆着各州报上来的文书，我从最底下那一份看起。'],
  '知州': ['今日放告，衙门口已经排了十来个人，头一个是来告邻居占地的。', '州学请我去看新修的讲堂，路上遇见卖藕的，问了问今年的收成。'],
  '通判': ['一份公文等我联署，我看出数目不对，拿着去找人问。', '仓里盘点粮食，我带着书吏从天亮数到晌午。'],
  '知县': ['到任还不满三个月，今日升堂，为的是两家争一头牛。', '城外水渠堵了，里正来请人，我换了双旧鞋跟着去看。'],
  '县丞、主簿、县尉': ['赴任头一日，县衙的老吏领着我认屋子，我的那间窗纸破了一个洞。', '乡里催着核田亩，我一早骑驴出城，册子揣在怀里。'],
  '致仕老臣': ['早起在园子里剪枝，老仆来说门外有个年轻人递了名刺。', '旧同僚寄来一封信，字抖得厉害，我戴不清楚，拿到窗下去看。'],
  '将门当家': ['天刚亮我就到了校场，今日轮到新补的兵练弓。', '京里来的文书到了，我看完折好，先去马厩看那匹伤了腿的马。'],
  '禁军将官': ['校场上新兵列队，有一个总是出错了脚，我看了他半天。', '营里发冬衣，有人来说数目少了三件，我过去对册子。'],
  '边军将官': ['巡边回来，风沙灌了一领子，灶上正好有热汤。', '互市开场，我带着几个人在边上看着，免得起争执。'],
  '班直军官': ['下了值出宫门，天刚亮，州桥边的早点摊子正揭笼。', '今日换防比平常慢，我站在廊下，腿都站麻了。'],
  '走马承受': ['赶了三日路，今晚总算住进一间不漏风的驿馆。', '我把一路见闻记在册子上，写到一半灯油没了。'],
  '都头、十将': ['手下两个兵为了一碗肉吵起来，有人来叫我。', '轮到休息，我把弓拿出来上油，旁边几个人在说家里的事。'],
  '大商户当家': ['船今日到下码头，我一早去等，货单在袖子里揣热了。', '行里几家聚在一处喝茶，说的是今年官府要摊多少。'],
  '正店酒楼东家': ['楼上雅间都订满了，厨下来说鱼还差两尾。', '新酒开坛，我先叫人倒了一小盏，自己尝。'],
  '金银铺主': ['有位客人拿来一支旧钗，问能不能改成一对耳坠。', '早上开铺，伙计把秤擦了又擦，我坐在柜后看昨日的账。'],
  '质库东家': ['有人抱来一张旧琴要当，说明年春天来赎。', '早上开铺，我把昨日收的当物又点了一遍。'],
  '香药铺主': ['新到的一批香药受了潮，我搬到院子里一样样摊开。', '有人照着一张旧方子来配香，缺了一味，问我能不能拿别的代。'],
  '书坊主': ['新刻的一版书校出三个错字，我拿着样张去找刻工。', '放榜前后时文卖得最快，架子空了一半，我正往上补。'],
  '小铺主': ['早起卸了门板，隔壁铺子的人已经在扫门前的地。', '午后没什么客人，我坐在门口，看见一个人来回走了三趟。'],
  '行商': ['赶在关城门前进了城，头一件事是找个便宜客店。', '货卸下来点了两遍，少一捆，我回头去找脚夫。'],
  '牙人': ['有一家要赁屋，有一家要出屋，两头的价钱差着五百文，我在中间跑了三趟。', '茶坊里约了人说一桩买卖，人还没到，我先要了一碗茶。'],
  '寒门读书人': ['文翰街的书铺里，我站着看完了半卷，店主人咳嗽了一声。', '夜里灯油快尽了，我把最后一篇文章又默了一遍。'],
  '塾师': ['今日学童背书，背到第三句全卡住了，有一个在底下偷笑。', '散了学，有个孩子的爹提着一把青菜来，说束脩想缓几日。'],
  '代写书状的': ['我的桌子支在衙门斜对面，今日头一个客人是位不识字的老人家。', '有人要写一封家书，说了半天只说出一句“都好”。'],
  '自耕农': ['天没亮就下了地，歇晌的时候看见里正沿着田埂走过来。', '今日赶集，我挑了一担新米，想换些盐和一口锅。'],
  '佃户': ['田主家的管事今日来看苗，我在地头等着。', '收工回来，灶里的火还没灭，我先舀了一碗水喝。'],
  '渔户': ['天蒙蒙亮收网，网里有一尾比胳膊还长的鱼。', '船靠了码头，鱼行的人来压价，我蹲在船头听着。'],
  '樵夫': ['担着柴进城，城门口的税吏认得我，挥挥手放了过去。', '山里下过雨，路滑，我在半道的破庙里歇脚。'],
  '匠人': ['一件活计做到最后一道，主顾忽然说要改样子。', '铺里新来一个学徒，连工具的名字都叫不全，我正教他认。'],
  '摊贩': ['天没亮我就到了州桥，占住老地方，把炉子生起来。', '夜市刚上人，旁边新来一个摊子，卖的东西跟我差不多。'],
  '茶坊酒楼伙计': ['楼上一桌客人点了七八样菜，我一口气报给灶上，漏了一样。', '早上擦桌子，在凳子底下捡到一个钱袋，店主人还没起。'],
  '医人': ['铺子刚开门，一个妇人抱着孩子进来，孩子正发热。', '出诊回来，药箱还没放下，门口又有人等着。'],
  '厨娘': ['有户人家办寿宴请我去掌灶，我先去看他家的厨房和刀。', '天刚亮我到市上挑鱼，卖鱼的说今日这一尾是给我留的。'],
  '绣娘': ['一幅屏风绣到最后一角，线差了一种颜色，我出门去配。', '铺子里来了位客人，拿着一小片旧绣样，问能不能照着绣一幅。'],
  '稳婆': ['半夜有人拍门，说家里要生了，我提上包袱就走。', '前日接生的那家送来一篮红鸡蛋，我正分给左邻右舍。'],
  '媒婆': ['两家的草帖都在我袖子里，生辰倒合，就是聘礼还差着一截。', '我一早去城东一户人家说亲，门口的狗认得我，没叫。'],
  '卖花的': ['天没亮我去城外进了花，挑着两篮子赶在开城门时进来。', '今日下雨，花卖不动，我躲在茶坊檐下，把蔫了的一枝枝挑出来。'],
  '说话人': ['今日瓦子里人多，我说到要紧处停下来喝水，底下有人催。', '散了场，有个听客留下来，说我昨日说错了一处。'],
  '杂剧、百戏艺人': ['开场前我找不到自己的那条腰带，后台翻得一团乱。', '今日在水边瓦子搭台，下午的风大，布幔吹得直响。'],
  '押司、书吏': ['案卷堆到桌沿，我从里头抽出一份，日子写错了。', '散衙前来了一个人，问他家的状子递上去没有。'],
  '衙役': ['今日派我去城南送一张帖子，那条巷子我还没走过。', '夜里巡街，走到巷口，看见一户人家的门没有关。'],
  '禁军士兵': ['今日发饷，我把钱数了两遍，分出一半要托人捎回家。', '轮到休息，几个同伍的拉我去州桥吃熬肉。'],
  '边军士兵': ['我在烽台上守了一夜，天亮换下来，手冻得解不开甲带。', '家里托人捎来一双鞋，大了一指，我塞了些布穿上。'],
  '女使': ['今日轮我去厨房领点心，回来时走错了一道门。', '天刚亮我去打水，井边已经有两个人在说话。'],
  '乳母': ['小的刚睡着，我松了口气，坐在窗下缝他的小衣裳。', '哥儿今日头一回自己走了三步，我忙叫人来看。'],
  '人力、小厮': ['一早派我去城南送一封信，走到半路下起雨来。', '我在门房帮忙，今日来的客人多，帖子收了一摞。'],
  '学徒': ['师父今日出门，叫我看着铺子，没过多久来了客人。', '我把昨日做坏的一件藏在柴堆后头，正想着要不要说。'],
  '寻常宫女': ['今日轮我添灯，走到第三盏，灯芯受了潮，怎么也点不着。', '天没亮我就起来扫廊下，昨夜的风把花吹了一地。'],
  '小殿直': ['天没亮我就束好金带，到殿前站定，身边那个人今日没来。', '散朝后我们几个在廊下歇脚，有人带了一包蜜煎。'],
  '女官': ['局里核对这个月的簿册，有一处数目对不上，我留下来重算。', '今日送文书往福宁殿去，路上遇见内侍，说天子还没有退朝。'],
  '内侍': ['今日当值，廊下风大，我把灯罩又扶正了一回。', '出宫办一趟差，回来时在内东门司登记，前头排着几个人。'],
  '小黄门': ['师父叫我去送一碟果子，两处殿阁的名字我总是记混。', '早上扫雪，我的帚把断了，不敢去说。'],
  '出家人': ['早课刚散，我去后院打水，看见山门外坐着一个淋湿了的人。', '今日有人家来请做法事，我帮着收拾经卷和香炉。'],
  '孤儿': ['天冷，我缩在饼店后门的灶墙边上，那里是暖的。', '有人给了我五文钱，叫我去送一句话，那地方我认得。'],
  '妃嫔': ['晨起往坤宁殿问安，去得早了，阶下只站着两个人。', '午后下雨，我让人把窗支起来，在屋里抄一卷经。', '尚服局来量夏衣的尺寸，我站着，听宫人说起昨日御花园的事。'],
  '皇后': ['今日命妇入宫，我一早起来看座次的单子，有两家挨得太近。', '尚宫送来这个月的用度簿，我翻到第三页停了下来。'],
  '东宫内眷': ['东宫院子不大，我在廊下看人移一株梅花，根上还带着土。', '早起问安回来，宫人说娘家托人递了信，正在门上登记。'],
  '皇子公主': ['今日讲读放得早，我在廊下听见隔壁还在背书。', '往慈寿宫问安，太后留我吃了一碗甜羹才放我走。'],
  '在读书': ['先生今日出的题目我写了三遍都不满意，纸团扔了一地。', '午后书房里闷，我把窗推开，看见墙外有人在放风筝。'],
  '备考': ['离秋试还有几个月，我去文翰街买纸，遇见一个旧同窗。', '夜里温书，隔壁也亮着灯，念书的声音比我还大。'],
  '太学生': ['太学今日放榜升舍，我挤在人堆里，从后往前找自己的名字。', '斋舍里有人从家里带了腊肉，一屋子人都放下了书。'],
  '新科进士': ['琼林宴刚散，簪的花歪了，我站在路边等家里来接的人。', '吏部的差遣还没有下来，我每日去打听一回，门吏都认得我了。'],
  '子弟做官': ['散衙时天还亮着，我没骑马，走着回去。', '案上有一件小事，前任办了一半，我正翻旧档看他为什么停下。'],
  '外任': ['离家已经半年，今日收到家里寄来的包袱，里头有一坛腌菜。', '我跟着老吏下乡，走到一处渡口，船还在对岸。'],
  '从军': ['营里今日考较弓马，我抽到第七个。', '下了值，我坐在营门口补靴子，有人来找同伍的一个弟兄。'],
  '打理家业': ['庄子上的人送来今年的租簿，我带着账房对了一上午。', '铺子里来了一桩大买卖，定钱还没给，我想先去看看那个人。'],
  '在家未嫁': ['今日家里来客，我在后头帮着看点心，听见前厅笑了几回。', '约了人一道去大相国寺看庙市，我正挑出门戴的盖头。', '窗下的花开了，我搬了小凳坐过去做针线，线总打结。'],
  '已定亲': ['嫁妆单子改到第三遍，我坐在一旁听，其中有两样是我自己要的。'],
  '已出嫁': ['今日回娘家，车到巷口，我先看见了门前那棵槐树。', '管事送来这个月的账，我一面看一面喝茶，有一笔没写清楚。'],
  '归家': ['回娘家住了一个月，今日我把带回来的箱笼都打开，一件件归置。', '有人来问我手里那间铺面赁不赁，我请他坐下说。'],
  '出家修行': ['早课散了，我在院里晒经，有一页被风吹到了墙外。'],
  '女官在宫': ['局里核对这个月的簿册，有一处数目对不上，我留下来重算。'],
  '做女使': ['今日轮我去厨房领点心，回来时走错了一道门。'],
  '做宫女': ['今日轮我添灯，走到第三盏，灯芯受了潮，怎么也点不着。'],
  '学手艺': ['师父今日出门，叫我看着铺子，没过多久来了客人。'],
  '主妇': ['一早起来看灶上的米，想着今日去市上添几样菜。', '家里要修屋顶，泥瓦匠说了个价钱，我正在算。'],
  '高门主妇': ['管事娘子来回话，说春宴的单子还差两家没有定。', '今日要出门赴宴，我看着天色，叫人把伞也带上。'],
  '高门闲居': ['午后无事，我在园子里走，听见水边有人说话。', '今日家里上下都在预备客人来，我被打发去找一只旧花瓶。'],
  '寒门闲居': ['早起帮家里把水缸挑满，出门时天才亮透。', '今日赶集，家里叫我去卖一篮鸡蛋，再买些盐回来。']
};
OPEN['致仕老臣'][1] = '旧同僚寄来一封信，字抖得厉害，我看不清楚，拿到窗下去看。';
const AWAY = /转运使|提点刑狱|知州|通判|知县|县丞/;
const NEAR = { '钱塘县': '杭州', '江都县': '扬州', '吴县': '苏州', '闽县': '福州', '晋江县': '泉州', '南昌县': '洪州', '长沙县': '潭州', '益都县': '青州', '临桂县': '桂州', '江东路': '杭州苏州', '淮阳路': '扬州', '东海路': '兖州青州', '南楚路': '洪州潭州江陵府', '海门路': '福州泉州', '锦川路': '成都府', '北原路': '大名府' };
const cn = n => { const d = '零一二三四五六七八九十'; return n <= 10 ? d[n] : n < 20 ? '十' + d[n - 10] : d[Math.floor(n / 10)] + '十' + (n % 10 ? d[n % 10] : ''); };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rndY = (a, b) => Math.min(rnd(a, b), rnd(a, b));
function wpick(list) { let t = 0; list.forEach(x => t += x[1]); let r = Math.random() * t; for (const x of list) { r -= x[1]; if (r < 0) return x[0]; } return list.length ? list[list.length - 1][0] : ''; }
// 表上每一行管哪几格；free 里记着的是抽来的、还可以换的
const GROUPS = { name: ['name'], zi: ['zi'], sex: ['sex', 'sexx'], age: ['age'], birth: ['mon', 'day'], fam: ['fam', 'famx'], clan: ['clan'], role: ['role', 'rolex', 'note'], rel: ['rel', 'relx'], ord: ['brank', 'nth', 'sib'], now: ['now', 'nown'], cons: ['cons', 'pin'], det: ['det'], open: ['open'] };
const groupOf = k => Object.keys(GROUPS).find(g => GROUPS[g].includes(k));
const filled = (s, g) => GROUPS[g].some(k => String(s[k] || '').trim());
const kept = (s, g) => filled(s, g) && !(s.free || {})[g];
const FEM = /女$|^女|母|媳|妻|正室|姐妹|妃|后$|嫔|东宫内职|寡妇|宫人|稳婆/, MAL = /子$|男$|兄弟|父亲|婿|丈夫|皇孙$|叔伯|驸马/;
const relSex = r => r === '孩子' ? '' : FEM.test(r) ? '女' : MAL.test(r) ? '男' : '';
function relWeights(s, x, w) {
  const t = x[1], o = [['本人', 0]];
  if (t === 'S') return [['本人', 1]];
  if (t === 'T') return [['嫡子', 1], ['庶子', 4], ['嫡女', 1.5], ['庶女', 4], ['皇后', .6], ['妃嫔', 6]];
  if (t === 'H') return [['东宫内职', 3], ['太子妃', 1]];
  const kids = [['长男', 2], ['长女', 2], ['孩子', 4], ['独生子', .7], ['独生女', .7]];
  if (t === 'M') return kids;
  if (w.now) return [['嫡长女', 2], ['嫡女', 4], ['庶女', 2], ['长女', 1]];
  if (t === 'P') return kids.concat([['兄弟', .8], ['姐妹', .8], ['妻子', 1.4], ['寡妇当家', .4], ['寄居的亲戚', .5], ['儿媳', .4]]);
  const rich = s.fam === '商户' ? kids : [];
  return rich.concat([['嫡长子', 2.6], ['嫡子', 4], ['庶长子', .4], ['庶子', 1.8], ['嫡长女', 2.6], ['嫡女', 4], ['庶长女', .4], ['庶女', 1.8], ['兄弟', .7], ['姐妹', .7], ['正室', 1.3], ['寡居主母', .3], ['儿媳', .6], ['寄居的亲戚', .7]], w.hi > 58 ? [['孙子', .8], ['孙女', .8]] : [], s.fam === '商户' ? [['赘婿', .4]] : []);
}
const NOWW = { '在家读书': [13, 24, 3], '在读书': [12, 22, 2], '备考举子': [18, 34, 3], '太学生': [17, 28, 2], '新科进士': [23, 35, .8], '恩荫得官': [20, 34, 1.2], '在朝为官': [27, 60, 2], '外任地方': [25, 60, 2], '军中任职': [18, 60, .5], '打理家业': [20, 60, 1.4], '已成亲': [20, 60, .5], '帮家里干活': [10, 60, 5], '外出学手艺': [13, 20, 1.5], '从军': [18, 40, 1], '在家未嫁': [10, 20, 6], '已定亲': [18, 20, 1], '已出嫁': [18, 60, 3], '和离归家': [21, 45, .7], '寡居': [24, 60, .5], '出门做女使': [14, 26, 1], '入宫做宫女': [15, 26, .6], '入宫为妃嫔': [18, 28, .12], '入宫为女官': [23, 50, .3], '出家修行': [20, 60, .15],
  '已封亲王': [20, 60, 5], '已封郡王': [10, 19, 5], '未嫁公主': [5, 20, 5], '已出降公主': [18, 60, 3], '尚未封爵': [10, 30, 2], '在宗学读书': [12, 23, 3], '应举做官': [24, 50, 1], '已封县主': [5, 40, 0], '没有封号': [5, 40, 1] };
function roleNote(w, s) {
  const n = w.note[0]; if (!n) return '';
  if (n === '*') return (s.role === '其他房头' ? any(['二房', '三房', '四房', '五房']) + '，' : '') + (s.rel === '本人' ? '任' : '当家人任') + any(CLAN_JOB[s.clan] || ['礼部郎中']);
  const a = +s.age;
  if (n === '@路') return any(LU); if (n === '@州') return any(ZHOU); if (n === '@县') return any(XIAN);
  if (n === '@尉') return any(XIAN) + any(['县丞', '主簿', '县尉']);
  if (n === '@殿') return any(HALLS);
  if (n === '@主') return any(['城东一户侍郎家', '内城一户国公家', '锦市街一户绸缎商家', '内城一户翰林家', '州桥边一家大酒楼的东家家里']);
  if (n === '@女官') { const i = a < 29 ? '掌' : a < 38 ? '典' : '司', j = any([['尚食局', '膳'], ['尚食局', '药'], ['尚服局', '衣'], ['尚服局', '饰'], ['尚仪局', '籍'], ['尚仪局', '乐'], ['尚寝局', '灯'], ['尚功局', '制'], ['尚功局', '彩'], ['尚宫局', '记'], ['尚宫局', '言']]); return j[0] + i + j[1]; }
  if (n === '@内侍') return a < 27 ? '内侍黄门，在' + any(['后苑', '内东门司', '福宁殿外']) + '当差' : a < 40 ? any(['内侍高班', '内侍高品']) + '，在' + any(['内东门司', '御药院', '慈寿宫']) + '当差' : any(['内西头供奉官，管着后苑', '内东头供奉官，在御药院', '入内内侍省押班']);
  return any(w.note);
}
const gentle = s => ['宗室', '勋爵', '世家', '文官之家', '将门之后'].includes(s.fam);
function surname(s) {
  if (s.fam === '宗室' && blood(s.rel) && !kinM(s)) return '赵';
  if (s.fam === '世家' && blood(s.rel)) return s.clan[2];
  return any(XING);
}
function nameOf(s) {
  const f = female(s), r = s.role, a = +s.age, me = s.rel === '本人';
  if (me && r === '僧人') return ['法号' + any(SENG), '']; if (me && r === '尼姑') return ['法号' + any(NI), ''];
  const x = surname(s);
  if (me && /宫女|小殿直|女官/.test(r) || s.now === '入宫做宫女') return [x + any(GONG_F), ''];
  if (me && /内侍|小黄门/.test(r)) return [x + any(GONG_M), ''];
  const bookish = /读书|塾师/.test(r || '') || /读书|举子|进士/.test(s.now || '');
  if (gentle(s) || bookish && !f || s.fam === '商户' && !/小铺|行商|牙人/.test(r)) {
    const p = any(f ? MING_F : s.fam === '将门之后' ? MING_W : MING_M);
    return [x + p[0], (gentle(s) || bookish) && a >= (f ? 15 : 20) ? p[1] : ''];
  }
  const b = bornAs(s), n = /^(长|嫡长|庶长)/.test(b) ? 0 : NTH.indexOf(s.nth) + 1;
  if ((n > 0 || /^(长|嫡长|庶长)/.test(b)) && Math.random() < .35) return [x + (n ? cn(n + 1) : '大') + (f ? '娘' : '郎'), ''];
  return [x + any(f ? LOW_F : LOW_M), ''];
}
// 兄弟姊妹：同性别里上面几个、下面几个，与排行对得上
function sibs(s, cap) {
  const b = bornAs(s), a = +s.age; if (!b || /^独生/.test(b) || s.sex === '自定') return '';
  const f = female(s), up = /^(长|嫡长|庶长)/.test(b) ? 0 : NTH.indexOf(s.nth) + 1; if (up < 0) return '';
  const big = [], small = [], o1 = [], o2 = []; let y = a;
  for (let i = 0; i < up; i++) big.unshift(y += rnd(1, up > 2 ? 2 : 4));
  if (y > cap) return null;
  y = a; for (let i = rnd(0, 2); i > 0 && y > 3; i--) { y -= rnd(1, 4); if (y > 0) small.push(y); }
  for (let i = rnd(0, 2); i > 0; i--) { const z = a + rnd(-7, 6); if (z > 0 && z !== a && z <= cap && !o1.concat(o2, big, small).includes(z)) (z > a ? o1 : o2).push(z); }
  const say = (w, l) => l.length ? w + cn(l.length) + '人，' + l.sort((p, q) => q - p).map(z => cn(z) + '岁').join('、') : '';
  return [say(f ? '姐' : '兄', big), say(f ? '妹' : '弟', small), say(f ? '兄' : '姐', o1), say(f ? '弟' : '妹', o2)].filter(Boolean).join('；');
}
function homeOf(s) {
  if (s.fam === '世家') return blood(s.rel) ? CLAN_AT[s.clan] : any(ZHOU);
  if (s.fam === '宗室') return blood(s.rel) && !kinM(s) ? '宣京' : any(ZHOU);
  if (s.role === '渔户') return any(['扬州', '苏州', '洪州', '宣京城外']);
  if (gentle(s)) { const t = s.note || '', no = Object.keys(NEAR).filter(k => t.includes(k)).map(k => NEAR[k]).join('') + t; return any(ZHOU.concat('江陵府', '成都府', '大名府').filter(z => !no.includes(z))); }
  return any(['宣京', '宣京', '宣京', '京畿路乡下', '大名府', '扬州', '兖州', '西京']);
}
function detail(s) {
  const a = +s.age, f = female(s), me = s.rel === '本人', palace = me && /宫女|小殿直|女官|内侍|小黄门/.test(s.role);
  const look = a < 16 ? LOOK_K : s.fam === '世家' && s.clan === '清河崔氏' && blood(s.rel) ? LOOK_C : f ? LOOK_F : LOOK_M;
  return '样貌：' + any(look) + '。\n性情：' + any(XQ) + '。\n平日：' + any(palace ? HAO_G : gentle(s) ? HAO_H : HAO_L) + '。\n籍贯：' + homeOf(s) + '。';
}
function openKey(s) {
  const r = s.role, me = s.rel === '本人', n = s.now, c = wantCons(s);
  if (s.rel === '皇后' || c && s.cons === '皇后') return '皇后'; if (c) return '妃嫔'; if (wantEast(s) || s.rel === '太子妃') return '东宫内眷';
  if (me) {
    if (OPEN[r] && !(s.fam === '勋爵')) return r;
    if (/^(六部尚书|六部侍郎|翰林学士|给事中|中书舍人|御史中丞)$/.test(r)) return '侍从';
    if (/^(寺监长官|六部郎中|六部员外郎)$/.test(r)) return '朝官';
    if (/^(转运使|提点刑狱)$/.test(r)) return '监司';
    if (/僧人|尼姑|道士|女冠/.test(r)) return '出家人';
    if (s.fam === '将门之后') return '将门当家'; if (/海商|盐商|茶商|大商号/.test(r)) return '大商户当家';
    return gentle(s) ? '高门当家' : '寒门闲居';
  }
  if (s.fam === '宗室' && r === '天子') return n === '已出降公主' ? '公主（已出降）' : n === '已封亲王' ? '亲王' : '皇子公主';
  if (/正室|主母|儿媳|妻子|寡妇/.test(s.rel)) return gentle(s) ? '高门主妇' : '主妇';
  const m = { '在家读书': '在读书', '在读书': '在读书', '在宗学读书': '在读书', '备考举子': '备考', '太学生': '太学生', '新科进士': '新科进士', '恩荫得官': '子弟做官', '在朝为官': '子弟做官', '应举做官': '子弟做官', '外任地方': '外任', '军中任职': '从军', '从军': '从军', '打理家业': '打理家业', '在家未嫁': gentle(s) || s.fam === '商户' ? '在家未嫁' : '寒门闲居', '已定亲': '已定亲', '已出嫁': gentle(s) ? '已出嫁' : '主妇', '和离归家': '归家', '寡居': gentle(s) ? '高门主妇' : '主妇', '入宫为女官': '女官在宫', '出家修行': '出家修行', '出门做女使': '做女使', '入宫做宫女': '做宫女', '外出学手艺': '学手艺' }[n];
  return m || (gentle(s) ? '高门闲居' : '寒门闲居');
}
function tryDraw(cur) {
  const s = { scope: cur.scope || SCOPES[0] }, L = {}; let bad = 0; TK.forEach(k => s[k] = cur[k] || '');
  Object.keys(GROUPS).forEach(g => { L[g] = kept(cur, g); GROUPS[g].forEach(k => s[k] = L[g] ? cur[k] || '' : ''); });
  if (L.role && !L.fam) { L.fam = true; s.fam = cur.fam; s.famx = cur.famx || ''; }
  if (L.fam && s.fam === '世家' && L.role && !L.clan && s.role === '汝南伯') s.clan = cur.clan;
  if (L.clan) { s.fam = '世家'; L.fam = true; }
  if (!L.birth || !s.mon) s.mon = any(MON); if (!s.day) s.day = any(DAY);
  const custom = s.fam === '自定' || s.role === '自定';
  // 门第
  let w;
  if (custom) { w = { lo: 18, hi: 50, self: .4, note: [], now: '' }; }
  else {
    let c = ROLL.filter(x => (!L.fam || x.fam === s.fam) && (!L.role || x.role === s.role && !x.now) && (x.role !== '汝南伯' || !L.clan || s.clan === '汝南袁氏'));
    const k = Math.max(0, SCOPES.indexOf(s.scope));
    if (L.role && !c.length) { const x = spec(s); c = [{ fam: s.fam, role: s.role, w: [1, 1, 1, 1, 1], lo: x && x[3] || 18, hi: (x && x[3] || 18) + 25, self: .5, note: [], now: '' }]; }
    let z = c.map(x => [x, x.w[k]]).filter(x => x[1] > 0); if (!z.length) z = c.map(x => [x, x.w[0] || .1]);
    w = wpick(z); s.fam = w.fam; s.role = w.role;
    if (s.fam === '世家') { if (!s.clan) s.clan = w.role === '汝南伯' ? '汝南袁氏' : any(CLANS); } else s.clan = '';
  }
  const x = spec(s); if (!x) return [99, s];
  const ok = relsOf(s).reduce((a, g) => a.concat(g[1]), []);
  if (!L.rel) {
    if (custom) s.rel = '本人';
    else {
      const meOk = !w.now && (!L.sex || s.sex === '自定' || x[2] === 'a' || x[2] === (s.sex === '女' ? 'f' : 'm'));
      const others = relWeights(s, x, w).filter(r => ok.includes(r[0]) && r[0] !== '本人');
      s.rel = meOk && (Math.random() < w.self || !others.length) ? '本人' : others.length ? wpick(others) : '本人';
    }
  } else if (!ok.includes(s.rel)) bad += 5;
  const me = s.rel === '本人';
  if (!L.sex) s.sex = (me ? { m: '男', f: '女' }[x[2]] : relSex(s.rel)) || any(['男', '女']);
  else if (s.sex !== '自定') { const q = me ? { m: '男', f: '女' }[x[2]] : relSex(s.rel); if (q && q !== s.sex) bad += 4; }
  // 年纪
  const wife = /正室|主母|儿媳|妻子|寡妇|皇后|妃|内职|婿|丈夫/.test(s.rel), palaceNow = w.now || /妃嫔|东宫/.test(L.now ? s.now : '');
  const top = Math.max(17, Math.min(30, w.hi - 19));
  const R = me ? [w.lo, w.hi] : /寡/.test(s.rel) ? [30, 55] : /皇后/.test(s.rel) ? [22, 45] : /妃|内职/.test(s.rel) ? [18, 30] : wife ? [18, 40] : palaceNow ? [18, Math.max(20, Math.min(26, top))] : s.fam === '宗室' && x[1] === 'T' ? [16, 26] : /孙/.test(s.rel) ? [16, 22] : /^(兄弟|姐妹)$/.test(s.rel) ? [17, 34] : [16, top];
  if (!L.age) s.age = String(rndY(R[0], R[1]));
  const a = +s.age;
  if (L.age) { if (me && (a < w.lo || a > w.hi + 12)) bad += 3; if (!me && (a > R[1] + 25 || wife && a < 18)) bad += 3; if (isKid(s.rel) && a > w.hi - 16) bad += 2; }
  if (!L.role) s.note = custom ? '' : roleNote(w, s);
  // 排行
  const north = [['第二', 5], ['第三', 3], ['第四', 1.4], ['第五', .5]];
  if (!L.ord) {
    if (!isKid(s.rel) && !(me && /天子|僧人|尼姑|道士|女冠|孤儿/.test(s.role)) && !custom) { const b = bornsOf(s); s.brank = wpick([['长男', 3], ['长女', 3], ['独生子', .5], ['独生女', .5], ['第几个', 5]].filter(y => b.includes(y[0]))); }
    if (needNth(bornAs(s))) s.nth = wpick(north);
    const t = sibs(s, isKid(s.rel) ? w.hi - 16 : a + 14); if (t === null) bad += 1; else s.sib = t;
  }
  // 如今
  const N = nowsOf(s);
  if (L.now) { if (s.now && !N.includes(s.now)) bad += 3; }
  else if (w.now) { if (N.includes(w.now)) s.now = w.now; else bad += 4; }
  else if (N.length) {
    const z = N.filter(n => NOWW[n] && a >= NOWW[n][0] && a <= NOWW[n][1]).map(n => {
      let p = NOWW[n][2]; if (s.fam === '将门之后' && n === '军中任职') p = 6; if (s.clan === '陇西李氏' && n === '军中任职') p = 3; if (s.clan === '清河崔氏' && /军中|和离/.test(n)) p = 0; if (s.clan === '太原王氏' && n === '入宫为妃嫔') p = 1; if (n === '入宫为妃嫔' && s.scope !== '全随机' && s.scope !== '宫里') p = 0; if (s.role === '亲王' && n === '已封县主') p = 6; if (s.role === '亲王' && n === '没有封号') p = 0;
      return [n, p]; }).filter(y => y[1] > 0);
    s.now = z.length ? wpick(z) : '';
    if (s.now === '未嫁公主') s.nown = '封' + any(['宁安公主', '嘉柔公主', '端静公主', '惠康公主', '永和公主']);
    if (s.now === '已出降公主') s.nown = '进封' + any(['鲁国公主', '陈国公主', '越国公主']);
    if (s.now === '已封亲王') s.nown = '封' + any(['岐王', '蔚王', '沂王', '景王']);
    if (s.now === '已封郡王') s.nown = '封' + any(['安定郡王', '南康郡王', '高平郡王']);
    if (s.now === '已封县主') s.nown = '封' + any(['新城县主', '长乐县主', '宜春县主']);
  }
  if (/已出降|已出嫁|已定亲|已成亲|妃嫔|入东宫/.test(s.now) && a < 18) bad += 2;
  if (!L.cons) { if (wantCons(s)) { s.cons = wpick([['皇后', .12], ['贵妃', .2], ['淑妃', .3], ['德妃', .3], ['贤妃', .3], ['嫔', 2], ['婕妤', 2], ['美人', 2.5], ['才人', 2.5], ['贵人', 1.5], ['御侍', 1]]); if (a < 22 && /妃$/.test(s.cons)) s.cons = '才人'; if (s.cons === '嫔') s.pin = any(PIN); } else if (wantEast(s)) s.cons = any(EAST); }
  else if (!wantCons(s) && !wantEast(s)) bad += 3;
  if (s.clan === '清河崔氏' && /^庶/.test(s.rel)) bad += 4;
  // 姓名
  if (L.name) { const n = s.name.trim(); if (!custom && blood(s.rel) && x[1] !== 'S' || /^公主/.test(s.role)) { if (s.fam === '世家' && s.clan && n[0] !== s.clan[2]) bad += 2; if (s.fam === '宗室' && (kinM(s) ? n[0] === '赵' : n[0] !== '赵')) bad += 2; } }
  else { const n = nameOf(s); s.name = n[0]; if (!L.zi) s.zi = n[1]; }
  if (!L.det) s.det = detail(s);
  if (!L.open) { const p = OPEN[openKey(s)], q = AWAY.test(s.role) ? p.filter(z => !/大相国寺|文翰街|州桥/.test(z)) : p; s.open = any(q.length ? q : p); }
  if (clashT(s)) bad += 3;
  s.more = true; return [bad, s];
}
function drawId(cur) {
  let best = null;
  for (let i = 0; i < 600; i++) { const r = tryDraw(cur); if (!best || r[0] < best[0]) best = r; if (!best[0]) break; }
  const s = best[1]; s.free = {}; Object.keys(GROUPS).forEach(g => { if (filled(s, g) && !kept(cur, g)) s.free[g] = 1; }); s.rolled = 1; s.clash = best[0] ? 1 : 0; return s;
}
function brief(s) {
  const f = female(s), w = s.fam === '自定' ? (s.famx || '自定') : s.fam === '世家' ? s.clan : s.fam, r = s.role === '自定' ? (s.rolex || '自定') : s.role || '', kid = s.rel === '孩子' ? (f ? '女儿' : '儿子') : s.rel === '其他' ? s.relx || '' : s.rel;
  return [w + (r ? ' · ' + r : '') + (s.note ? '（' + s.note + '）' : '') + (s.rel && s.rel !== '本人' ? /^(寄居的亲戚|寡居主母|寡妇当家)$/.test(kid) ? '家，' + kid : '的' + kid : ''), [needNth(bornAs(s)) && s.nth ? s.nth + '个' + (f ? '女儿' : '儿子') : '', s.now, s.nown, wantCons(s) || wantEast(s) ? (s.cons === '嫔' && s.pin ? s.pin : s.cons) : ''].filter(Boolean).join('，')];
}
function buildForm(R, host) {
  const box = R.querySelector('.jp-id'), s = Object.assign({ sex: '', fam: '', role: '', rel: '', now: '' }, load());
  const el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const save = () => { try { W.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const sec = (n, t) => box.appendChild(el('div', 'sec', n + '　' + t));
  const own = k => { const g = groupOf(k); if (g && s.free) delete s.free[g]; locks(); }, rowsOf = {};
  const row = (label, hint, key, g) => { const r = el('div', 'fr'), h = el('div', 'fl', label); if (hint) h.appendChild(el('i', '', hint)); r.appendChild(h); if (key) r.dataset.k = key; if (g || GROUPS[key]) { const n = g || key, k = el('button', 'lk'); k.type = 'button'; k.hidden = true; k.addEventListener('click', () => { s.free = s.free || {}; if (s.free[n]) delete s.free[n]; else s.free[n] = 1; save(); locks(); }); h.prepend(k); rowsOf[n] = k; } const b = el('div', 'fb'); r.appendChild(b); r.body = b; box.appendChild(r); return r; };
  const text = (key, ph, area) => { const i = el(area ? 'textarea' : 'input', 'fi'); if (!area) i.type = 'text'; else i.rows = area; i.placeholder = ph || ''; i.value = s[key] || ''; i.setAttribute('aria-label', ph || key); i.addEventListener('input', () => { s[key] = i.value; own(key); save(); tips(); }); return i; };
  const chips = (list, key, after, off) => { const w = el('div', 'fc'); w.dataset.g = key; list.forEach(v => { const b = el('button', 'ch', v); b.type = 'button'; b.setAttribute('aria-pressed', s[key] === v); b.addEventListener('click', () => { s[key] = off && s[key] === v ? '' : v; own(key); save(); box.querySelectorAll('[data-g="' + key + '"] .ch').forEach(c => c.setAttribute('aria-pressed', c.textContent === s[key])); after && after(); tips(); }); w.appendChild(b); }); return w; };
  const pick = (key, list, none) => { const q = el('select', 'fi fs'); q.setAttribute('aria-label', none); [none].concat(list).forEach((v, i) => { const o = el('option', '', v); o.value = i ? v : ''; q.appendChild(o); }); q.value = list.includes(s[key]) ? s[key] : ''; q.addEventListener('change', () => { s[key] = q.value; own(key); save(); tips(); }); return q; };
  const head = (to, t, hint) => { if (!t) return; const h = el('span', 'fg', t); if (hint) h.appendChild(el('i', '', hint)); to.appendChild(h); };
  box.textContent = '';
  function locks() { Object.keys(rowsOf).forEach(n => { const b = rowsOf[n], on = !(s.free || {})[n]; b.hidden = !s.rolled || !filled(s, n); b.setAttribute('aria-pressed', on); b.textContent = on ? '已留住' : '留住'; b.title = on ? '再抽时不动这一项，点一下放开' : '点一下留住，再抽时不动这一项'; }); }
  box.appendChild(el('p', 'fin', '可以自己从头填，也可以先抽一个再改。填好以后点最下面的按钮，会替您发出一条消息，由此开局。填过的内容会留着，下回还在。'));
  const ri = row('已有设定', '角色卡或世界书里已经写好了您是谁，就点这个，下面不用填；再点一下取消'); ri.body.appendChild(chips(['照已有设定'], 'iuse', isync, true));
  const idStart = box.children.length;
  function isync() { const w = box.querySelector('.idw'); if (w) w.hidden = !!s.iuse; save(); tips(); }
  const dr = el('div', 'dr'), dt0 = el('div', 'dh', '随机身份'); dt0.appendChild(el('i', '', '只替您填表，不会发出去')); dr.appendChild(dt0);
  if (!SCOPES.includes(s.scope)) s.scope = SCOPES[0]; dr.appendChild(chips(SCOPES, 'scope'));
  const draw = () => { const p = R.querySelector('.jpaper'), y = p.scrollTop, k = s.scope; const n = drawId(s); n.scope = k; try { W.localStorage.setItem(KEY, JSON.stringify(n)); } catch (e) {} HOLD = n; buildForm(R, host); p.scrollTop = y; const b = box.querySelector('.db'); if (b) b.focus({ preventScroll: true }); };
  const db = el('button', 'db', s.rolled ? '再抽一个' : '抽一个身份'); db.type = 'button'; dr.appendChild(db);
  const dm = el('p', 'dm'); dm.hidden = true; dr.appendChild(dm);
  db.addEventListener('click', () => { if (NEEDS.every(g => kept(s, g))) { dm.hidden = false; dm.textContent = '每一项都填好或留住了，没有可抽的。想换人，点下面“全部重抽”。'; dx.hidden = false; return; } draw(); });
  if (s.rolled && s.name) { const c = el('div', 'dc'), b = brief(s); c.appendChild(el('b', '', s.name.trim())); c.appendChild(el('span', 'dk', [s.zi ? '字' + s.zi : '', s.sex === '自定' ? s.sexx : s.sex, s.age ? s.age + '岁' : ''].filter(Boolean).join('　'))); b.filter(Boolean).forEach(t => c.appendChild(el('p', '', t))); if (s.open) c.appendChild(el('p', 'do', s.open)); if (s.clash) c.appendChild(el('p', 'dw', '您留住的几项不大合得来，已尽量凑齐，请往下看看。')); dr.appendChild(c); dr.appendChild(el('p', 'dn', '每一项都能在下面改。您写过、改过的自动留住，再抽时不动；抽来的想留下，点那一项旁边的“留住”。')); }
  const dx = el('button', 'dl', '全部重抽'); dx.type = 'button'; dx.hidden = !s.rolled; let dsure = 0; dr.appendChild(dx);
  dx.addEventListener('click', () => { if (!dsure && Object.keys(GROUPS).some(g => kept(s, g))) { dsure = 1; dx.textContent = '留住的、亲手写的也会换掉，再点一次确认'; setTimeout(() => { dsure = 0; dx.textContent = '全部重抽'; }, 4000); return; } s.free = {}; Object.keys(GROUPS).forEach(g => s.free[g] = 1); draw(); });
  box.appendChild(dr);
  sec('一', '此人');
  row('姓名', '必填', 'name').body.appendChild(text('name', '如：常玉君'));
  row('字', '可不填；年纪到了会替您补上', '', 'zi').body.appendChild(text('zi', '如：琅言'));
  const sx = text('sexx', '请写明'), rs = row('性别', '必填', 'sex'); rs.body.appendChild(chips(['男', '女', '自定'], 'sex', rels)); rs.body.appendChild(sx);
  const ai = text('age', '如：17'); ai.inputMode = 'numeric'; ai.classList.add('fn'); row('年龄', '必填，按虚岁', 'age').body.appendChild(ai);
  const bw = el('div', 'f2'); bw.appendChild(pick('mon', MON, '月份')); bw.appendChild(pick('day', DAY, '日子')); row('生日', '农历，可不填', '', 'birth').body.appendChild(bw);
  sec('二', '门第');
  const fx = text('famx', '您的出身'), rf = row('家世', '必选', 'fam'); rf.body.appendChild(chips(Object.keys(ROLES), 'fam', () => { s.role = s.rel = s.now = s.note = s.brank = s.nth = ''; nq.value = ''; save(); roles(); })); rf.body.appendChild(fx);
  const rc = row('哪一家', '必选', 'clan'); rc.body.appendChild(chips(CLANS, 'clan', roles));
  const rr = row('家里是什么身份', '必选；说的是当家人或父母，不论您是男是女', 'role'), rl = el('div'), rx = text('rolex', '写明家里是什么身份'), nt = text('note', ''); rr.body.appendChild(rl); rr.body.appendChild(rx); const nb = el('div'); head(nb, '细写一句', '可不填，不填由AI定'); nb.appendChild(nt); rr.body.appendChild(nb);
  const rb = row('您是此身份的', '必选', 'rel'), bl = el('div'), bx = text('relx', '写明是什么人'); rb.body.appendChild(bl); rb.body.appendChild(bx);
  const ro = row('排行与手足', '说的是您自己家里；可不填，不填由AI定', '', 'ord'), ob = el('div'), ow = el('div', 'f2'), nl = el('span', 'fx', ''), nq = pick('nth', NTH, '第几个'); ow.appendChild(nl); ow.appendChild(nq); ro.body.appendChild(ob); ro.body.appendChild(ow); const sb = text('sib', '如：上有一兄，十九岁；下有两个妹妹'); ro.body.appendChild(sb);
  const rn = row('您如今', '可不选，再点一下取消', '', 'now'), nw = el('div'), nn = text('nown', '写明：官职、夫家、在哪里读书……可不填'); rn.body.appendChild(nw); rn.body.appendChild(nn);
  const rp = row('位份', '不选就随机分配', '', 'cons'), pw = el('div'); rp.body.appendChild(pw);
  { const w = el('div', 'idw'), kids = [...box.children].slice(idStart); box.insertBefore(w, kids[0] || null); kids.forEach(k => w.appendChild(k)); w.hidden = !!s.iuse; }
  sec('三', '时局');
  box.appendChild(el('p', 'fin tin', '当今天子如何、谁在掌权、今年是哪一年。世界书里已经写好了的，点“照已有设定”即可；也可以自己选，都不填就由AI定。'));
  const ru = row('已有设定', '点了就以世界书为准，下面不用填；再点一下取消'); ru.body.appendChild(chips(['照已有设定'], 'tuse', tsync, true));
  const rt = row('天子年纪', '可不选，再点一下取消', 'tst'), ta = text('tag', '几岁'); ta.inputMode = 'numeric'; ta.classList.add('fn'); rt.body.appendChild(chips(TST, 'tst', tsync, true)); rt.body.appendChild(ta);
  const tme = el('p', 'fe', ''); rt.body.appendChild(tme);
  const rw = row('谁在掌权', '可不选'), ww = el('div'); rw.body.appendChild(ww);
  const rq = row('天子为人', '可不选'), qw = el('div'); rq.body.appendChild(qw);
  const ry = row('年号与年份', '可不填', 'tera'), yw = el('div', 'f2'), te = text('tera', '年号，如：景和'), ty = text('tyr', '第几年'); ty.inputMode = 'numeric'; ty.classList.add('fn'); yw.appendChild(te); yw.appendChild(ty); ry.body.appendChild(yw);
  function tsync() {
    const me = meEmp(s), p = TPW[s.tst] || [], own0 = !!s.tuse;
    rt.hidden = ry.hidden = own0;
    if (!p.includes(s.tpw)) s.tpw = ''; if (!TAB(s.tpw).includes(s.tab)) s.tab = '';
    ww.textContent = ''; rw.hidden = own0 || !p.length; if (p.length) ww.appendChild(chips(p, 'tpw', tsync, true));
    qw.textContent = ''; rq.hidden = own0 || me; if (!me) qw.appendChild(chips(TAB(s.tpw), 'tab', null, true));
    ta.hidden = me || !s.tst; tme.hidden = !me; tme.textContent = me ? '您就是天子：年纪照您上面填的，为人由您自己来演。' : '';
    save(); tips();
  }
  sec('四', '开场');
  const lb = el('label', 'ck'), cb = el('input'), dt = text('det', '封号、官职、父母、性情、长相、过往……想到什么写什么', 5), rd = row('补充', '可不填', '', 'det'); cb.type = 'checkbox'; cb.checked = !!s.more; lb.appendChild(cb); lb.appendChild(el('span', '', '补充详细信息')); cb.addEventListener('change', () => { s.more = cb.checked; save(); sync(); }); rd.body.appendChild(lb); rd.body.appendChild(dt);
  row('开场白', '想从哪里开始；不写则由AI择一寻常时刻', '', 'open').body.appendChild(text('open', '如：上元夜，我带着女使在州桥看灯，人多走散了。', 6));
  const tip = el('div', 'ft'); box.appendChild(tip);
  const gd = el('div', 'gd'); gd.append('初来大周，官制、称谓、衣食、地理若有拿不准的，不必担心，也不用先背熟。页面上那本蓝布封面的', el('b', '', '《大周风物志》'), '，随时点开，一查便知。'); box.appendChild(gd);
  if (!['写进大周世界书', '不写，我有自己的人设世界书'].includes(s.idwb)) s.idwb = ['写进大周世界书', '不写，我有自己的人设世界书'][0];
  row('本局身份', '写进去：开局后在大周世界书里自动建一条常驻的【本局身份】，开新档自动换掉。已有自己的人设世界书，就选不写', 'idwb').body.appendChild(chips(['写进大周世界书', '不写，我有自己的人设世界书'], 'idwb', null, false));
  const go = el('button', 'go', '点击开始您在周朝的生活'); go.type = 'button'; box.appendChild(go);
  const clr = el('button', 'cl', '清空重填'); clr.type = 'button'; box.appendChild(clr);
  function sync() {
    const x = spec(s), kid = isKid(s.rel);
    sx.hidden = s.sex !== '自定'; fx.hidden = s.fam !== '自定'; rc.hidden = s.fam !== '世家'; rx.hidden = !(s.role === '自定' || s.fam === '自定');
    nb.hidden = !x || !x[4]; if (x && x[4]) nt.placeholder = x[4];
    rb.hidden = !x; bx.hidden = s.rel !== '其他'; ro.hidden = !s.rel || /^独生/.test(s.rel); ob.hidden = kid; ow.hidden = !needNth(bornAs(s)); sb.hidden = /^独生/.test(bornAs(s));
    nl.textContent = '全家' + (s.sex === '自定' && bornAs(s) === '孩子' ? '孩子' : female(s) ? '女儿' : '儿子') + '里的';
    rp.hidden = !(wantCons(s) || wantEast(s)); dt.hidden = !s.more; locks(); tsync();
  }
  function roles() {
    rl.textContent = '';
    if (!s.fam) rl.appendChild(el('p', 'fe', '先选家世，这里会列出可选的身份。'));
    else if (s.fam !== '自定') {
      groupsOf(s).forEach(g => { head(rl, g[0], g[2]); rl.appendChild(chips(g[1].map(x => x[0]), 'role', () => { s.note = nt.value = ''; s.now = ''; save(); rels(); })); });
      head(rl, '都不是'); rl.appendChild(chips(['自定'], 'role', rels));
    }
    if (!spec(s)) s.role = ''; nt.value = s.note || ''; rels();
  }
  function rels() {
    bl.textContent = ''; const g = relsOf(s);
    if (!g.some(x => x[1].includes(s.rel))) s.rel = g.length === 1 ? '本人' : '';
    ob.textContent = ''; if (!bornsOf(s).includes(s.brank)) s.brank = ''; ob.appendChild(chips(bornsOf(s), 'brank', sync, true));
    g.forEach(x => { head(bl, x[0], x[2]); bl.appendChild(chips(x[1], 'rel', nows)); });
    nows();
  }
  function nows() {
    nw.textContent = ''; const o = nowsOf(s); if (!o.includes(s.now)) s.now = '';
    rn.hidden = !o.length; if (o.length) nw.appendChild(chips(o, 'now', ranks, true)); ranks();
  }
  function ranks() {
    pw.textContent = '';
    if (wantCons(s)) { pw.appendChild(chips(CONS, 'cons', ranks, true)); if (s.cons === '嫔') { const d = el('div', 'f2 sub'); d.appendChild(el('span', 'fx', '十七号里的')); d.appendChild(pick('pin', PIN, '随机一号')); pw.appendChild(d); } }
    else if (wantEast(s)) pw.appendChild(chips((s.now === '入东宫' ? ['太子妃'] : []).concat(EAST), 'cons', null, true));
    save(); sync(); tips();
  }
  function tips() {
    if (s.iuse) { tip.textContent = ''; const tc = clashT(s); if (tc) tip.appendChild(el('p', '', tc)); return; }
    const t = [], a = +s.age, n = (s.name || '').trim(), x = spec(s) || [], me = s.rel === '本人', bl2 = blood(s.rel);
    if (me && x[3] && a && a < x[3]) t.push('“' + s.role + '”通常要' + x[3] + '岁往上。' + a + '岁也能开局，只是旁人会当作奇事。');
    if (me && (x[2] === 'm' && s.sex === '女' || x[2] === 'f' && s.sex === '男')) t.push('“' + s.role + '”此间只有' + (x[2] === 'm' ? '男子' : '女子') + '。若是乔装或另有缘故，请在补充里写明；若想做其家人，请改选“您是此身份的”。');
    if (s.fam === '宗室' && n && bl2 && !(x[1] === 'S' && !me)) { if (kinM(s)) { if (n[0] === '赵') t.push('公主、宗女的孩子随父姓。同姓不婚，父亲一般不会也姓赵。'); } else if (n[0] !== '赵') t.push('宗室都姓赵，您填的名字不是赵姓。'); }
    if (s.fam === '世家' && s.clan && n && bl2 && n[0] !== s.clan[2]) t.push('您选了' + s.clan + '，名字却不姓' + s.clan[2] + '。');
    if (s.clan === '清河崔氏' && s.fam === '世家' && /^庶|妾室/.test(s.rel || '')) t.push('崔氏男子四十无子才许纳妾，庶出和妾室都极少见，最好在补充里写写来历。');
    if (/^庶长/.test(s.rel || '')) t.push('庶长是全家第一个，比嫡出的还大。若上面有嫡出的，请改选“庶子”或“庶女”，再填排行。');
    if (needNth(bornAs(s)) && !s.nth) t.push('排第一的请选“长男”“长女”或“嫡长”“庶长”，这里只填第二个往后。');
    const tc = clashT(s); if (tc) t.push(tc);
    tip.textContent = ''; t.forEach(y => tip.appendChild(el('p', '', y)));
  }
  if (!box.dataset.w) { box.dataset.w = 1; ['input', 'click'].forEach(n => box.addEventListener(n, e => { const r = e.target.closest('.fr.bad'); if (r && e.target.matches('input,textarea,.ch')) { r.classList.remove('bad'); const m = r.querySelector('.er'); if (m) m.remove(); } })); }
  let armed = false;
  go.addEventListener('click', () => {
    R.querySelectorAll('.fr.bad').forEach(x => { x.classList.remove('bad'); const m = x.querySelector('.er'); if (m) m.remove(); });
    const bad = []; const a = Number(String(s.age || '').trim());
    if (s.iuse) {} else {
    if (!(s.name || '').trim()) bad.push(['name', '请填姓名']);
    if (!s.sex || s.sex === '自定' && !(s.sexx || '').trim()) bad.push(['sex', '请选性别，选自定要写明']);
    if (!Number.isInteger(a) || a < 1 || a > 120) bad.push(['age', '请填1到120之间的数字']);
    if (!s.fam || s.fam === '自定' && !(s.famx || '').trim()) bad.push(['fam', '请选家世，选自定要写明']);
    else if (s.fam === '世家' && !s.clan) bad.push(['clan', '请选是哪一家']);
    if (s.fam === '自定' || s.role === '自定' ? !(s.rolex || '').trim() : !s.role) bad.push(['role', '请选家里的身份，选自定要写明']);
    else if (!s.rel || s.rel === '其他' && !(s.relx || '').trim()) bad.push(['rel', '请选您是此身份的什么人，选其他要写明']);
    }
    const tg = String(s.tag || '').trim(), yy = String(s.tyr || '').trim();
    if (!s.tuse && s.tst && tg && !meEmp(s) && !tAge(s)) bad.push(['tst', '天子年纪请填数字，或者空着']);
    if (!s.tuse && yy && !(Number.isInteger(Number(yy)) && +yy > 0 && +yy < 100)) bad.push(['tera', '第几年请填1到99的数字，或者空着']);
    if (bad.length) { bad.forEach(b => { const r = box.querySelector('[data-k="' + b[0] + '"]'); r.classList.add('bad'); r.appendChild(el('p', 'er', b[1])); }); const p = R.querySelector('.jpaper'), f = box.querySelector('.bad'); p.scrollTo({ top: p.scrollTop + f.getBoundingClientRect().top - p.getBoundingClientRect().top - 60, behavior: 'smooth' }); return; }
    const ctx = W.SillyTavern.getContext(), inp = D.querySelector('#send_textarea'), btn = D.querySelector('#send_but');
    const tell = (k, m) => { try { W.toastr[k](m, '承平卷轴'); } catch (e) {} };
    if (!inp || !btn) return tell('error', '找不到酒馆的输入框，没能发出');
    if (D.body.dataset.generating) return tell('info', 'AI正在回复，等它写完再点');
    if (inp.value.trim()) return tell('info', '输入框里还有没发出去的字，先发掉或清空');
    if (ctx.chat.length > 1 && !armed) { armed = true; go.textContent = '这个聊天已经开局了，再点一次仍会发出'; setTimeout(() => { armed = false; go.textContent = '点击开始您在周朝的生活'; }, 5000); return; }
    armed = false; const msg = compose(s);
    inp.value = msg; inp.dispatchEvent(new W.Event('input', { bubbles: true })); btn.click(); pinId(s.idwb === '不写，我有自己的人设世界书' ? '' : msg);
    setTimeout(() => { if (inp.value.trim() === msg) tell('info', '内容已放进输入框，请手动点一下发送'); }, 1500);
  });
  let sure = 0; clr.addEventListener('click', () => { if (!sure) { sure = 1; clr.textContent = '再点一次就清空'; setTimeout(() => { sure = 0; clr.textContent = '清空重填'; }, 4000); return; } try { W.localStorage.removeItem(KEY); W.localStorage.removeItem(OLD); } catch (e) {} buildForm(R, host); });
  roles();
}
// 本局身份：开局发出后写进大周世界书，做成常驻（蓝灯）条目；每个聊天各记各的，换聊天、开新档自动换
const IDC = '【本局身份】卷轴自动写入，开新档自动更换', MKEY = 'dz_identity';
const TH = n => typeof window[n] === 'function' ? window[n] : W.TavernHelper && typeof W.TavernHelper[n] === 'function' ? W.TavernHelper[n] : null;
const stx = () => { try { return W.SillyTavern.getContext(); } catch (e) { return null; } };
const idText = msg => msg.split('\n\n【开场】')[0].replace(/^【开局设定】/, '【本局身份】') + '\n以上是本局玩家的身份设定，全程以此为准，不得改动。';
async function bookName() {
  const pick = a => (a || []).find(n => /大周世界书/.test(n));
  try { const f = TH('getCharLorebooks'); if (f) { const b = await f(); const p = pick([b.primary, ...(b.additional || [])].filter(Boolean)); if (p) return p; } } catch (e) {}
  try { const f = TH('getLorebooks'); if (f) { const p = pick(await f()); if (p) return p; } } catch (e) {}
  try { const x = stx(), ch = x.characters && x.characters[x.characterId], w = ch && ch.data && ch.data.extensions && ch.data.extensions.world; if (w) return w; } catch (e) {}
  return '';
}
async function writeId(text) {
  const name = await bookName(); if (!name) return false;
  const on = !!text, body = text || '（新档，还没有从卷轴填写身份）';
  const gE = TH('getLorebookEntries'), sE = TH('setLorebookEntries'), cE = TH('createLorebookEntries');
  if (gE && sE && cE) {
    const e = (await gE(name)).find(x => x.comment === IDC), patch = { comment: IDC, content: body, enabled: on, type: 'constant', position: 'after_character_definition', order: 5 };
    if (e) { if (e.content !== body || e.enabled !== on) await sE(name, [Object.assign({ uid: e.uid }, patch)]); } else if (on) await cE(name, [Object.assign({ keys: [] }, patch)]);
    return true;
  }
  const x = stx(); if (!x || !x.loadWorldInfo || !x.saveWorldInfo) return false;
  const d = await x.loadWorldInfo(name); if (!d || !d.entries) return false;
  const arr = Object.values(d.entries); let e = arr.find(y => y.comment === IDC);
  if (!e) { if (!on) return true; const uid = arr.reduce((m, y) => Math.max(m, +y.uid || 0), -1) + 1; e = JSON.parse(JSON.stringify(arr[0] || {})); Object.assign(e, { uid, key: [], keysecondary: [], displayIndex: uid }); d.entries[uid] = e; }
  else if (e.content === body && !e.disable === on) return true;
  Object.assign(e, { comment: IDC, content: body, constant: true, selective: false, disable: !on, position: 1, order: 5 });
  await x.saveWorldInfo(name, d, true); return true;
}
let lastId = null, idBusy = false;
const curId = () => { const x = stx(); return x && x.chatMetadata && x.chatMetadata[MKEY] || ''; };
async function syncId() {
  if (idBusy) return; const t = curId(); if (t === lastId) return; idBusy = true;
  try { if (await writeId(t)) lastId = t; else if (t) say('warning', '没找到名字里带“大周世界书”的世界书，本局身份没能写进去'); } catch (e) { console.error('[承平卷轴] 写世界书出错', e); }
  idBusy = false;
}
async function pinId(msg) {
  const x = stx(); try { x.chatMetadata[MKEY] = msg ? idText(msg) : ''; if (x.saveMetadata) await x.saveMetadata(); } catch (e) { console.error('[承平卷轴] 记本局身份出错', e); }
  lastId = null; await syncId(); if (lastId === curId() && lastId) say('success', '本局身份已写进大周世界书');
}
const onChat = () => { lastId = null; setTimeout(syncId, 600); };
try { const x = stx(); x.eventSource.on(x.event_types.CHAT_CHANGED, onChat); } catch (e) {}
setTimeout(syncId, 800);
// 状态栏：把 03、04、05 三条正则画出的文字排成小卡；脚本没开时仍是普通文字
const BAR_CSS = `
.zsb{white-space:normal;font-family:'Songti SC','STSong','Noto Serif SC','SimSun',serif;color:#33240f;font-size:15px;line-height:1.75;text-shadow:none;}
.zsb .zb-card{padding:12px 0;}.zsb .zb-card+.zb-card{border-top:1px solid #cdb98c;}
.zsb .zb-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;margin-bottom:7px;}
.zsb .zb-name{font-size:19px;font-weight:700;letter-spacing:1px;color:#8b3a2b !important;}
.zsb .zb-sub{color:#5d4c34 !important;font-size:14px;}
.zsb .zb-row{display:flex;gap:14px;padding:3px 0;}
.zsb .zb-k{flex:0 0 44px;color:#8b3a2b !important;font-weight:700;}
.zsb .zb-v{flex:1;min-width:0;overflow-wrap:anywhere;}
.zsb .zb-tags{display:flex;flex-wrap:wrap;gap:6px;}
.zsb .zb-tag{padding:1px 9px;border:1px solid #cdb98c;border-radius:2px;background:#fbf5e6;font-size:14px;}
.zsb .zb-fav{display:flex;align-items:center;gap:10px;}
.zsb .zb-line{flex:1;max-width:240px;height:7px;border-radius:4px;background:#dcc99c;overflow:hidden;}
.zsb .zb-fill{display:block;height:100%;background:#8b3a2b;}.zsb .zb-neg{background:#34475a;}
.zsb .zb-why{font-size:13.5px;color:#5d4c34 !important;}
.zsb .zb-cat{font-weight:700;color:#8b3a2b !important;letter-spacing:1px;}
@media (max-width:480px){.zsb .zb-row{gap:10px;}}`;
function barLines(body) {
  const t = D.createElement('div');
  t.innerHTML = body.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n');
  return t.textContent.split('\n').map(x => x.trim()).filter(Boolean);
}
const be = (c, x, t) => { const e = D.createElement(t || 'div'); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
function barRow(k, v) { const r = be('zb-row'); r.appendChild(be('zb-k', k)); const c = be('zb-v'); if (typeof v === 'string') c.textContent = v; else c.appendChild(v); r.appendChild(c); return r; }
// 按顿号、分号切开，括号里的不切
function cut(s, seps) { const o = []; let d = 0, b = ''; for (const c of s) { if ('（(“「'.includes(c)) d++; if ('）)”」'.includes(c)) d = Math.max(0, d - 1); if (!d && seps.includes(c)) { if (b.trim()) o.push(b.trim()); b = ''; } else b += c; } if (b.trim()) o.push(b.trim()); return o; }
function favour(v) {
  const m = v.match(/^([+-]?\d+(?:\.\d+)?)\s*(.*)$/); if (!m) return be('', v);
  const n = Number(m[1]), ps = (m[2].match(/（[^（）]*(?:（[^（）]*）[^（）]*)*）/g) || []).map(x => x.slice(1, -1)), w = be(), f = be('zb-fav'), l = be('zb-line'), i = be('zb-fill' + (n < 0 ? ' zb-neg' : ''), null, 'i');
  i.style.width = Math.min(100, Math.abs(n)) + '%'; l.appendChild(i);
  f.appendChild(be('', m[1] + (ps[0] ? '　' + ps[0] : ''), 'span')); f.appendChild(l); w.appendChild(f);
  const why = ps.slice(1).join('，') || (ps.length ? '' : m[2]); if (why) w.appendChild(be('zb-why', '本轮：' + why)); return w;
}
function person(lines) {
  const c = be('zb-card'), kv = []; lines.forEach(l => { const m = l.match(/^([^：:]{1,6})[：:]\s*(.*)$/); if (m) kv.push([m[1].trim(), m[2].trim()]); else if (kv.length) kv[kv.length - 1][1] += (kv[kv.length - 1][1] ? '\n' : '') + l; else kv.push(['', l]); });
  const get = k => { const x = kv.find(y => y[0] === k); return x ? x[1] : ''; };
  if (get('名讳')) { const t = be('zb-top'); t.appendChild(be('zb-name', get('名讳'), 'span')); t.appendChild(be('zb-sub', [get('年龄'), get('身份')].filter(Boolean).join('　'), 'span')); c.appendChild(t); }
  kv.forEach(([k, v]) => {
    if (get('名讳') && ['名讳', '年龄', '身份'].includes(k) || !v) return;
    if (k === '好感度') return c.appendChild(barRow('好感', favour(v)));
    const parts = k === '人际' ? cut(v, '、；') : k === '挂心' ? cut(v, '；') : [];
    if (parts.length > 1 || k === '人际') { const g = be('zb-tags'); parts.forEach(x => g.appendChild(be('zb-tag', x, 'span'))); return c.appendChild(barRow(k, g)); }
    c.appendChild(barRow(k, v));
  });
  return c;
}
function dressBar(body) {
  const box = body.closest('details'), L = barLines(body), w = be('zsb'); if (!L.length) return;
  if (/news/.test(box.className)) { let c = null; L.forEach(l => { const m = l.match(/^【(.+?)】\s*(.*)$/); if (m) { c = be('zb-card'); c.appendChild(be('zb-cat', m[1])); w.appendChild(c); if (m[2]) c.appendChild(be('', m[2])); } else { if (!c) { c = be('zb-card'); w.appendChild(c); } c.appendChild(be('', l)); } }); }
  else { const g = [[]]; L.forEach(l => /^[—\-－─]{2,}$/.test(l) ? g.push([]) : /^名讳[：:]/.test(l) && g[g.length - 1].length ? g.push([l]) : g[g.length - 1].push(l)); g.filter(x => x.length).forEach(x => w.appendChild(x.length === 1 && !/[：:]/.test(x[0]) ? be('zb-card', x[0]) : person(x))); }
  body.textContent = ''; body.appendChild(w); body.setAttribute('data-zsb', '1');
}
function bars() {
  const busy = D.body.dataset.generating, last = D.querySelector('#chat .mes:last-of-type') || [...D.querySelectorAll('#chat .mes')].pop();
  D.querySelectorAll('#chat .mes_text details .custom-bar-body:not([data-zsb])').forEach(b => { if (busy && last && last.contains(b)) return; try { dressBar(b); } catch (e) { b.setAttribute('data-zsb', 'x'); console.error('[承平卷轴]', e); } });
}
(() => { const o = D.getElementById('zsjz-bar-css'); if (o) o.remove(); const c = D.createElement('style'); c.id = 'zsjz-bar-css'; c.textContent = BAR_CSS; D.head.appendChild(c); })();

function paint(box, force) {
  if (!force && box.querySelector('[data-zsjz]')) return;
  const ctx = W.SillyTavern.getContext(), id = Number(box.getAttribute('mesid')), msg = ctx.chat[id];
  const m = msg && typeof msg.mes === 'string' && msg.mes.match(RE);
  const text = box.querySelector('.mes_text');
  if (!m || !text || text.querySelector('textarea') || D.querySelector('#curEditTextarea')) return;
  if (!force && text.querySelector('[data-zsjz]')) return;
  const raw = msg.mes.replace(RE, () => '\n\n<div class="zsjz-slot"></div>\n\n').replace(RY, '');
  let html;
  try { html = formatAsDisplayedMessage(raw, { message_id: id }); } catch (e) { html = null; }
  if (typeof html !== 'string') html = ctx.messageFormatting(raw, msg.name, !!msg.is_system, !!msg.is_user, id);
  text.innerHTML = html;
  let slot = text.querySelector('.custom-zsjz-slot, .zsjz-slot');
  const host = D.createElement('div');
  host.setAttribute('data-zsjz', '1');
  if (slot) slot.replaceWith(host); else text.prepend(host);
  const R = host.attachShadow({ mode: 'open' });
  const sub = D.createElement('i'); sub.textContent = m[1].trim();
  R.innerHTML = '<style>' + CSS + '</style>' + HTML.replace('$1', () => sub.innerHTML);
  wire(R, host);
  const foot = R.querySelector('.jbot');
  buildForm(R, host);
  done++;
}
let done = 0, told = '';
function say(kind, t) { if (told === t) return; told = t; console.info('[承平卷轴]', t); try { W.toastr[kind](t, '承平卷轴'); } catch (e) {} }
function all(force) {
  D.querySelectorAll('#chat .mes[mesid]').forEach(b => { try { paint(b, force); } catch (e) { console.error('[承平卷轴]', e); say('error', '画卷轴时出错：' + (e && e.message || e)); } });
  bars();
}
let timer = 0;
const watch = new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(() => all(false), 200); });
const chat = D.querySelector('#chat');
if (chat) watch.observe(chat, { childList: true, subtree: true });
watch.observe(D.body, { attributes: true, attributeFilter: ['data-generating'] });
all(true);
if (done) say('success', '已启动，卷轴画好了'); else if (!told) say('info', '已启动，当前聊天里还没找到 <chengping> 段'.replace(/</g, '＜').replace(/>/g, '＞'));
const beat = setInterval(() => all(false), 5000);
window.addEventListener('pagehide', () => { clearTimeout(timer); clearInterval(beat); watch.disconnect(); try { const x = stx(); x.eventSource.removeListener(x.event_types.CHAT_CHANGED, onChat); } catch (e) {} });
