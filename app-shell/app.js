const demo = [
  {
    name: "周妍",
    title: "产品负责人",
    city: "杭州",
    s: 0,
    offer:
      "我们有一款面向小团队的 AI 工具，想找能独立做用户访谈和转化的增长运营。",
    need: "增长运营 · 全职",
    tags: ["用户增长", "远程办公", "20–28K"],
    key: /增长|运营|访谈|社群|转化|产品/,
    trait: "远程",
    ask: "你最希望我在入职的第一个月解决哪个增长问题？",
    gap: "试用期的考核方式",
    reply: "我们想先弄清楚新用户为什么没有留下来。你通常会怎样做第一轮访谈？",
  },
  {
    name: "林远",
    title: "AI 产品创始人",
    city: "上海",
    s: 1,
    offer:
      "做了一款 AI 访谈工具，已有可用原型。想找一位擅长用户增长的搭档，先远程试两周。",
    need: "找增长合伙人",
    tags: ["AI 应用", "远程协作", "每周 8 小时"],
    key: /运营|用户|访谈|增长|推广|转化|市场|社群/,
    trait: "远程",
    ask: "我想了解一下你的 AI 访谈工具。能先看个演示，一起定两周的试做目标吗？",
    gap: "试做期间的费用和成果归属",
    reply:
      "当然。原型能把访谈自动整理成用户需求。我们可以先约 20 分钟看演示，你周三晚上方便吗？",
  },
  {
    name: "小满",
    title: "周末徒步爱好者",
    city: "上海",
    s: 2,
    offer:
      "喜欢摄影、徒步和逛独立书店。期待一段认真、稳定的关系，愿意从聊彼此的日常开始。",
    need: "期待稳定关系",
    tags: ["摄影", "徒步", "慢生活"],
    key: /徒步|摄影|书|散步|慢生活|稳定|户外/,
    trait: "上海",
    ask: "你最近走过哪条特别喜欢的徒步路线？",
    gap: "彼此习惯的联系频率",
    reply: "最近沿着苏州河走了一段，傍晚很好看。你更喜欢城市散步还是山里徒步？",
  },
  {
    name: "顾辰",
    title: "技术负责人",
    city: "上海",
    s: 0,
    offer:
      "我们在搭建一支线下协作的产品小队，招聘能从前端到接口独立交付的工程师。",
    need: "全栈工程师 · 全职",
    tags: ["全栈开发", "上海坐班", "25–35K"],
    key: /开发|编程|技术|前端|工程|后端|代码|全栈/,
    trait: "线下",
    ask: "这个岗位第一阶段需要交付什么？",
    gap: "到岗日期和技术栈",
    reply: "首月主要做一个可用的移动端原型。你之前用什么技术做过类似的项目？",
  },
  {
    name: "沈知夏",
    title: "独立产品设计师",
    city: "杭州",
    s: 1,
    offer:
      "手上有一组独立创作者客户，希望与技术搭档一起做内容工具，每周在杭州碰一次面。",
    need: "找技术合伙人",
    tags: ["产品设计", "线下协作", "创作工具"],
    key: /开发|代码|编程|前端|技术|程序|工程|后端/,
    trait: "线下",
    ask: "现有创作者最常重复的工作是哪一步？可以一起定一个最小原型吗？",
    gap: "线下面谈的时间与分工",
    reply: "他们最想省下多平台排版的时间。要不要先各自带一个参考产品聊聊？",
  },
  {
    name: "阿禾",
    title: "下班后去听现场",
    city: "杭州",
    s: 2,
    offer:
      "喜欢做饭、跑步和小型音乐现场。希望认真交往，也希望彼此保留独处的时间。",
    need: "先从朋友做起",
    tags: ["音乐", "跑步", "烹饪"],
    key: /音乐|演出|做饭|烹饪|跑步|运动|独处/,
    trait: "杭州",
    ask: "你最近听到过让你印象深刻的现场吗？",
    gap: "长期生活的城市",
    reply: "上周听了一场小型爵士乐演出。你平常听什么类型的音乐？",
  },
];
const examples = [
  "我做了 5 年用户增长，独立运营过一个付费社群，想找一份能远程办公的增长工作。",
  "我做了 5 年运营，拿到过前 100 位付费用户。想找有 AI 原型的技术搭档，每周能投入 8 小时，先远程试两周。",
  "我在上海，喜欢周末徒步和拍照，想认识认真交往、也尊重彼此生活节奏的人。",
];
const fields = ["求职方向", "合作目标", "关系期待"],
  initial = () => ({
    profile: { name: "小舟", intro: "" },
    cards: [null, null, null],
    favorites: [],
    threads: {},
    blocked: [],
    reports: [],
    last: 1,
  });
const key = "connect:v2";
let data;
try {
  data = JSON.parse(localStorage.getItem(key)) || initial();
} catch {
  data = initial();
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    toast("当前浏览器不允许存储，刷新后会丢失改动");
  }
}
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        x
      ],
  );
const button = (text, action, cls = "primary") =>
  `<button class="${cls}" onclick="${action}">${text}</button>`;
const title = (t, more = "") =>
  `<div class="between page"><h1>${t}</h1>${more}</div>`;
const field = (title, name, value, ph = "", rows = 0, n = 150) =>
  `<label class="field">${title}${rows ? `<textarea id="${name}" maxlength="${n}" placeholder="${ph}" rows="${rows}">${esc(value)}</textarea>` : `<input id="${name}" maxlength="${n}" placeholder="${ph}" value="${esc(value)}">`}</label>`;
const val = (id) => $("#" + id).value.trim();
const badge = (s) =>
  `<span class="badge" style="color:${colors[s]};background:${colors[s]}11">${scenes[s]}</span>`;
function avatar(i, size = 54) {
  const female = [0, 2, 4].includes(i),
    dark = [
      "#3c2a35",
      "#1b243d",
      "#4a3040",
      "#211f34",
      "#402735",
      "#382a26",
      "#26375e",
    ][i],
    shirt = [
      "#f98f72",
      "#4155be",
      "#fff5e6",
      "#253452",
      "#8657bf",
      "#3a836f",
      "#476bf3",
    ][i],
    bg = [
      "#ffe1c8",
      "#c9deff",
      "#ffdbe4",
      "#dce2ff",
      "#e5d5ff",
      "#cff2e8",
      "#d4ecff",
    ][i];
  return `<svg class="portrait" width="${size}" height="${size}" viewBox="0 0 80 80" style="background:${bg};border-radius:50%;flex:none" aria-hidden="true"><g fill="${dark}">${female ? '<path d="M14 60c4-15-5-37 12-46 16-11 35 0 36 17 0 17 6 24 6 29q-27 10-54 0"/>' : ""}</g><path fill="${shirt}" d="M8 84c3-34 60-34 64 0"/><path fill="#ffbd93" d="M33 47v14q8 8 15-1V45"/><path fill="#e39272" d="M33 51v5q9 6 15-2v-5"/><g fill="#ffcfaa"><ellipse cx="23" cy="37" rx="5" ry="6"/><ellipse cx="57" cy="37" rx="5" ry="6"/><rect x="22" y="16" rx="18" width="36" height="39"/></g><path fill="${dark}" d="${female ? "M19 40C10 4 65-5 60 40Q50 33 45 21Q35 32 22 33Z" : i === 5 ? "M22 36c-12-13-2-16 0-20 20-15 40-1 38 13l-4 6-6-11-19 3-6-2Z" : "M21 39c-8-17-4-21 1-22 6-12 21-12 28-7 13 2 14 12 7 27l-4-14c-8 5-17 5-28 4Z"}"/><g fill="#2b2232"><ellipse cx="33" cy="36" rx="1.65" ry="2.1"/><ellipse cx="49" cy="36" rx="1.65" ry="2.1"/></g><g stroke="#46405a" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M37 45q4 4 8-1"/>${[1, 4, 6].includes(i) ? '<circle cx="32" cy="36" r="6.6"/><circle cx="50" cy="36" r="6.6"/><path d="M39 35h4M25 34l-4-2M56 34l3-2"/>' : ""}</g><path fill="#ffffffba" d="m29 60 11 6 12-6-12 13Z"/></svg>`;
}
let tip,
  rec = null,
  tab = 0,
  filter = -1,
  entryDraft = null,
  onlySaved = false;
function toast(msg) {
  clearTimeout(tip);
  $("#toast")?.remove();
  let el = document.createElement("div");
  el.id = "toast";
  el.textContent = msg;
  $(".screen").append(el);
  tip = setTimeout(() => el.remove(), 2600);
}
function stopRec() {
  if (rec) {
    rec.onend = rec.onerror = rec.onresult = null;
    rec.abort();
    rec = null;
  }
}
function closePanel() {
  layer.innerHTML = "";
  layer.className = "";
}
function sheet(html) {
  layer.className = "open";
  layer.innerHTML = `<button aria-label="关闭" class="scrim" onclick="closePanel()"></button><section class="sheet"><div class="handle"></div>${html}</section>`;
}
function render(html, sub = false) {
  clearTimeout(tip);
  document.querySelector("#toast")?.remove();
  stopRec();
  closePanel();
  nav.hidden = sub;
  view.innerHTML = html;
  view.scrollTop = 0;
  view.className = sub ? "sub" : "";
  tabs(tab);
}
const blocked = (i) => data.blocked.includes(i);
function allowed(i) {
  const p = demo[i],
    c = data.cards[p.s];
  return (
    !blocked(i) &&
    (!c || (c.active && (c.hard === "不限" || p.trait === c.hard)))
  );
}
function evidence(i) {
  const p = demo[i],
    c = data.cards[p.s];
  return c && p.key.test(c.about + " " + c.more);
}
function results(s = -1) {
  return [1, 0, 2, 4, 3, 5]
    .filter((i) => allowed(i) && (s < 0 || demo[i].s === s))
    .sort(
      (a, b) =>
        +!!evidence(b) - +!!evidence(a) ||
        +!!data.cards[demo[b].s] - +!!data.cards[demo[a].s],
    );
}
function person(i) {
  const p = demo[i];
  return `<div class="row">${avatar(i)}<div class="grow"><b class="name">${p.name}</b><small>${p.title} · ${p.city}</small></div>${badge(p.s)}</div>`;
}
function card(i) {
  const p = demo[i],
    c = data.cards[p.s];
  return `<button class="card person" onclick="detail(${i})">${person(i)}<div class="taglist">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><div class="match">${icon("sparkles", 16)}<span>${evidence(i) ? "你的经历与对方期待有交集，看看双方的条件是否合适。" : p.offer}</span>${icon("chevron-right", 15)}</div></button>`;
}
function empty(t, action = "go(3)", btn = "管理需求") {
  return `<div class="card blank">${icon("compass", 32, "#6584ef")}<p>${t}</p>${button(btn, action, "secondary")}</div>`;
}
function go(n) {
  tab = n;
  if (n === 0) home();
  if (n === 1) discover();
  if (n === 2) messages();
  if (n === 3) profile();
}
function home() {
  let choice = results(data.last)[0] ?? results()[0];
  render(
    topbar() +
      hero() +
      modes() +
      `<div class="between"><h2>为你推荐</h2>${button("查看全部 " + icon("chevron-right", 14), "discover(-1)", "muted")}</div>` +
      (choice == null
        ? empty("当前没有符合条件的人。你可以检查已暂停的需求。")
        : card(choice)),
  );
}
function discover(s = filter, saved = false) {
  tab = 1;
  filter = s;
  onlySaved = saved;
  let ids = results(s).filter((i) => !saved || data.favorites.includes(i));
  render(
    title(
      saved ? "我的收藏" : "发现",
      button(
        icon("bookmark", 21) + " " + (saved ? "全部" : "收藏"),
        `discover(-1,${!saved})`,
        "smallbtn",
      ),
    ) +
      `<div class="filters">${["全部", ...scenes].map((x, i) => button(x, `discover(${i - 1},${saved})`, s === i - 1 ? "picked" : "")).join("")}</div>` +
      `<div class="between"><small>${saved ? "已收藏" : s >= 0 && data.cards[s] ? "依据当前需求筛选" : "体验推荐 · 模拟资料"} · ${ids.length} 人</small>${button(icon("sliders-horizontal", 15) + " 调整需求", s < 0 ? "go(3)" : `begin(${s})`, "link")}</div>` +
      (ids.length
        ? ids.map(card).join("")
        : empty(
            saved
              ? "还没有可显示的收藏。"
              : "没有符合当前条件的人，已保留你的筛选条件。",
            saved ? "discover(-1)" : "go(3)",
            saved ? "查看全部" : "管理需求",
          )),
  );
}
function restore() {
  tab === 1 ? discover(filter, onlySaved) : go(tab);
}
function favorite(i) {
  data.favorites = data.favorites.includes(i)
    ? data.favorites.filter((x) => x !== i)
    : [...data.favorites, i];
  save();
  detail(i);
}
function detail(i) {
  const p = demo[i],
    c = data.cards[p.s],
    saved = data.favorites.includes(i);
  const good = evidence(i);
  const what = c
    ? `你希望「${esc(c.want)}」。${p.name}提供的条件包括${p.tags.join("、")}。${c.hard !== "不限" ? "符合你选定的必要条件。" : "具体方式可以进一步商量。"}`
    : p.offer;
  const why = c
    ? `${p.name}的期待是「${p.need}」。${good ? "你写到「" + esc((c.about + " " + c.more).match(p.key)[0]) + "」，可以从这段经历聊起。" : "你还没有写到直接相关的经历或兴趣，需要彼此确认。"}`
    : `${p.name}的期待是「${p.need}」。补全你的需求后，可以对照双方的期待。`;
  render(
    `<div class="between">${header("推荐详情", "restore()")}<div class="row">${button(icon("bookmark", 22), `favorite(${i})`, saved ? "fav active" : "")}${button(icon("ellipsis"), `options(${i})`, "menu")}</div></div>
 <div class="card">${person(i)}<p>${p.offer}</p><small>演示人物 · ${p.tags.join(" / ")}</small></div>
 <h2>${icon("sparkles", 21, "#476aff")} 双向匹配理由</h2>
 <div class="card reasons"><b>对方能带给你什么</b><p>${what}</p><b>你能为对方带来什么</b><p>${why}</p><b>还需要确认</b><p>${p.gap}</p></div>
 <div class="actions">${button(data.threads[i] ? (data.threads[i].pending ? "查看邀请" : "进入对话") : !c ? "完善需求，发起邀请" : "发出连接邀请", data.threads[i] ? `thread(${i})` : !c ? `begin(${p.s},false,${i})` : `invite(${i})`)}</div>`,
    true,
  );
}

const hardOpts = [
  ["不限", "远程", "线下"],
  ["不限", "远程", "线下"],
  ["不限", "上海", "杭州"],
];
function begin(s, voice = false, target = null) {
  const old = data.cards[s];
  entryDraft = {
    s,
    target,
    about: old?.about || "",
    more: old?.more || "",
    hard: old?.hard || "不限",
    want: old?.want || "",
    name: old?.name || (s === 2 ? "清风" : data.profile.name),
    age: old?.age || false,
  };
  intro(voice);
}
function intro(voice = false) {
  const s = entryDraft.s;
  render(
    header(scenes[s], "restore()") +
      steps(1) +
      `<h1>先说说你自己</h1><p class="muted">${["做过什么项目？你期待下一份工作是什么样的？", "擅长什么、想做什么项目？希望搭档补上哪一部分？", "你平时喜欢做什么？期待怎样的相处方式？"][s]}</p>
 <div class="card inputcard"><textarea id="about" maxlength="380" rows="5" placeholder="${examples[s]}" oninput="entryDraft.about=this.value">${esc(entryDraft.about)}</textarea><div class="between">${button(icon("mic", 18) + " 语音输入", 'speech("about")', "link mic")}${button("带入示例", "useExample()", "smallbtn")}</div></div>
 <div id="voiceTip" class="muted"></div>${s === 2 ? `<label class="adult"><input type="checkbox" id="adult" ${entryDraft.age ? "checked" : ""}>我已满 18 岁，使用独立昵称与资料</label>` : ""}
 <div class="notice">${icon("lock-keyhole", 16)}<span>仅用于${scenes[s]}，不会出现在其他场景。演示使用本地规则整理，请勿填写敏感信息。</span></div>
 ${button("下一步，整理信息 " + icon("arrow-right", 18), "ask()")}`,
    true,
  );
  if (voice) speech("about");
}
const steps = (n) =>
  `<div class="steps">${["介绍自己", "补充细节", "确认名片"].map((t, i) => `<span class="${i < n ? "done" : ""}">${i + 1} ${t}</span>`).join("")}</div>`;
function useExample() {
  entryDraft.about = $("#about").value = examples[entryDraft.s];
  entryDraft.more = entryDraft.want = "";
  entryDraft.hard = "不限";
}
function speech(id) {
  const status = $("#voiceTip"),
    b = $(".mic"),
    t = $("#" + id);
  if (rec) {
    rec.stop();
    return;
  }
  const Type = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Type || !window.isSecureContext) {
    status.textContent =
      "这里不能直接打开麦克风。请点输入框，用手机键盘的听写键说话，或带入示例。";
    t.focus();
    return;
  }
  try {
    let r = (rec = new Type());
    r.lang = "zh-CN";
    r.interimResults = true;
    r.continuous = false;
    let value = t.value;
    b.innerHTML = icon("audio-lines", 18) + " 停止录音";
    status.textContent = "正在听… 语音由浏览器的识别服务处理。";
    r.onresult = (e) => {
      t.value = (
        value + Array.from(e.results, (a) => a[0].transcript).join("")
      ).slice(0, t.maxLength);
      t.dispatchEvent(new Event("input"));
      status.textContent = "文字可手动修改。";
    };
    r.onerror = () =>
      (status.textContent =
        "没有识别到语音。请检查麦克风权限，或改用键盘听写。");
    r.onend = () => {
      rec = null;
      b.innerHTML = icon("mic", 18) + " 语音输入";
      if (status.textContent.startsWith("正在"))
        status.textContent = "录音结束。";
    };
    r.start();
  } catch {
    rec = null;
    status.textContent = "语音服务暂不可用，请使用文字输入。";
  }
}
function ask() {
  if (!val("about")) {
    toast("先说两句，或带入一段示例");
    return;
  }
  if (entryDraft.intro !== undefined) delete entryDraft.intro;
  entryDraft.about = val("about");
  let { s, about } = entryDraft;
  if (s === 2 && !(entryDraft.age = $("#adult").checked))
    return toast("请先确认成年，再开启此场景");
  const intent = about.match(
    /(?:希望|想找|想要|期待|寻找|想认识|想加入)[^。；！\n]+/u,
  )?.[0];
  if (!entryDraft.want) entryDraft.want = (intent || "").slice(0, 110);
  if (!data.cards[s] && s !== 2) {
    if (/只能远程|必须远程|只接受远程/.test(about)) entryDraft.hard = "远程";
    if (/必须线下|只能线下/.test(about)) entryDraft.hard = "线下";
  }
  let question, example;
  if (s === 0)
    [question, example] = /用户|增长|运营/.test(about)
      ? [
          "哪一次增长结果是你亲自做出来的？",
          "我独立运营过一个社群，获得了 100 位付费用户。",
        ]
      : [
          "上个项目里，你独立交付过什么？",
          "我独立做过一款从设计到上线的移动端产品。",
        ];
  if (s === 1)
    [question, example] = /小时|每周|兼职|全职/.test(about)
      ? [
          "你已经说明了投入时间。合作头两周，你能交付什么？",
          "我可以访谈 5 位用户，整理一份需求清单。",
        ]
      : [
          "你每周能投入多少时间，愿意先试做多久？",
          "每周可以投入 8 小时，先合作两周。",
        ];
  if (s === 2)
    [question, example] = /徒步|运动|周末/.test(about)
      ? [
          "除了周末活动，你更喜欢怎样的联系节奏？",
          "日常可以分享小事，也希望各自有独处时间。",
        ]
      : [
          "你理想的周末是什么样的？",
          "一起听音乐、做饭，也能轻松地各做各的事。",
        ];
  entryDraft.answer = example;
  render(
    header("补充细节", "intro()") +
      steps(2) +
      `<div class="bubble">${esc(about)}</div><div class="card">
 <b class="active">${icon("sparkles", 18)} Connect 助手</b><p class="question">${question}</p>
 <textarea id="more" maxlength="160" rows="3" oninput="entryDraft.more=this.value" placeholder="也可以稍后再补充">${esc(entryDraft.more)}</textarea>
 <div class="between">${button(icon("mic", 17) + " 语音输入", 'speech("more")', "link mic")}${button("试用示例回答", `entryDraft.more=$('#more').value=entryDraft.answer`, "smallbtn")}</div></div><div id="voiceTip" class="muted"></div>
 ${button("预览需求卡", "review()")}${button("先跳过", `entryDraft.more='';review()`, "quiet")}`,
    true,
  );
}
function review() {
  const s = entryDraft.s;
  const info = entryDraft.about
    .split(/(?:我?想找|我?希望|我?期待|我?想认识|我?寻找)/)[0]
    .replace(/[。 ，,]+$/, "");
  if (entryDraft.intro === undefined)
    entryDraft.intro = info || entryDraft.about;
  render(
    header("确认需求卡", "intro()") +
      steps(3) +
      `<div class="between"><h2>对方会看到这些</h2>${badge(s)}</div>
 <div class="card form">${field("场景昵称", "nickname", entryDraft.name, "昵称", 0, 16)}${field(s === 2 ? "我的生活" : "我的经历与能力", "intro", entryDraft.intro, "和对方介绍一下自己", 3, 380)}
 ${field(fields[s], "want", entryDraft.want, ["想找什么样的工作？", "希望谁来和你一起做？", "你期待的相处方式是什么？"][s], 2, 160)}
 ${field("补充说明（可选）", "more", entryDraft.more, "投入时间、偏好或分工", 2, 160)}
 <label class="field">${s === 2 ? "必要条件 · 对方城市" : "必要条件 · 协作方式"}</label><div class="filters">${hardOpts[s].map((k, j) => button(k, `hard(${j},this)`, entryDraft.hard === k ? "picked" : "")).join("")}</div></div>
 ${s !== 2 && !data.profile.intro ? '<label class="adult"><input type="checkbox" id="syncProfile">将昵称和经历同时保存到通用主页</label>' : ""}<div class="notice">${icon("shield-check", 17)} 只向此场景的匹配对象展示。可随时暂停。</div>
 ${button("确认并开启匹配", "publish()")}`,
    true,
  );
}
function hard(j, el) {
  entryDraft.hard = hardOpts[entryDraft.s][j];
  el.parentNode
    .querySelectorAll("button")
    .forEach((b) => b.classList.toggle("picked", el === b));
}
function publish() {
  const s = entryDraft.s;
  if (!val("nickname") || !val("intro") || !val("want"))
    return toast("请补全昵称、自我介绍和期待");
  const c = (data.cards[s] = {
    name: val("nickname"),
    about: val("intro"),
    more: val("more"),
    want: val("want"),
    hard: entryDraft.hard,
    active: true,
    age: entryDraft.age,
  });
  if ($("#syncProfile")?.checked)
    data.profile = { name: c.name, intro: c.about };
  data.last = s;
  save();
  let t = entryDraft.target;
  entryDraft = null;
  if (t != null && allowed(t)) invite(t);
  else {
    discover(s);
    toast("需求已开启，可以查看双向推荐了");
  }
}
function invite(i) {
  const p = demo[i],
    c = data.cards[p.s];
  if (!c?.active || !allowed(i)) return toast("请先确认双方条件");
  const text = evidence(i)
    ? p.ask
    : `你好，我看到了你的介绍，想和你聊聊${p.gap}，方便吗？`;
  render(
    header("发出连接邀请", `detail(${i})`) +
      person(i) +
      `<div class="card"><b>对方将看到你的${scenes[p.s]}名片</b><p>${esc(c.name)} · ${esc(c.about)}</p><small>${esc(c.want)} ${esc(c.more)} · ${esc(c.hard)}</small></div>${field("开场白，可编辑", "note", text, "简单打个招呼", 4, 220)}<div class="notice">${icon("lock-keyhole", 16)} 对方同意后才能聊天。邀请仅在本机模拟。</div>${button("发送邀请", `sendInvite(${i})`)}`,
    true,
  );
}
function sendInvite(i) {
  if (!val("note")) return toast("请写一句开场白");
  data.threads[i] = {
    pending: true,
    log: [{ me: true, text: val("note") }],
    result: "",
  };
  save();
  tab = 2;
  thread(i);
}
function messages() {
  const all = Object.keys(data.threads)
    .reverse()
    .map(Number)
    .filter((i) => !blocked(i));
  render(
    title("消息") +
      `<small>连接邀请与对话 · 本机模拟</small>` +
      (all.length
        ? all
            .map((i) => {
              const p = demo[i],
                t = data.threads[i];
              return `<button class="card row" onclick="thread(${i})">${avatar(i)}<div class="grow"><div class="between"><b>${p.name}</b><small class="active">${t.pending ? "待接受" : t.result || scenes[p.s]}</small></div><div class="ellipsis muted">${esc(t.log.at(-1).text)}</div></div></button>`;
            })
            .join("")
        : empty(
            "还没有对话。去看看谁和你的期待刚好互补。",
            "discover(-1)",
            "发现推荐",
          )),
  );
}
function thread(i) {
  const p = demo[i],
    t = data.threads[i];
  render(
    `<div class="between">${header(p.name, "go(2)")}${button(icon("ellipsis"), `options(${i})`, "menu")}</div><div class="chatnote">${scenes[p.s]} · 模拟对话</div>
 <div id="log">${t.log.map((m) => `<div class="line ${m.me ? "me" : ""}">${m.me ? "" : avatar(i, 34)}<div>${esc(m.text)}</div></div>`).join("")}</div>` +
      (t.pending
        ? `<div class="card blank"><b>邀请已发出，等待对方同意</b><p class="muted">仅供体验，可模拟对方接受邀请。</p>${button("模拟对方接受", `accept(${i})`)}${button("撤回邀请", `delete data.threads[${i}];save();go(2)`, "quiet")}</div>`
        : `<div class="compose">${button(t.result ? "反馈 · " + t.result : "这次交流有帮助吗？", `feedback(${i})`, "link")}<form class="row" onsubmit="event.preventDefault();sendChat(${i})"><input id="chat" autocomplete="off" maxlength="380" placeholder="说点什么…"><button class="send" aria-label="发送消息">${icon("arrow-up")}</button></form></div>`),
    true,
  );
  view.className = "sub thread";
  $("#log").scrollTop = $("#log").scrollHeight;
}
function accept(i) {
  let t = data.threads[i];
  t.pending = false;
  t.log.push({ me: false, text: demo[i].reply });
  save();
  thread(i);
}
function sendChat(i) {
  let t = data.threads[i],
    msg = val("chat");
  if (!msg) return;
  t.log.push(
    { me: true, text: msg },
    {
      me: false,
      text: [
        "收到，谢谢你说得这么具体。你希望下一步怎么安排？",
        "我们可以先在这里把彼此的期待聊清楚。",
        "好，我记下了。",
      ][(t.log.length / 2 - 1) % 3],
    },
  );
  save();
  thread(i);
  $("#chat").focus();
}
function feedback(i) {
  sheet(
    `<h2>愿意继续交流吗？</h2><p class="muted">仅记录在你的设备上。</p>` +
      ["愿意继续", "稍后再说", "不合适"]
        .map((a, n) =>
          button(
            a,
            `data.threads[${i}].result='${a}';save();thread(${i})`,
            n ? "quiet" : "primary",
          ),
        )
        .join(""),
  );
}
function options(i) {
  sheet(
    `<h2>${demo[i].name}</h2><p class="muted">屏蔽后不再显示此人的推荐与消息。演示举报只记录在本机。</p>${button("屏蔽此人", `block(${i},false)`, "secondary")}${button("举报并屏蔽", `block(${i},true)`, "quiet danger")}${button("取消", "closePanel()", "quiet")}`,
  );
}
function block(i, report) {
  data.blocked.push(i);
  if (report) data.reports.push(i);
  save();
  go(1);
  toast(report ? "已在本机记录举报并屏蔽" : "已屏蔽，可在「我的」恢复");
}

function profile() {
  const p = data.profile;
  render(
    title(
      "我的",
      button(icon("square-pen", 19) + " 编辑", "editProfile()", "smallbtn"),
    ) +
      `<div class="card"><div class="row">${avatar(6, 60)}<div class="grow"><h2>${esc(p.name)}</h2><small>通用个人主页</small></div></div><p>${esc(p.intro) || "写一段经历，方便生成可分享的个人名片。"}</p>${button(icon("eye", 17) + " 分享预览", "shareCard()", "secondary")}</div>
 <div class="between"><h2>我的需求</h2><small>各场景独立可见</small></div>` +
      scenes
        .map((s, i) => {
          const c = data.cards[i];
          return `<div class="card mini"><div class="between">${button(icon(symbols[i], 21, colors[i]) + " " + s, `begin(${i})`, "strong")} ${c ? button(c.active ? "匹配中" : "已暂停", `toggle(${i})`, c.active ? "toggle on" : "toggle") : button("创建 " + icon("plus", 16), `begin(${i})`, "link")}</div>${c ? `<button class="between editrow" onclick="begin(${i})"><span class="ellipsis">${esc(c.want)}</span>${icon("pencil", 15)}</button>` : ""}</div>`;
        })
        .join("") +
      `<div class="card mini">${button("收藏与推荐 " + icon("chevron-right", 17), "discover(-1,true)", "between editrow")}${button("屏蔽名单 · " + data.blocked.length + icon("chevron-right", 17), "blocklist()", "between editrow")}${button("重置演示数据 " + icon("rotate-ccw", 17), "resetDemo()", "between editrow")}</div><div class="chatnote">Connect 0.1 · 数据仅保存在当前浏览器</div>`,
  );
}
function blocklist() {
  sheet(
    "<h2>已屏蔽</h2>" +
      (data.blocked
        .map((i) =>
          button(
            demo[i].name + " · 解除屏蔽",
            `data.blocked=data.blocked.filter(n=>n!==${i});save();go(3)`,
            "quiet",
          ),
        )
        .join("") || "<p>还没有屏蔽任何人。</p>") +
      button("完成", "closePanel()", "secondary"),
  );
}
function toggle(i) {
  const c = data.cards[i];
  c.active = !c.active;
  save();
  profile();
  toast(c.active ? "已恢复匹配" : "已暂停此场景的推荐");
}
function editProfile() {
  render(
    header("编辑个人主页", "go(3)") +
      `<div class="notice">修改你的通用名片，不会覆盖各场景单独确认的资料。</div>` +
      field("昵称", "name", data.profile.name, "怎么称呼你？", 0, 16) +
      field("个人简介", "bio", data.profile.intro, "你擅长什么？", 6, 380) +
      button("保存主页", "saveProfile()"),
    true,
  );
}
function saveProfile() {
  if (!val("name")) return toast("请填写昵称");
  data.profile = { name: val("name"), intro: val("bio") };
  save();
  go(3);
}
function shareCard() {
  const p = data.profile;
  render(
    header("分享预览", "go(3)") +
      `<div class="card blank">${avatar(6, 85)}<h2>${esc(p.name)}</h2><p>${esc(p.intro) || "还没有个人简介"}</p><small>Connect · 个人名片</small></div><div class="notice">${icon("shield-check", 20)}只复制上方文字，不包含其他场景的需求。复制后无法收回，请检查内容。</div>` +
      button("复制名片文字", "copyCard()") +
      button("编辑主页", "editProfile()", "quiet"),
    true,
  );
}
async function copyCard() {
  let str = data.profile.name + "\n" + data.profile.intro;
  try {
    if (navigator.clipboard) await navigator.clipboard.writeText(str);
    else {
      const t = document.createElement("textarea");
      view.appendChild(t);
      t.value = str;
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      if (!ok) throw Error();
    }
    toast("已复制名片文字");
  } catch {
    sheet(
      field("长按复制文字", "copy", str, "", 4, 450) +
        button("关闭", "closePanel()", "secondary"),
    );
  }
}
function resetDemo() {
  sheet(
    "<h2>重新体验 Connect？</h2><p>这会清除本浏览器内的演示名片、需求、收藏与聊天记录。</p>" +
      button("确认重置", "data=initial();save();filter=-1;go(0)") +
      button("保留记录", "closePanel()", "quiet"),
  );
}
$("#reset").onclick = resetDemo;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (layer.className) closePanel();
    else $(".title button")?.click();
  }
});
go(0);
