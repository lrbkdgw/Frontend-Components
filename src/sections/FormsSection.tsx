import { useState } from "react";
import { AtSign, Check, Eye, EyeOff, Lock, Mail, Minus, Plus, Search, User, X, Globe, Hash, TrendingUp, Sparkles, ChevronDown, Clock } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, FieldLabel, HelperText, useToast } from "../components/primitives";

export default function FormsSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="forms" index="04" title="表单与输入" en="Forms & Inputs" desc="M3 文本框：Filled / Outlined 双形态，胶囊圆角、浮动标签与状态提示。" count={7} />
      <FullFormDemo />
      <TextFieldDemo />
      <PasswordDemo />
      <TextareaDemo />
      <SearchDemo />
      <AutocompleteDemo />
      <NumberDemo />
    </div>
  );
}

function FullFormDemo() {
  const toast = useToast();
  const [form, setForm] = useState({ name: "林小满", email: "lin@capsule.ui", role: "产品设计师", bio: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "请输入姓名";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "邮箱格式不正确";
    setErrors(e);
    if (Object.keys(e).length === 0) { setSubmitted(true); toast({ title: "表单提交成功", desc: `${form.name} · ${form.role}` }); }
  };
  return (
    <SectionCard id="form" title="表单" en="Form" desc="完整表单示例：姓名、邮箱、角色、简介，含校验、错误提示与提交反馈。" code={`<form className="space-y-4">
  <TextField label="姓名" required />
  <TextField label="邮箱" type="email" />
  <MButton variant="filled">提交</MButton>
</form>`}>
      <div className="grid gap-6 lg:grid-cols-5">
        <form className="space-y-4 lg:col-span-3" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <div>
            <FieldLabel required>姓名</FieldLabel>
            <div className={`flex h-14 items-center gap-2 rounded-[16px] border bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10 ${errors.name ? "border-[#b3261e]" : "border-[#79747e]"}`}>
              <User className="h-5 w-5 shrink-0 text-[#79747e]" />
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="请输入姓名" className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" />
              {form.name && <button type="button" onClick={() => setForm({ ...form, name: "" })} className="rounded-full p-1 hover:bg-[#f3edf7]"><X className="h-4 w-4 text-[#79747e]" /></button>}
            </div>
            <HelperText error={errors.name} hint="将显示在个人主页" />
          </div>
          <div>
            <FieldLabel required>邮箱</FieldLabel>
            <div className={`flex h-14 items-center gap-2 rounded-[16px] border bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10 ${errors.email ? "border-[#b3261e]" : "border-[#79747e]"}`}>
              <Mail className="h-5 w-5 shrink-0 text-[#79747e]" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" />
            </div>
            <HelperText error={errors.email} hint="用于接收通知邮件" />
          </div>
          <div>
            <FieldLabel>角色</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {["产品设计师", "前端工程师", "产品经理", "运营"].map((r) => (
                <button key={r} type="button" onClick={() => setForm({ ...form, role: r })} className={`rounded-full px-4 py-2 text-sm font-medium transition ${form.role === r ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f] hover:bg-[#f3edf7]"}`}>{r}</button>
              ))}
            </div>
          </div>
          <div>
            <FieldLabel>个人简介</FieldLabel>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} placeholder="简单介绍一下你自己…" className="w-full resize-none rounded-[16px] border border-[#79747e] bg-white p-4 text-[15px] outline-none transition placeholder:text-[#79747e] focus:border-[#6750a4] focus:ring-4 focus:ring-[#6750a4]/10" />
            <HelperText hint={`${form.bio.length}/200 字`} />
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <MButton type="submit" variant="filled" icon={<Check className="h-4 w-4" />}>提交表单</MButton>
            <MButton type="button" variant="text" onClick={() => { setForm({ name: "", email: "", role: "产品设计师", bio: "" }); setSubmitted(false); setErrors({}); }}>重置</MButton>
          </div>
        </form>
        <div className="lg:col-span-2">
          <div className={`h-full rounded-[20px] border p-5 transition ${submitted ? "border-[#146c2e] bg-[#c4eed0]/40" : "border-[#ece6f0] bg-white"}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#79747e]">实时预览</p>
            {submitted ? (
              <div className="animate-scale-in mt-4 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#146c2e] text-white"><Check className="h-7 w-7" /></span>
                <p className="mt-3 font-semibold text-[#146c2e]">提交成功！</p>
                <p className="mt-1 text-sm text-[#49454f]">{form.name} · {form.role}</p>
                <p className="mt-0.5 font-mono text-xs text-[#79747e]">{form.email}</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#ece6f0] pb-2"><span className="text-[#79747e]">姓名</span><span className="font-medium">{form.name || "—"}</span></div>
                <div className="flex justify-between border-b border-[#ece6f0] pb-2"><span className="text-[#79747e]">邮箱</span><span className="font-medium truncate max-w-[60%]">{form.email || "—"}</span></div>
                <div className="flex justify-between border-b border-[#ece6f0] pb-2"><span className="text-[#79747e]">角色</span><span className="rounded-full bg-[#eaddff] px-2.5 py-0.5 text-xs font-medium text-[#21005d]">{form.role}</span></div>
                <div><p className="text-[#79747e]">简介</p><p className="mt-1 leading-relaxed text-[#49454f]">{form.bio || "暂无简介"}</p></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function TextFieldDemo() {
  const [filled, setFilled] = useState("Filled 填充形态");
  const [outlined, setOutlined] = useState("");
  const [withIcon, setWithIcon] = useState("@capsule");
  const [errorVal, setErrorVal] = useState("invalid-email");
  const [disabledVal] = useState("禁用状态");
  return (
    <SectionCard id="text-field" title="单行输入框" en="Text Field" desc="Filled 与 Outlined 两种形态，支持前后图标、错误与禁用状态。" code={`<TextField
  label="用户名"
  leadingIcon={<User />}
  helperText="请输入用户名"
/>`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel>Filled 填充形态</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-t-[16px] rounded-b-[4px] border-b-2 border-[#79747e] bg-[#f3edf7] px-4 transition focus-within:border-[#6750a4] focus-within:bg-[#ece6f0]">
            <input value={filled} onChange={(e) => setFilled(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" placeholder="请输入内容" />
            {filled && <span className="rounded-full bg-[#eaddff] px-2 py-0.5 text-[10px] font-medium text-[#21005d]">{filled.length}</span>}
          </div>
          <HelperText hint="Filled 形态 · 底部 2px 指示线" />
        </div>
        <div>
          <FieldLabel>Outlined 描边形态</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10">
            <input value={outlined} onChange={(e) => setOutlined(e.target.value)} className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" placeholder="请输入内容" />
          </div>
          <HelperText hint="Outlined 形态 · 完整描边" />
        </div>
        <div>
          <FieldLabel>带图标</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-full border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10">
            <AtSign className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <input value={withIcon} onChange={(e) => setWithIcon(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" placeholder="用户名" />
            <Check className="h-5 w-5 shrink-0 text-[#146c2e]" />
          </div>
          <HelperText hint="胶囊全圆角输入框" />
        </div>
        <div>
          <FieldLabel>错误状态</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#b3261e] bg-white px-4">
            <Mail className="h-5 w-5 shrink-0 text-[#b3261e]" />
            <input value={errorVal} onChange={(e) => setErrorVal(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" />
            <X className="h-5 w-5 shrink-0 text-[#b3261e]" />
          </div>
          <HelperText error="邮箱格式不正确，请重新输入" />
        </div>
        <div>
          <FieldLabel>禁用状态</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#1d1b20]/12 bg-[#1d1b20]/4 px-4">
            <Lock className="h-5 w-5 shrink-0 text-[#1d1b20]/38" />
            <input value={disabledVal} disabled className="w-full bg-transparent text-[15px] text-[#1d1b20]/38 outline-none" />
          </div>
          <HelperText hint="禁用时降低不透明度" />
        </div>
        <div>
          <FieldLabel>带后缀图标</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4]">
            <Globe className="h-5 w-5 shrink-0 text-[#79747e]" />
            <input className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" placeholder="capsule.ui" />
            <span className="rounded-full bg-[#f3edf7] px-2.5 py-1 text-[11px] font-medium text-[#6750a4]">.com</span>
          </div>
          <HelperText hint="后缀标签" />
        </div>
      </div>
    </SectionCard>
  );
}

function PasswordDemo() {
  const [pwd, setPwd] = useState("capsule2026");
  const [show, setShow] = useState(false);
  const [confirm, setConfirm] = useState("");
  const strength = pwd.length === 0 ? 0 : pwd.length < 6 ? 1 : pwd.length < 10 ? 2 : /[A-Z]/.test(pwd) && /\d/.test(pwd) ? 4 : 3;
  const labels = ["", "弱", "一般", "较强", "强"];
  const colors = ["#e6e0e9", "#b3261e", "#f9a825", "#6750a4", "#146c2e"];
  const match = confirm.length > 0 && confirm === pwd;
  return (
    <SectionCard id="password-field" title="密码输入框" en="Password Field" desc="可见性切换 + 强度指示 + 确认密码一致性校验。" code={`<PasswordField label="密码" strength />
<PasswordField label="确认密码" match />`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel required>密码</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10">
            <Lock className="h-5 w-5 shrink-0 text-[#79747e]" />
            <input type={show ? "text" : "password"} value={pwd} onChange={(e) => setPwd(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" placeholder="请输入密码" />
            <button type="button" onClick={() => setShow(!show)} className="rounded-full p-1.5 hover:bg-[#f3edf7]">{show ? <EyeOff className="h-5 w-5 text-[#79747e]" /> : <Eye className="h-5 w-5 text-[#79747e]" />}</button>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex flex-1 gap-1">{[1, 2, 3, 4].map((i) => <span key={i} className="h-1.5 flex-1 rounded-full transition" style={{ background: i <= strength ? colors[strength] : "#e6e0e9" }} />)}</div>
            <span className="text-xs font-medium" style={{ color: colors[strength] }}>{labels[strength] || "—"}</span>
          </div>
          <HelperText hint="至少 8 位，含大小写字母与数字更安全" />
        </div>
        <div>
          <FieldLabel required>确认密码</FieldLabel>
          <div className={`flex h-14 items-center gap-2 rounded-[16px] border bg-white px-4 transition ${confirm && !match ? "border-[#b3261e]" : "border-[#79747e] focus-within:border-[#6750a4]"}`}>
            <Lock className="h-5 w-5 shrink-0 text-[#79747e]" />
            <input type={show ? "text" : "password"} value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" placeholder="再次输入密码" />
            {confirm && (match ? <Check className="h-5 w-5 text-[#146c2e]" /> : <X className="h-5 w-5 text-[#b3261e]" />)}
          </div>
          <HelperText error={confirm && !match ? "两次输入的密码不一致" : undefined} hint={match ? "密码一致 ✓" : "请再次输入密码"} />
        </div>
      </div>
    </SectionCard>
  );
}

function TextareaDemo() {
  const [val, setVal] = useState("Material 3 的设计语言强调个性化与可访问性，胶囊圆角让界面更柔和。");
  const [auto, setAuto] = useState("");
  return (
    <SectionCard id="textarea" title="多行文本域" en="Textarea" desc="固定高度与自适应高度两种形态，字数统计与清空操作。" code={`<textarea
  className="rounded-[16px] border p-4"
  rows={4} placeholder="请输入内容…"
/>`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel>固定高度</FieldLabel>
          <textarea value={val} onChange={(e) => setVal(e.target.value)} rows={4} className="w-full resize-none rounded-[16px] border border-[#79747e] bg-white p-4 text-[15px] leading-relaxed outline-none transition placeholder:text-[#79747e] focus:border-[#6750a4] focus:ring-4 focus:ring-[#6750a4]/10" placeholder="请输入内容…" />
          <div className="mt-1.5 flex items-center justify-between">
            <HelperText hint="支持拖拽调整高度" />
            <span className="font-mono text-xs text-[#79747e]">{val.length}/500</span>
          </div>
        </div>
        <div>
          <FieldLabel>自适应高度</FieldLabel>
          <textarea value={auto} onChange={(e) => setAuto(e.target.value)} rows={1} onInput={(e) => { const t = e.currentTarget; t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; }} className="w-full resize-none overflow-hidden rounded-[16px] border border-[#79747e] bg-white p-4 text-[15px] leading-relaxed outline-none transition placeholder:text-[#79747e] focus:border-[#6750a4] focus:ring-4 focus:ring-[#6750a4]/10" placeholder="输入内容，高度自动增长…" />
          <div className="mt-1.5 flex items-center justify-between">
            <HelperText hint="随内容自动撑高" />
            <button onClick={() => setAuto("")} className="text-xs font-medium text-[#6750a4] hover:underline">清空</button>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function SearchDemo() {
  const [q, setQ] = useState("");
  const [history, setHistory] = useState(["Material 3", "胶囊按钮", "Google Sans"]);
  const [focused, setFocused] = useState(false);
  const suggestions = ["Material You", "胶囊风格", "Google Sans", "动态配色", "组件库"].filter((s) => s.toLowerCase().includes(q.toLowerCase()));
  return (
    <SectionCard id="search-bar" title="搜索框" en="Search Bar" desc="胶囊搜索栏：聚焦展开建议、搜索历史与热门标签。" code={`<SearchBar
  placeholder="搜索组件…"
  onSearch={(q) => console.log(q)}
/>`}>
      <div className="mx-auto max-w-xl">
        <div className={`flex h-14 items-center gap-3 rounded-full border bg-white px-5 transition ${focused ? "border-[#6750a4] shadow-elevated ring-4 ring-[#6750a4]/10" : "border-[#e6e0e9] shadow-card"}`}>
          <Search className="h-5 w-5 shrink-0 text-[#6750a4]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 150)} placeholder="搜索组件、文档…" className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" />
          {q ? <button onClick={() => setQ("")} className="rounded-full p-1 hover:bg-[#f3edf7]"><X className="h-4.5 w-4.5 text-[#79747e]" /></button> : <span className="hidden rounded-full bg-[#f3edf7] px-2.5 py-1 font-mono text-[11px] text-[#79747e] sm:block">⌘K</span>}
          <button onClick={() => { if (q.trim()) { setHistory([q, ...history.filter((h) => h !== q)].slice(0, 4)); } }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#6750a4] text-white"><Search className="h-4.5 w-4.5" /></button>
        </div>
        {focused && (
          <div className="animate-slide-down mt-2 overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white shadow-pop">
            {q && suggestions.length > 0 && (
              <div className="border-b border-[#ece6f0] p-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm hover:bg-[#f3edf7]"><Search className="h-4 w-4 text-[#79747e]" /> {s}</button>
                ))}
              </div>
            )}
            <div className="p-4">
              <div className="flex items-center justify-between"><p className="text-xs font-semibold text-[#79747e]">搜索历史</p><button onClick={() => setHistory([])} className="text-xs text-[#6750a4]">清空</button></div>
              <div className="mt-2 flex flex-wrap gap-2">
                {history.length === 0 ? <span className="text-xs text-[#79747e]">暂无历史</span> : history.map((h) => (
                  <button key={h} onClick={() => setQ(h)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs font-medium text-[#49454f] hover:bg-[#eaddff]"><Clock className="h-3 w-3" /> {h}</button>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold text-[#79747e]">热门搜索</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {["按钮", "卡片", "对话框", "表格", "抽屉"].map((t) => <button key={t} onClick={() => setQ(t)} className="rounded-full border border-[#cac4d0] px-3 py-1.5 text-xs text-[#49454f] hover:bg-[#f3edf7]">{t}</button>)}
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {["全部", "按钮", "表单", "导航", "数据展示", "反馈"].map((t, i) => (
          <span key={t} className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${i === 0 ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{t}</span>
        ))}
      </div>
    </SectionCard>
  );
}

function AutocompleteDemo() {
  const all = [
    { name: "Material 3 按钮", cat: "按钮", Icon: Sparkles },
    { name: "胶囊卡片", cat: "布局", Icon: Sparkles },
    { name: "Google Sans 字体", cat: "排版", Icon: Sparkles },
    { name: "动态配色 Dynamic Color", cat: "主题", Icon: Sparkles },
    { name: "搜索栏 Search Bar", cat: "表单", Icon: Sparkles },
    { name: "抽屉 Drawer", cat: "反馈", Icon: Sparkles },
    { name: "标签页 Tabs", cat: "导航", Icon: Sparkles },
    { name: "数据表格 Data Table", cat: "数据", Icon: Sparkles },
  ];
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = all.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.cat.includes(q));
  return (
    <SectionCard id="autocomplete" title="自动联想" en="Autocomplete" desc="输入时实时过滤建议列表，支持键盘选择与分类标签。" code={`<Autocomplete
  options={["Material 3", "胶囊风格"]}
  placeholder="搜索组件…"
/>`}>
      <div className="mx-auto max-w-md">
        <FieldLabel>搜索组件（自动联想）</FieldLabel>
        <div className="relative">
          <div className={`flex h-14 items-center gap-2 rounded-[16px] border bg-white px-4 transition ${open ? "border-[#6750a4] ring-4 ring-[#6750a4]/10" : "border-[#79747e]"}`}>
            <Search className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setSelected(null); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder="输入关键词，如：按钮" className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#79747e]" />
            {q && <button onClick={() => setQ("")} className="rounded-full p-1 hover:bg-[#f3edf7]"><X className="h-4 w-4 text-[#79747e]" /></button>}
            <ChevronDown className={`h-4 w-4 shrink-0 text-[#79747e] transition ${open ? "rotate-180" : ""}`} />
          </div>
          {open && (
            <div className="animate-slide-down absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white shadow-pop">
              {filtered.length === 0 ? (
                <p className="px-4 py-5 text-center text-sm text-[#79747e]">未找到「{q}」相关组件</p>
              ) : filtered.map((a) => (
                <button key={a.name} onMouseDown={() => { setQ(a.name); setSelected(a.name); setOpen(false); }} className={`flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-[#f3edf7] ${selected === a.name ? "bg-[#eaddff]" : ""}`}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4]"><a.Icon className="h-4 w-4" /></span>
                  <span className="flex-1 text-sm font-medium text-[#1d1b20]">{a.name}</span>
                  <span className="rounded-full bg-[#f3edf7] px-2 py-0.5 text-[11px] text-[#6750a4]">{a.cat}</span>
                </button>
              ))}
              <div className="flex items-center justify-between border-t border-[#ece6f0] bg-[#f7f2fa] px-4 py-2.5 text-[11px] text-[#79747e]">
                <span>{filtered.length} 条结果</span><span className="font-mono">↑↓ 选择 · Enter 确认</span>
              </div>
            </div>
          )}
        </div>
        {selected && <p className="mt-3 flex items-center gap-1.5 text-sm text-[#146c2e]"><Check className="h-4 w-4" /> 已选择：{selected}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {["按钮", "卡片", "对话框", "表格"].map((t) => <button key={t} onClick={() => { setQ(t); setOpen(true); }} className="rounded-full bg-white border border-[#cac4d0] px-3 py-1.5 text-xs text-[#49454f] hover:bg-[#f3edf7]">{t}</button>)}
        </div>
      </div>
    </SectionCard>
  );
}

function NumberDemo() {
  const [num, setNum] = useState(42);
  const [price, setPrice] = useState("1280");
  const [percent, setPercent] = useState(68);
  const clamp = (v: number) => Math.max(0, Math.min(9999, v));
  return (
    <SectionCard id="number-field" title="数字输入框" en="Number Field" desc="步进器、货币与百分比三种形态，支持加减与范围限制。" code={`<NumberField
  value={42} min={0} max={100}
  onChange={setValue}
/>`}>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <FieldLabel>步进器</FieldLabel>
          <div className="flex h-14 items-center rounded-full border border-[#79747e] bg-white p-1.5 transition focus-within:border-[#6750a4]">
            <button onClick={() => setNum(clamp(num - 1))} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4] transition hover:bg-[#eaddff] active:scale-90"><Minus className="h-4 w-4" /></button>
            <input type="number" value={num} onChange={(e) => setNum(clamp(Number(e.target.value) || 0))} className="w-full min-w-0 bg-transparent text-center font-mono text-[15px] font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
            <button onClick={() => setNum(clamp(num + 1))} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6750a4] text-white transition hover:bg-[#5a4496] active:scale-90"><Plus className="h-4 w-4" /></button>
          </div>
          <HelperText hint="范围 0 – 9999" />
        </div>
        <div>
          <FieldLabel>货币输入</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4] focus-within:ring-4 focus-within:ring-[#6750a4]/10">
            <span className="font-semibold text-[#6750a4]">¥</span>
            <input value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))} className="w-full bg-transparent font-mono text-[15px] outline-none" placeholder="0.00" />
            <span className="text-xs text-[#79747e]">CNY</span>
          </div>
          <HelperText hint={price ? `¥ ${Number(price || 0).toLocaleString("zh-CN")}` : "请输入金额"} />
        </div>
        <div>
          <FieldLabel>百分比</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4]">
            <TrendingUp className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <input type="number" value={percent} onChange={(e) => setPercent(Math.max(0, Math.min(100, Number(e.target.value) || 0)))} className="w-full bg-transparent font-mono text-[15px] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
            <span className="font-semibold text-[#79747e]">%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ece6f0]"><div className="h-full rounded-full bg-[#6750a4] transition-all" style={{ width: `${percent}%` }} /></div>
          <HelperText hint="范围 0% – 100%" />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[0, 10, 50, 100, 9999].map((v) => <button key={v} onClick={() => setNum(v)} className="rounded-full bg-[#f3edf7] px-3 py-1.5 font-mono text-xs text-[#6750a4] hover:bg-[#eaddff]">{v}</button>)}
        <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#79747e]"><Hash className="h-3.5 w-3.5" /> 当前值 {num}</span>
      </div>
    </SectionCard>
  );
}
