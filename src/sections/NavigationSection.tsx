import { useState } from "react";
import { Bell, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Check, FileText, Folder, Home, Inbox, LayoutGrid, MoreHorizontal, Plus, Search, Send, Settings, Star, Trash2, BarChart3, Download, Edit3, Eye, HelpCircle, LogOut, Printer, Share2, Shield, Zap } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, MIconButton, Avatar, BadgeDot, useToast, useClickOutside } from "../components/primitives";

export default function NavigationSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="navigation" index="06" title="导航" en="Navigation" desc="顶部菜单、侧边导航、操作菜单、标签页、面包屑、分页器与步骤条。" count={7} />
      <TopBarDemo />
      <SideNavDemo />
      <MenuDemo />
      <TabsDemo />
      <BreadcrumbDemo />
      <PaginationDemo />
      <StepperDemo />
    </div>
  );
}

function TopBarDemo() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const links = [{ id: "home", label: "首页" }, { id: "components", label: "组件" }, { id: "docs", label: "文档" }, { id: "community", label: "社区" }];
  return (
    <SectionCard id="top-bar" title="顶部菜单" en="Top App Bar" desc="标准 / 居中 / 滚动三种顶部栏，胶囊导航项与搜索框。" code={`<TopAppBar
  title="Capsule UI"
  navigationIcon={<Menu />}
  actions={[<Bell />, <Avatar />]}
/>`}>
      <div className="space-y-4">
        <div className="overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white shadow-card">
          <div className="flex h-16 items-center gap-2 px-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6750a4] text-white"><LayoutGrid className="h-5 w-5" /></span>
            <span className="font-bold text-[#1d1b20]">Capsule UI</span>
            <nav className="ml-4 hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <button key={l.id} onClick={() => setActive(l.id)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${active === l.id ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>{l.label}</button>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="hidden h-10 w-44 items-center gap-2 rounded-full bg-[#f3edf7] px-3.5 text-sm text-[#79747e] lg:flex"><Search className="h-4 w-4" /> 搜索…</div>
              <BadgeDot count={3}><MIconButton><Bell className="h-5 w-5" /></MIconButton></BadgeDot>
              <Avatar name="林" size={36} />
            </div>
          </div>
          <div className="flex gap-1 overflow-x-auto px-4 pb-3 md:hidden no-scrollbar">
            {links.map((l) => <button key={l.id} onClick={() => setActive(l.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${active === l.id ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f]"}`}>{l.label}</button>)}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[20px] bg-[#6750a4] p-5 text-white">
            <p className="text-xs font-medium uppercase tracking-wider text-white/70">居中顶部栏 Center Aligned</p>
            <div className="mt-3 flex items-center justify-between">
              <MIconButton variant="standard" className="text-white hover:bg-white/15"><ChevronLeft className="h-5 w-5" /></MIconButton>
              <span className="font-semibold">详情页标题</span>
              <MIconButton variant="standard" className="text-white hover:bg-white/15"><MoreHorizontal className="h-5 w-5" /></MIconButton>
            </div>
          </div>
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#79747e]">滚动顶部栏 Scroll</p>
            <div className="mt-3 flex items-center gap-2">
              <button onClick={() => setScrolled(!scrolled)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${scrolled ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4]"}`}>{scrolled ? "已滚动 · 浮起阴影" : "模拟滚动"}</button>
              <span className={`text-xs text-[#79747e] transition ${scrolled ? "opacity-100" : "opacity-60"}`}>滚动时显示阴影与底色</span>
            </div>
            <div className={`mt-3 h-2 rounded-full bg-[#ece6f0] transition ${scrolled ? "shadow-elevated bg-[#eaddff]" : ""}`} />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function SideNavDemo() {
  const [active, setActive] = useState("inbox");
  const [rail, setRail] = useState(false);
  const items = [
    { id: "inbox", label: "收件箱", Icon: Inbox, badge: 12 },
    { id: "starred", label: "已加星标", Icon: Star },
    { id: "sent", label: "已发送", Icon: Send },
    { id: "drafts", label: "草稿", Icon: FileText, badge: 3 },
    { id: "trash", label: "回收站", Icon: Trash2 },
  ];
  return (
    <SectionCard id="side-nav" title="侧边导航" en="Navigation Drawer" desc="标准抽屉与导航栏（Rail）两种形态，胶囊选中指示器。" code={`<NavigationDrawer
  items={[{ icon: <Inbox />, label: "收件箱" }]}
  active="inbox"
/>`}>
      <div className="mb-4 flex items-center gap-2">
        <button onClick={() => setRail(!rail)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${rail ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{rail ? "导航栏 Rail" : "标准抽屉 Drawer"}</button>
        <span className="text-xs text-[#79747e]">点击切换形态</span>
      </div>
      <div className="flex overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white">
        {rail ? (
          <div className="flex w-[76px] shrink-0 flex-col items-center gap-1 border-r border-[#ece6f0] py-4">
            <button className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#6750a4] text-white shadow-elevated"><Plus className="h-6 w-6" /></button>
            {items.map(({ id, label, Icon, badge }) => (
              <button key={id} onClick={() => setActive(id)} className="flex w-full flex-col items-center gap-1 py-2">
                <span className={`relative flex h-9 w-14 items-center justify-center rounded-full transition ${active === id ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                  <Icon className="h-5 w-5" />
                  {badge && <span className="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b3261e] px-0.5 text-[9px] font-bold text-white">{badge}</span>}
                </span>
                <span className={`text-[10px] ${active === id ? "font-semibold text-[#21005d]" : "text-[#49454f]"}`}>{label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="w-52 shrink-0 border-r border-[#ece6f0] p-3">
            <div className="mb-3 flex items-center gap-2 px-2">
              <Avatar name="林" size={36} />
              <div className="min-w-0"><p className="truncate text-sm font-semibold text-[#1d1b20]">林小满</p><p className="truncate text-[11px] text-[#79747e]">lin@capsule.ui</p></div>
            </div>
            {items.map(({ id, label, Icon, badge }) => (
              <button key={id} onClick={() => setActive(id)} className={`mb-1 flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${active === id ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                <Icon className="h-5 w-5 shrink-0" /> <span className="flex-1 text-left">{label}</span>
                {badge && <span className="rounded-full bg-[#6750a4] px-2 py-0.5 text-[11px] font-bold text-white">{badge}</span>}
              </button>
            ))}
            <div className="mt-3 border-t border-[#ece6f0] pt-3">
              <button className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm text-[#49454f] hover:bg-[#f3edf7]"><Settings className="h-5 w-5" /> 设置</button>
              <button className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm text-[#49454f] hover:bg-[#f3edf7]"><HelpCircle className="h-5 w-5" /> 帮助</button>
            </div>
          </div>
        )}
        <div className="min-w-0 flex-1 p-5">
          <h4 className="font-semibold text-[#1d1b20]">{items.find((i) => i.id === active)?.label}</h4>
          <p className="mt-0.5 text-xs text-[#79747e]">{rail ? "导航栏形态 · 图标 + 小标签" : "标准抽屉形态 · 图标 + 文字 + 徽标"}</p>
          <div className="mt-4 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 rounded-[16px] border border-[#ece6f0] bg-[#f7f2fa]/60 p-3">
                <Avatar name={["陈", "王", "李"][i - 1]} size={36} />
                <div className="min-w-0 flex-1"><div className="h-2.5 w-2/3 rounded-full bg-[#e6e0e9]" /><div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#ece6f0]" /></div>
                <span className="font-mono text-[11px] text-[#79747e]">10:{20 + i}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function MenuDemo() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const ref2 = useClickOutside<HTMLDivElement>(() => setOpen2(false));
  const items = [
    { label: "编辑", Icon: Edit3, shortcut: "⌘E" },
    { label: "复制", Icon: FileText, shortcut: "⌘C" },
    { label: "分享", Icon: Share2, shortcut: "⌘S" },
    { label: "打印", Icon: Printer, shortcut: "⌘P" },
    { label: "删除", Icon: Trash2, danger: true },
  ];
  return (
    <SectionCard id="menu" title="操作菜单" en="Menu" desc="下拉菜单与上下文菜单，支持图标、快捷键与危险操作。" code={`<Menu
  items={[
    { label: "编辑", icon: <Edit3 />, shortcut: "⌘E" },
    { label: "删除", danger: true },
  ]}
/>`}>
      <div className="flex flex-wrap items-start gap-6">
        <div ref={ref} className="relative">
          <MButton variant="outlined" icon={<ChevronDown className="h-4 w-4" />} onClick={() => setOpen(!open)}>操作菜单</MButton>
          {open && (
            <div className="animate-scale-in absolute left-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white p-1.5 shadow-pop">
              {items.map(({ label, Icon, shortcut, danger }) => (
                <button key={label} onClick={() => { setOpen(false); toast({ title: `${label}已执行`, desc: danger ? "危险操作" : undefined }); }} className={`flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-sm transition ${danger ? "text-[#b3261e] hover:bg-[#f9dedc]" : "text-[#1d1b20] hover:bg-[#f3edf7]"}`}>
                  <Icon className="h-4.5 w-4.5 shrink-0" /> <span className="flex-1">{label}</span>
                  {shortcut && <span className="font-mono text-[11px] text-[#79747e]">{shortcut}</span>}
                </button>
              ))}
              <div className="my-1.5 h-px bg-[#ece6f0]" />
              <button onClick={() => { setOpen(false); toast({ title: "已退出登录" }); }} className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-sm text-[#49454f] hover:bg-[#f3edf7]"><LogOut className="h-4.5 w-4.5" /> 退出登录</button>
            </div>
          )}
        </div>
        <div ref={ref2} className="relative">
          <MIconButton variant="outlined" onClick={() => setOpen2(!open2)}><MoreHorizontal className="h-5 w-5" /></MIconButton>
          {open2 && (
            <div className="animate-scale-in absolute right-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white p-1.5 shadow-pop">
              {[{ label: "查看详情", Icon: Eye }, { label: "下载", Icon: Download }, { label: "收藏", Icon: Star }, { label: "举报", Icon: Shield }].map(({ label, Icon }) => (
                <button key={label} onClick={() => { setOpen2(false); toast({ title: label }); }} className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-sm text-[#1d1b20] hover:bg-[#f3edf7]"><Icon className="h-4.5 w-4.5" /> {label}</button>
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-[220px] rounded-[20px] bg-[#1d1b20] p-4 text-white">
          <p className="text-xs font-medium uppercase tracking-wider text-white/60">上下文菜单预览</p>
          <div className="mt-3 space-y-1">
            {["复制链接", "在新标签页打开", "添加到收藏"].map((t) => <button key={t} onClick={() => toast({ title: t })} className="flex w-full items-center gap-2 rounded-full px-3 py-2 text-left text-sm text-white/90 hover:bg-white/10"><Check className="h-3.5 w-3.5 text-[#a8c7fa]" /> {t}</button>)}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function TabsDemo() {
  const [tab, setTab] = useState("overview");
  const [scrollTab, setScrollTab] = useState("all");
  const tabs = [{ id: "overview", label: "概览", Icon: BarChart3 }, { id: "files", label: "文件", Icon: Folder }, { id: "activity", label: "动态", Icon: Zap }, { id: "settings", label: "设置", Icon: Settings }];
  const scrollTabs = ["全部", "设计", "开发", "产品", "运营", "市场", "数据", "用户研究", "品牌"];
  return (
    <SectionCard id="tabs" title="标签页" en="Tabs" desc="标准标签页与可滚动标签页，胶囊指示器滑动动画。" code={`<Tabs
  tabs={["概览", "文件", "动态"]}
  active="overview"
/>`}>
      <div className="space-y-6">
        <div>
          <div className="flex gap-1 border-b border-[#e6e0e9]">
            {tabs.map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setTab(id)} className={`relative flex items-center gap-2 px-5 py-3 text-sm font-medium transition ${tab === id ? "text-[#6750a4]" : "text-[#49454f] hover:text-[#1d1b20]"}`}>
                <Icon className="h-4 w-4" /> {label}
                {tab === id && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-[#6750a4]" />}
              </button>
            ))}
          </div>
          <div className="animate-fade-in py-4 text-sm text-[#49454f]" key={tab}>
            {tab === "overview" && "概览面板：展示项目关键指标与最近动态。"}
            {tab === "files" && "文件列表：共 24 个文件，支持拖拽上传与版本管理。"}
            {tab === "activity" && "动态时间线：记录团队成员的操作历史。"}
            {tab === "settings" && "设置面板：管理项目权限、通知与集成。"}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#79747e]">可滚动标签页</p>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {scrollTabs.map((t) => (
              <button key={t} onClick={() => setScrollTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${scrollTab === t ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f] hover:bg-[#f3edf7]"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#49454f]">指示器 3px · 圆角全圆</span>
          <span className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#49454f]">当前：{tabs.find((t) => t.id === tab)?.label} / {scrollTab}</span>
        </div>
      </div>
    </SectionCard>
  );
}

function BreadcrumbDemo() {
  const [path, setPath] = useState(2);
  const crumbs = ["首页", "项目", "设计系统", "组件库"];
  return (
    <SectionCard id="breadcrumb" title="面包屑" en="Breadcrumb" desc="层级路径导航，支持可点击切换与省略折叠。" code={`<Breadcrumb
  items={["首页", "项目", "组件库"]}
  current="按钮"
/>`}>
      <div className="space-y-5">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm">
          {crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-1.5">
              <button onClick={() => setPath(i)} className={`rounded-full px-2.5 py-1.5 font-medium transition ${path === i ? "bg-[#eaddff] text-[#21005d]" : "text-[#6750a4] hover:bg-[#f3edf7]"}`}>{c}</button>
              {i < crumbs.length - 1 && <ChevronRight className="h-4 w-4 text-[#79747e]" />}
            </span>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-4">
          <nav className="flex items-center gap-1.5 rounded-full bg-white border border-[#ece6f0] px-3 py-2 text-sm">
            <Home className="h-4 w-4 text-[#6750a4]" />
            <ChevronRight className="h-3.5 w-3.5 text-[#79747e]" />
            <span className="text-[#6750a4]">文档</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#79747e]" />
            <span className="rounded-full bg-[#f3edf7] px-2 py-0.5 text-xs font-medium text-[#49454f]">···</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#79747e]" />
            <span className="font-semibold text-[#1d1b20]">按钮组件</span>
          </nav>
          <span className="text-xs text-[#79747e]">当前层级：{crumbs[path]}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["带图标", "省略折叠", "当前页高亮"].map((t) => <span key={t} className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#49454f]">{t}</span>)}
        </div>
      </div>
    </SectionCard>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const [page2, setPage2] = useState(1);
  const total = 10;
  const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const visible = pages.filter((p) => p === 1 || p === total || Math.abs(p - page) <= 1 || (page <= 3 && p <= 3) || (page >= total - 2 && p >= total - 2));
  const withEllipsis: (number | string)[] = [];
  visible.forEach((p, i) => { if (i > 0 && p - visible[i - 1] > 1) withEllipsis.push("…"); withEllipsis.push(p); });
  return (
    <SectionCard id="pagination" title="分页器" en="Pagination" desc="胶囊页码：上一页 / 下一页 / 省略号 / 每页条数。" code={`<Pagination
  page={2} total={10}
  onChange={setPage}
/>`}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="flex h-10 items-center gap-1 rounded-full px-3 text-sm font-medium text-[#6750a4] transition hover:bg-[#f3edf7] disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> 上一页</button>
          {withEllipsis.map((p, i) => p === "…" ? <span key={`e${i}`} className="px-1 text-[#79747e]">…</span> : (
            <button key={p} onClick={() => setPage(p as number)} className={`h-10 w-10 rounded-full text-sm font-medium transition ${page === p ? "bg-[#6750a4] text-white shadow-elevated" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>{p}</button>
          ))}
          <button disabled={page === total} onClick={() => setPage(page + 1)} className="flex h-10 items-center gap-1 rounded-full px-3 text-sm font-medium text-[#6750a4] transition hover:bg-[#f3edf7] disabled:opacity-40">下一页 <ChevronRight className="h-4 w-4" /></button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-white border border-[#ece6f0] p-3">
          <span className="text-xs text-[#79747e]">第 {(page2 - 1) * 10 + 1}–{page2 * 10} 条，共 128 条</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage2(1)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronsLeft className="h-4 w-4" /></button>
            <button onClick={() => setPage2(Math.max(1, page2 - 1))} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronLeft className="h-4 w-4" /></button>
            {[1, 2, 3].map((p) => <button key={p} onClick={() => setPage2(p)} className={`h-9 w-9 rounded-full text-sm font-medium ${page2 === p ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>{p}</button>)}
            <button onClick={() => setPage2(Math.min(13, page2 + 1))} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronRight className="h-4 w-4" /></button>
            <button onClick={() => setPage2(13)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronsRight className="h-4 w-4" /></button>
          </div>
          <span className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#49454f]">10 条/页</span>
        </div>
        <p className="text-center text-sm text-[#49454f]">当前页码：<strong className="text-[#6750a4]">{page}</strong> / {total}</p>
      </div>
    </SectionCard>
  );
}

function StepperDemo() {
  const [step, setStep] = useState(1);
  const [step2, setStep2] = useState(0);
  const steps = ["填写信息", "选择套餐", "确认支付", "完成"];
  const steps2 = ["创建项目", "邀请成员", "配置权限", "上线发布"];
  return (
    <SectionCard id="stepper" title="步骤条" en="Stepper" desc="横向与竖向步骤条：已完成 / 进行中 / 待完成三种状态。" code={`<Stepper
  steps={["填写信息", "选择套餐", "完成"]}
  current={1}
/>`}>
      <div className="space-y-8">
        <div>
          <div className="flex items-start">
            {steps.map((s, i) => (
              <div key={s} className="flex flex-1 items-start last:flex-none">
                <button onClick={() => setStep(i)} className="flex flex-col items-center gap-2">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition ${i < step ? "bg-[#6750a4] text-white" : i === step ? "bg-[#eaddff] text-[#21005d] ring-4 ring-[#6750a4]/15" : "bg-[#f3edf7] text-[#79747e]"}`}>
                    {i < step ? <Check className="h-5 w-5" /> : i + 1}
                  </span>
                  <span className={`whitespace-nowrap text-xs font-medium ${i === step ? "text-[#21005d]" : "text-[#79747e]"}`}>{s}</span>
                </button>
                {i < steps.length - 1 && <div className={`mx-2 mt-5 h-[3px] flex-1 rounded-full ${i < step ? "bg-[#6750a4]" : "bg-[#e6e0e9]"}`} />}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <MButton size="sm" variant="outlined" disabled={step === 0} onClick={() => setStep(step - 1)}>上一步</MButton>
            <span className="text-sm text-[#49454f]">步骤 {step + 1} / {steps.length} · {steps[step]}</span>
            <MButton size="sm" variant="filled" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>{step === steps.length - 1 ? "完成" : "下一步"}</MButton>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#79747e]">竖向步骤条</p>
            <div className="space-y-0">
              {steps2.map((s, i) => (
                <div key={s} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <button onClick={() => setStep2(i)} className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold transition ${i < step2 ? "bg-[#6750a4] text-white" : i === step2 ? "bg-[#eaddff] text-[#21005d] ring-4 ring-[#6750a4]/15" : "bg-[#f3edf7] text-[#79747e]"}`}>{i < step2 ? <Check className="h-4 w-4" /> : i + 1}</button>
                    {i < steps2.length - 1 && <div className={`my-1 w-[3px] flex-1 rounded-full ${i < step2 ? "bg-[#6750a4]" : "bg-[#e6e0e9]"}`} style={{ minHeight: 28 }} />}
                  </div>
                  <div className="pb-5">
                    <p className={`text-sm font-semibold ${i === step2 ? "text-[#21005d]" : "text-[#1d1b20]"}`}>{s}</p>
                    <p className="mt-0.5 text-xs text-[#79747e]">{i < step2 ? "已完成" : i === step2 ? "进行中" : "待完成"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[20px] bg-[#f3edf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#79747e]">状态说明</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6750a4] text-white"><Check className="h-4 w-4" /></span><span className="text-sm text-[#49454f]">已完成 — 实心主色 + 对勾</span></div>
              <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eaddff] font-semibold text-[#21005d] ring-4 ring-[#6750a4]/15">2</span><span className="text-sm text-[#49454f]">进行中 — 浅色填充 + 光晕</span></div>
              <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-semibold text-[#79747e]">3</span><span className="text-sm text-[#49454f]">待完成 — 灰色填充</span></div>
            </div>
            <div className="mt-5 flex gap-2">
              <MButton size="sm" variant="tonal" onClick={() => setStep2(0)}>重置</MButton>
              <MButton size="sm" variant="filled" onClick={() => setStep2(Math.min(steps2.length - 1, step2 + 1))}>推进步骤</MButton>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
