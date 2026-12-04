import { useState } from "react";
import { Bell, Calendar, Camera, Check, Copy, ExternalLink, Heart, Home, Link2, Mail, MapPin, Music, Search, Settings, Star, User, Video, Quote, Braces, Minus, Plus, ArrowRight, CheckCircle2, XCircle, Info, AlertTriangle, Bookmark, Download, Filter, Globe, Headphones, Image as ImageIcon, Lock, Mic, Moon, Phone, Play, Send, Share2, Sun, Trash2, Upload, Wifi, Zap, Eye, MoreHorizontal, Clock, Shield, Sparkles, Users } from "lucide-react";
import { SectionCard, CategoryHeader, useToast } from "../components/primitives";

export default function TypographySection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="typography" index="01" title="排版与文本" en="Typography" desc="Google Sans 排版体系 — 层级、引用、代码与可复制文本，胶囊圆角与 M3 字阶。" count={7} />

      {/* 排版文本 */}
      <SectionCard id="type-scale" title="排版文本" en="Typography" desc="M3 五级字阶：Display / Headline / Title / Body / Label，配合 Google Sans 与中文思源黑体。" code={`<h1 className="text-5xl font-bold tracking-tight">Display 大标题</h1>
<h2 className="text-3xl font-semibold">Headline 标题</h2>
<p className="text-base leading-relaxed">Body 正文文本</p>
<span className="text-xs uppercase tracking-widest">Label 标签</span>`}>
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="w-28 shrink-0 font-mono text-[11px] text-[#79747e]">Display / 57</span>
            <h1 className="text-4xl font-bold tracking-tight text-[#1d1b20] sm:text-5xl">设计无处不在</h1>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="w-28 shrink-0 font-mono text-[11px] text-[#79747e]">Headline / 32</span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1d1b20]">胶囊风格组件库</h2>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="w-28 shrink-0 font-mono text-[11px] text-[#79747e]">Title / 22</span>
            <h3 className="text-[22px] font-semibold text-[#1d1b20]">Material 3 · Material You</h3>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="w-28 shrink-0 font-mono text-[11px] text-[#79747e]">Body / 16</span>
            <p className="max-w-xl text-base leading-relaxed text-[#49454f]">正文文本用于承载主要阅读内容，行高 1.6，颜色为 On Surface Variant。胶囊圆角、柔和阴影与动态配色共同构成 Google 风格的视觉语言。</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="w-28 shrink-0 font-mono text-[11px] text-[#79747e]">Label / 14</span>
            <span className="text-sm font-medium text-[#1d1b20]">标签文字</span>
            <span className="text-xs uppercase tracking-[0.12em] text-[#79747e]">Caption 说明</span>
            <span className="font-mono text-xs text-[#6750a4]">Mono 等宽 12</span>
          </div>
        </div>
      </SectionCard>

      {/* 引用块 */}
      <SectionCard id="blockquote" title="引用块" en="Blockquote" desc="左侧胶囊竖条 + 浅色容器，适合引言、用户评价与重点提示。" code={`<blockquote className="rounded-r-[20px] border-l-4 border-[#6750a4] bg-[#f3edf7] p-5">
  <p className="text-base italic">“设计是无声的语言。”</p>
  <cite>— Dieter Rams</cite>
</blockquote>`}>
        <div className="grid gap-4 md:grid-cols-2">
          <blockquote className="relative rounded-r-[20px] border-l-4 border-[#6750a4] bg-white p-5 shadow-card">
            <Quote className="absolute right-4 top-4 h-6 w-6 text-[#eaddff]" />
            <p className="pr-8 text-[15px] leading-relaxed text-[#1d1b20]">“胶囊风格让界面更柔和、更亲切。圆角即是情感，Google 的 Material You 正是这样理解设计的。”</p>
            <footer className="mt-3 flex items-center gap-2 text-sm text-[#49454f]"><span className="h-px w-6 bg-[#cac4d0]" /> 产品设计师 · 林小满</footer>
          </blockquote>
          <blockquote className="relative rounded-[20px] bg-[#6750a4] p-5 text-white shadow-elevated">
            <Quote className="absolute right-4 top-4 h-6 w-6 text-white/25" />
            <p className="pr-8 text-[15px] leading-relaxed">Less, but better. 少即是多，好的设计经得起时间检验。</p>
            <footer className="mt-3 flex items-center gap-2 text-sm text-white/80"><span className="h-px w-6 bg-white/40" /> Dieter Rams</footer>
          </blockquote>
        </div>
      </SectionCard>

      {/* 代码展示 */}
      <CodeDemo />

      {/* 可复制文本 */}
      <CopyableDemo />

      {/* 文本链接 */}
      <SectionCard id="text-link" title="文本链接" en="Text Link" desc="M3 文本按钮式链接：主色、带图标、下划线、禁用四种形态，悬停显示状态层。" code={`<a className="text-[#6750a4] underline-offset-4 hover:underline">文本链接</a>
<a className="inline-flex items-center gap-1">带图标 <ExternalLink /></a>`}>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href="#" onClick={(e) => e.preventDefault()} className="text-[15px] font-medium text-[#6750a4] underline-offset-4 transition hover:underline">默认链接</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#6750a4] underline-offset-4 hover:underline">带图标 <ExternalLink className="h-4 w-4" /></a>
          <a href="#" onClick={(e) => e.preventDefault()} className="text-[15px] font-medium text-[#6750a4] decoration-2 underline-offset-4 hover:underline">粗下划线</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#6750a4]"><Link2 className="h-4 w-4" /> 锚点链接</a>
          <span className="cursor-not-allowed text-[15px] font-medium text-[#1d1b20]/38">禁用链接</span>
        </div>
        <p className="mt-4 text-sm text-[#49454f]">更多内容请查看 <a href="#buttons" className="font-medium text-[#6750a4] underline-offset-4 hover:underline">按钮组件</a> 与 <a href="#data-table" className="font-medium text-[#6750a4] underline-offset-4 hover:underline">表格组件</a>。</p>
      </SectionCard>

      {/* 图标 */}
      <IconsDemo />

      {/* 分割线 */}
      <SectionCard id="divider" title="分割线" en="Divider" desc="水平 / 垂直 / 带文字 / 带图标四种分割线，M3 Outline Variant 颜色。" code={`<hr className="border-[#e6e0e9]" />
<div className="flex items-center gap-3"><hr className="flex-1"/><span>或</span><hr className="flex-1"/></div>`}>
        <div className="space-y-6">
          <div>
            <p className="mb-2 font-mono text-[11px] text-[#79747e]">水平分割线</p>
            <div className="rounded-2xl border border-[#ece6f0] bg-white p-4">
              <p className="text-sm">第一段内容</p>
              <hr className="my-3 border-[#e6e0e9]" />
              <p className="text-sm">第二段内容</p>
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[11px] text-[#79747e]">带文字分割线</p>
            <div className="flex items-center gap-3">
              <hr className="flex-1 border-[#e6e0e9]" /><span className="rounded-full bg-[#f3edf7] px-3 py-1 text-xs font-medium text-[#49454f]">或</span><hr className="flex-1 border-[#e6e0e9]" />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="mb-2 font-mono text-[11px] text-[#79747e]">垂直分割线</p>
              <div className="flex h-10 items-center gap-4 text-sm font-medium text-[#6750a4]">
                <span>首页</span><span className="h-5 w-px bg-[#cac4d0]" /><span>发现</span><span className="h-5 w-px bg-[#cac4d0]" /><span>我的</span>
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] text-[#79747e]">带图标分割线</p>
              <div className="flex items-center gap-3">
                <hr className="flex-1 border-[#e6e0e9]" /><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eaddff] text-[#6750a4]"><Sparkles className="h-4 w-4" /></span><hr className="flex-1 border-[#e6e0e9]" />
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function CodeDemo() {
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const code = `// Capsule Button — M3 Filled
import { MButton } from "@capsule/ui";

export default function Demo() {
  return (
    <MButton variant="filled" size="md" icon={<Plus />}>
      新建项目
    </MButton>
  );
}`;
  return (
    <SectionCard id="code-block" title="代码展示" en="Code Block" desc="深色代码容器 + 语言标签 + 一键复制，适合文档与示例说明。" code={`<pre className="rounded-[20px] bg-[#1d1b20] p-5 font-mono text-[13px] text-[#eaddff]">
  <code>{'// 示例代码'}</code>
</pre>`}>
      <div className="overflow-hidden rounded-[20px] bg-[#1d1b20] shadow-elevated">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-xs text-white/60">Demo.tsx</span>
          </div>
          <button onClick={async () => { try { await navigator.clipboard.writeText(code); } catch {} setCopied(true); toast({ title: "代码已复制到剪贴板" }); setTimeout(() => setCopied(false), 1500); }} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white transition hover:bg-white/20">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "已复制" : "复制"}
          </button>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-[#eaddff]"><code>{code}</code></pre>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["tsx", "css", "json", "bash"].map((l, i) => (
          <span key={l} className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${i === 0 ? "bg-[#6750a4] text-white" : "bg-white text-[#49454f] border border-[#cac4d0]"}`}>{l}</span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-[#49454f]"><Braces className="h-3.5 w-3.5" /> 支持语法高亮 · 行号 · 复制</span>
      </div>
    </SectionCard>
  );
}

function CopyableDemo() {
  const toast = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const items = [
    { id: "api", label: "API Key", value: "sk-capsule-9f3a2b7e1d4c" },
    { id: "link", label: "分享链接", value: "https://capsule.ui/share/m3-design" },
    { id: "code", label: "邀请码", value: "CAPSULE-2026-GOOGLE" },
  ];
  const copy = async (it: typeof items[0]) => {
    try { await navigator.clipboard.writeText(it.value); } catch {}
    setCopiedId(it.id); toast({ title: "已复制", desc: it.value });
    setTimeout(() => setCopiedId(null), 1500);
  };
  return (
    <SectionCard id="copyable" title="可复制文本" en="Copyable Text" desc="点击胶囊按钮一键复制，复制成功后显示勾选反馈与轻量消息提示。" code={`<CopyableText value="sk-capsule-xxxx" label="API Key" />`}>
      <div className="space-y-3">
        {items.map((it) => (
          <div key={it.id} className="flex flex-wrap items-center gap-3 rounded-full border border-[#e6e0e9] bg-white py-2 pl-5 pr-2">
            <span className="w-20 shrink-0 text-xs font-medium text-[#79747e]">{it.label}</span>
            <code className="min-w-0 flex-1 truncate font-mono text-sm text-[#1d1b20]">{it.value}</code>
            <button onClick={() => copy(it)} className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition ${copiedId === it.id ? "bg-[#146c2e] text-white" : "bg-[#f3edf7] text-[#6750a4] hover:bg-[#eaddff]"}`}>
              {copiedId === it.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copiedId === it.id ? "已复制" : "复制"}
            </button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function IconsDemo() {
  const toast = useToast();
  const [active, setActive] = useState("Home");
  const groups: { name: string; icons: { name: string; Icon: any }[] }[] = [
    { name: "导航", icons: [{ name: "Home", Icon: Home }, { name: "Search", Icon: Search }, { name: "Settings", Icon: Settings }, { name: "User", Icon: User }, { name: "Users", Icon: Users }, { name: "Menu", Icon: MoreHorizontal }] },
    { name: "操作", icons: [{ name: "Plus", Icon: Plus }, { name: "Minus", Icon: Minus }, { name: "Check", Icon: Check }, { name: "X", Icon: XCircle }, { name: "Trash", Icon: Trash2 }, { name: "Upload", Icon: Upload }, { name: "Download", Icon: Download }, { name: "Share", Icon: Share2 }, { name: "Send", Icon: Send }, { name: "Filter", Icon: Filter }] },
    { name: "媒体", icons: [{ name: "Camera", Icon: Camera }, { name: "Video", Icon: Video }, { name: "Music", Icon: Music }, { name: "Image", Icon: ImageIcon }, { name: "Play", Icon: Play }, { name: "Mic", Icon: Mic }, { name: "Headphones", Icon: Headphones }] },
    { name: "状态", icons: [{ name: "Heart", Icon: Heart }, { name: "Star", Icon: Star }, { name: "Bell", Icon: Bell }, { name: "Bookmark", Icon: Bookmark }, { name: "CheckCircle", Icon: CheckCircle2 }, { name: "Info", Icon: Info }, { name: "Alert", Icon: AlertTriangle }, { name: "Zap", Icon: Zap }] },
    { name: "其他", icons: [{ name: "Mail", Icon: Mail }, { name: "Phone", Icon: Phone }, { name: "MapPin", Icon: MapPin }, { name: "Calendar", Icon: Calendar }, { name: "Clock", Icon: Clock }, { name: "Globe", Icon: Globe }, { name: "Lock", Icon: Lock }, { name: "Eye", Icon: Eye }, { name: "Wifi", Icon: Wifi }, { name: "Sun", Icon: Sun }, { name: "Moon", Icon: Moon }, { name: "Shield", Icon: Shield }] },
  ];
  return (
    <SectionCard id="icons" title="图标" en="Icons" desc="Lucide 图标库，24px 网格、2px 描边。点击任意图标复制名称，支持 4 种尺寸与 5 种颜色。" code={`import { Home } from "lucide-react";
<Home className="h-6 w-6 text-[#6750a4]" />`}>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium text-[#79747e]">尺寸</span>
        {[16, 20, 24, 32].map((s) => (
          <span key={s} className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e6e0e9] text-[#6750a4]"><Home style={{ width: s, height: s }} /></span>
        ))}
        <span className="mx-1 h-6 w-px bg-[#cac4d0]" />
        <span className="text-xs font-medium text-[#79747e]">颜色</span>
        {["#6750a4", "#0b57d0", "#146c2e", "#b3261e", "#79747e"].map((c) => (
          <span key={c} className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#e6e0e9]" style={{ color: c }}><Star className="h-5 w-5" fill="currentColor" /></span>
        ))}
      </div>
      <div className="space-y-5">
        {groups.map((g) => (
          <div key={g.name}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#79747e]">{g.name}</p>
            <div className="flex flex-wrap gap-2">
              {g.icons.map(({ name, Icon }) => (
                <button key={name} onClick={() => { setActive(name); toast({ title: `已选择图标 ${name}`, desc: `<${name} />` }); }} className={`group flex flex-col items-center gap-1.5 rounded-2xl border px-3 py-3 transition ${active === name ? "border-[#6750a4] bg-[#eaddff] text-[#21005d]" : "border-[#ece6f0] bg-white text-[#49454f] hover:border-[#cac4d0] hover:bg-[#f7f2fa]"}`}>
                  <Icon className="h-5 w-5" />
                  <span className="font-mono text-[10px]">{name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl bg-[#1d1b20] px-4 py-3 font-mono text-xs text-[#eaddff]">
        <span className="text-white/50">当前选择：</span><span className="font-semibold text-white">&lt;{active} /&gt;</span>
        <button onClick={async () => { try { await navigator.clipboard.writeText(`<${active} />`); } catch {} toast({ title: "图标代码已复制" }); }} className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-white hover:bg-white/25"><Copy className="h-3 w-3" /> 复制</button>
        <span className="inline-flex items-center gap-1 text-white/60"><ArrowRight className="h-3 w-3" /> 共 40+ 图标</span>
      </div>
    </SectionCard>
  );
}
