import { useState } from "react";
import { Bell, Heart, Home, LayoutGrid, Menu, MoreHorizontal, Search, Settings, Share2, Star, User, ArrowRight, Maximize2, Smartphone, Tablet, Monitor, Rows3, Columns3, AlignCenter, AlignLeft, AlignRight, Space, StretchHorizontal } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, MIconButton, Avatar, BadgeDot } from "../components/primitives";

export default function LayoutSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="layout" index="02" title="布局与容器" en="Layout" desc="页面框架、弹性与网格布局、响应式容器与卡片 — 胶囊圆角的空间组织方式。" count={5} />
      <AppFrameDemo />
      <FlexDemo />
      <GridDemo />
      <ContainerDemo />
      <CardDemo />
    </div>
  );
}

function AppFrameDemo() {
  const [nav, setNav] = useState("home");
  const [sideOpen, setSideOpen] = useState(true);
  return (
    <SectionCard id="app-frame" title="页面框架" en="App Frame" desc="顶部栏 + 侧边导航 + 内容区的标准页面框架，胶囊搜索框与头像胶囊。" code={`<div className="flex h-screen">
  <aside className="w-64 rounded-r-[28px]">侧边导航</aside>
  <main className="flex-1">
    <header className="h-16 rounded-b-[28px]">顶部菜单</header>
    <section className="p-6">内容区</section>
  </main>
</div>`}>
      <div className="overflow-hidden rounded-[24px] border border-[#e6e0e9] bg-white shadow-card">
        {/* top bar */}
        <div className="flex h-14 items-center gap-3 border-b border-[#ece6f0] px-4">
          <button onClick={() => setSideOpen(!sideOpen)} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f3edf7]"><Menu className="h-5 w-5 text-[#49454f]" /></button>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6750a4] text-white"><LayoutGrid className="h-4.5 w-4.5" /></span>
          <span className="font-semibold text-[#1d1b20]">Capsule App</span>
          <div className="mx-auto hidden h-10 w-full max-w-xs items-center gap-2 rounded-full bg-[#f3edf7] px-4 text-sm text-[#79747e] sm:flex"><Search className="h-4 w-4" /> 搜索…</div>
          <div className="ml-auto flex items-center gap-1">
            <BadgeDot dot><MIconButton><Bell className="h-5 w-5" /></MIconButton></BadgeDot>
            <Avatar name="林" size={36} />
          </div>
        </div>
        <div className="flex">
          {sideOpen && (
            <aside className="hidden w-44 shrink-0 border-r border-[#ece6f0] p-3 sm:block">
              {[{ id: "home", label: "首页", Icon: Home }, { id: "fav", label: "收藏", Icon: Heart }, { id: "user", label: "我的", Icon: User }, { id: "set", label: "设置", Icon: Settings }].map(({ id, label, Icon }) => (
                <button key={id} onClick={() => setNav(id)} className={`mb-1 flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${nav === id ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                  <Icon className="h-4.5 w-4.5" /> {label}
                  {nav === id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#6750a4]" />}
                </button>
              ))}
              <div className="mt-4 rounded-[20px] bg-[#f3edf7] p-3">
                <p className="text-xs font-semibold text-[#1d1b20]">升级 Pro</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#49454f]">解锁全部组件与主题</p>
                <button className="mt-2 w-full rounded-full bg-[#6750a4] py-1.5 text-xs font-medium text-white">立即升级</button>
              </div>
            </aside>
          )}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div><h4 className="font-semibold text-[#1d1b20]">{nav === "home" ? "早上好，林小满" : nav === "fav" ? "我的收藏" : nav === "user" ? "个人中心" : "设置"}</h4><p className="text-xs text-[#79747e]">页面框架 · 顶部栏 + 侧边导航 + 内容区</p></div>
              <MButton size="sm" icon={<PlusIcon />}>新建</MButton>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="rounded-[20px] border border-[#ece6f0] bg-[#f7f2fa]/60 p-3">
                  <div className="h-16 rounded-[14px] bg-gradient-to-br from-[#eaddff] to-[#d3e3fd]" />
                  <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-[#e6e0e9]" /><div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#ece6f0]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-[#79747e]">点击左上角菜单可折叠侧边导航 · 点击导航项切换内容标题</p>
    </SectionCard>
  );
}
function PlusIcon() { return <span className="text-lg leading-none">+</span>; }

function FlexDemo() {
  const [dir, setDir] = useState<"row" | "col">("row");
  const [justify, setJustify] = useState("between");
  const [align, setAlign] = useState("center");
  const [gap, setGap] = useState(3);
  const justifyMap: Record<string, string> = { start: "justify-start", center: "justify-center", end: "justify-end", between: "justify-between", around: "justify-around", evenly: "justify-evenly" };
  const alignMap: Record<string, string> = { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch" };
  return (
    <SectionCard id="flex-layout" title="弹性布局" en="Flex Layout" desc="Flexbox 方向、对齐与间距可交互调节，实时预览胶囊盒子的排列方式。" code={`<div className="flex flex-row items-center justify-between gap-3">
  <Box /> <Box /> <Box />
</div>`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#79747e]">方向</span>
        {(["row", "col"] as const).map((d) => (
          <button key={d} onClick={() => setDir(d)} className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${dir === d ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{d === "row" ? <StretchHorizontal className="h-3.5 w-3.5" /> : <Rows3 className="h-3.5 w-3.5" />} {d === "row" ? "横向" : "纵向"}</button>
        ))}
        <span className="text-xs font-medium text-[#79747e] ml-2">主轴</span>
        {Object.keys(justifyMap).map((j) => (
          <button key={j} onClick={() => setJustify(j)} className={`rounded-full px-3 py-1.5 text-xs font-medium ${justify === j ? "bg-[#eaddff] text-[#21005d]" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{j}</button>
        ))}
        <span className="text-xs font-medium text-[#79747e] ml-2">交叉轴</span>
        {Object.keys(alignMap).map((a) => (
          <button key={a} onClick={() => setAlign(a)} className={`rounded-full px-3 py-1.5 text-xs font-medium ${align === a ? "bg-[#eaddff] text-[#21005d]" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{a}</button>
        ))}
        <span className="ml-auto inline-flex items-center gap-2 text-xs text-[#49454f]"><Space className="h-4 w-4" /> 间距 <input type="range" min={0} max={6} value={gap} onChange={(e) => setGap(+e.target.value)} className="w-24" /> <span className="w-6 font-mono">{gap * 4}px</span></span>
      </div>
      <div className={`flex ${dir === "row" ? "flex-row" : "flex-col"} ${justifyMap[justify]} ${alignMap[align]} min-h-[140px] rounded-[20px] border-2 border-dashed border-[#cac4d0] bg-white p-4`} style={{ gap: gap * 4 }}>
        {["A", "B", "C", "D"].map((l, i) => (
          <div key={l} className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] font-bold text-white shadow-card ${["bg-[#6750a4]", "bg-[#0b57d0]", "bg-[#146c2e]", "bg-[#b3261e]"][i]}`}>{l}</div>
        ))}
      </div>
      <p className="mt-3 font-mono text-xs text-[#49454f]">flex {dir === "row" ? "row" : "col"} · justify-{justify} · items-{align} · gap-{gap * 4}px</p>
    </SectionCard>
  );
}

function GridDemo() {
  const [cols, setCols] = useState(3);
  const [span, setSpan] = useState(1);
  return (
    <SectionCard id="grid-layout" title="网格布局" en="Grid Layout" desc="CSS Grid 列数与跨列可调，适合卡片墙、图片墙与仪表盘布局。" code={`<div className="grid grid-cols-3 gap-3">
  <div className="col-span-2">大卡片</div>
  <div>小卡片</div>
</div>`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#79747e]">列数</span>
        {[2, 3, 4, 6].map((c) => (
          <button key={c} onClick={() => setCols(c)} className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${cols === c ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}><Columns3 className="h-3.5 w-3.5" /> {c} 列</button>
        ))}
        <span className="text-xs font-medium text-[#79747e] ml-2">首项跨列</span>
        {[1, 2, 3].map((s) => (
          <button key={s} onClick={() => setSpan(s)} className={`rounded-full px-3 py-1.5 text-xs font-medium ${span === s ? "bg-[#eaddff] text-[#21005d]" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>span {s}</button>
        ))}
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={i === 0 ? { gridColumn: `span ${Math.min(span, cols)}` } : undefined} className={`flex h-20 items-center justify-center rounded-[18px] font-semibold ${i === 0 ? "bg-[#6750a4] text-white" : i % 3 === 0 ? "bg-[#eaddff] text-[#21005d]" : "bg-white border border-[#e6e0e9] text-[#49454f]"}`}>
            {i === 0 ? `跨 ${span} 列` : `#${i + 1}`}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function ContainerDemo() {
  const [device, setDevice] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const widths = { mobile: "max-w-[375px]", tablet: "max-w-[640px]", desktop: "max-w-full" };
  return (
    <SectionCard id="responsive-container" title="响应式容器" en="Responsive Container" desc="断点容器宽度切换：手机 375 / 平板 640 / 桌面全宽，内容自动居中。" code={`<div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
  响应式容器
</div>`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {([{ id: "mobile", label: "手机", Icon: Smartphone, w: "375px" }, { id: "tablet", label: "平板", Icon: Tablet, w: "640px" }, { id: "desktop", label: "桌面", Icon: Monitor, w: "全宽" }] as const).map(({ id, label, Icon, w }) => (
          <button key={id} onClick={() => setDevice(id)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium ${device === id ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}><Icon className="h-4 w-4" /> {label} · {w}</button>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-[#79747e]"><Maximize2 className="h-3.5 w-3.5" /> 居中 + 响应式边距</span>
      </div>
      <div className="rounded-[20px] border border-[#ece6f0] bg-white p-3">
        <div className={`mx-auto ${widths[device]} transition-all duration-500 rounded-[16px] bg-gradient-to-r from-[#eaddff] via-[#f3edf7] to-[#d3e3fd] p-5 text-center`}>
          <p className="font-semibold text-[#1d1b20]">{device === "mobile" ? "手机容器" : device === "tablet" ? "平板容器" : "桌面容器"}</p>
          <p className="mt-1 text-xs text-[#49454f]">{device === "mobile" ? "max-w-[375px] · 单列布局" : device === "tablet" ? "max-w-[640px] · 双列布局" : "max-w-full · 多列布局"}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-10 rounded-xl bg-white/80" /><div className="h-10 rounded-xl bg-white/80" /><div className="h-10 rounded-xl bg-white/80" />
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["xs 0", "sm 640", "md 768", "lg 1024", "xl 1280", "2xl 1536"].map((b) => (
          <span key={b} className="rounded-full bg-white border border-[#e6e0e9] px-3 py-1.5 text-center font-mono text-[11px] text-[#49454f]">{b}</span>
        ))}
      </div>
    </SectionCard>
  );
}

function CardDemo() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <SectionCard id="card" title="卡片" en="Card" desc="M3 三种卡片：Elevated 浮起 / Filled 填充 / Outlined 描边，28px 大圆角。" code={`<div className="rounded-[28px] bg-[#f3edf7] p-6 shadow-elevated">
  卡片内容
</div>`}>
      <div className="grid gap-4 md:grid-cols-3">
        {/* Elevated */}
        <div className="group overflow-hidden rounded-[28px] bg-[#f3edf7] shadow-elevated transition hover:shadow-pop">
          <div className="h-32 bg-gradient-to-br from-[#6750a4] to-[#0b57d0] p-4 flex items-start justify-between">
            <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">Elevated</span>
            <button onClick={() => setLiked(!liked)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:scale-110"><Heart className={`h-4.5 w-4.5 ${liked ? "fill-white" : ""}`} /></button>
          </div>
          <div className="p-5">
            <h4 className="font-semibold text-[#1d1b20]">浮起卡片</h4>
            <p className="mt-1 text-sm leading-relaxed text-[#49454f]">带柔和阴影，悬停时阴影加深，适合重要内容。</p>
            <div className="mt-4 flex items-center gap-2">
              <MButton size="sm">查看详情</MButton>
              <MIconButton variant="outlined" onClick={() => setSaved(!saved)} className={saved ? "bg-[#eaddff] border-[#6750a4] text-[#6750a4]" : ""}><Star className={`h-4.5 w-4.5 ${saved ? "fill-[#6750a4]" : ""}`} /></MIconButton>
              <MIconButton variant="standard"><Share2 className="h-4.5 w-4.5" /></MIconButton>
            </div>
          </div>
        </div>
        {/* Filled */}
        <div className="overflow-hidden rounded-[28px] bg-[#eaddff]">
          <div className="p-5">
            <span className="rounded-full bg-white/60 px-2.5 py-1 text-[11px] font-medium text-[#21005d]">Filled</span>
            <h4 className="mt-3 font-semibold text-[#21005d]">填充卡片</h4>
            <p className="mt-1 text-sm leading-relaxed text-[#21005d]/75">Primary Container 填充，无阴影，适合次级内容分组。</p>
            <div className="mt-4 flex items-center gap-2">
              <Avatar name="陈" size={32} /><Avatar name="王" size={32} /><Avatar name="李" size={32} />
              <span className="ml-1 text-xs text-[#21005d]/70">+12 人协作</span>
            </div>
          </div>
          <div className="flex items-center justify-between bg-white/40 px-5 py-3 text-sm font-medium text-[#21005d]">
            <span>查看全部</span><ArrowRight className="h-4 w-4" />
          </div>
        </div>
        {/* Outlined */}
        <div className="overflow-hidden rounded-[28px] border border-[#cac4d0] bg-white">
          <div className="p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#f3edf7] px-2.5 py-1 text-[11px] font-medium text-[#6750a4]">Outlined</span>
              <MIconButton variant="standard"><MoreHorizontal className="h-5 w-5" /></MIconButton>
            </div>
            <h4 className="mt-2 font-semibold text-[#1d1b20]">描边卡片</h4>
            <p className="mt-1 text-sm leading-relaxed text-[#49454f]">1px Outline 描边，适合列表与表单中的轻量容器。</p>
            <div className="mt-4 space-y-2">
              {["设计稿 v2.4", "原型评审", "开发交付"].map((t) => (
                <div key={t} className="flex items-center gap-2 rounded-full bg-[#f7f2fa] px-3 py-1.5 text-xs text-[#49454f]"><span className="h-1.5 w-1.5 rounded-full bg-[#6750a4]" /> {t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[20px] border border-[#ece6f0] bg-white p-4">
        <AlignLeft className="h-4 w-4 text-[#79747e]" /><AlignCenter className="h-4 w-4 text-[#79747e]" /><AlignRight className="h-4 w-4 text-[#79747e]" />
        <span className="text-xs text-[#79747e]">卡片圆角 28px · 内边距 20-24px · 悬停浮起动画</span>
        <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#6750a4]"><LayoutGrid className="h-3.5 w-3.5" /> 3 种类型</span>
      </div>
    </SectionCard>
  );
}
