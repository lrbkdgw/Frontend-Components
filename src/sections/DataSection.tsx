import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Bell, Check, ChevronDown, ChevronLeft, ChevronRight, Download, FileText, Filter, Heart, MoreHorizontal, Phone, Plus, Search, Settings, Share2, Star, User, Users, ZoomIn, Image as ImageIcon, FolderOpen, Mail, Calendar, MessageCircle, Sparkles, PackageOpen, WifiOff } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, MIconButton, Avatar, BadgeDot, Chip, useToast } from "../components/primitives";

const IMAGES = [
  { src: "https://images.pexels.com/photos/34434150/pexels-photo-34434150.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "几何建筑 · 蓝", alt: "Dynamic shot of colorful geometric architecture" },
  { src: "https://images.pexels.com/photos/2885683/pexels-photo-2885683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "彩色立面", alt: "Vibrant geometric facade" },
  { src: "https://images.pexels.com/photos/29114599/pexels-photo-29114599.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "极简条纹", alt: "Vertical striped building facade" },
  { src: "https://images.pexels.com/photos/31673591/pexels-photo-31673591.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "红色极简", alt: "Striking red building facade" },
  { src: "https://images.pexels.com/photos/30892556/pexels-photo-30892556.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "橙色几何", alt: "Orange geometric architecture" },
  { src: "https://images.pexels.com/photos/1029612/pexels-photo-1029612.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "红色纹理", alt: "Red textured building exterior" },
];

export default function DataSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="data" index="07" title="数据展示" en="Data Display" desc="头像、徽标、标签、表格、列表、折叠面板、图片预览与空状态。" count={8} />
      <AvatarDemo />
      <BadgeDemo />
      <ChipDemo />
      <TableDemo />
      <ListDemo />
      <CollapseDemo />
      <ImagePreviewDemo />
      <EmptyDemo />
    </div>
  );
}

function AvatarDemo() {
  const people = [
    { name: "林小满", role: "产品设计师", src: "https://i.pravatar.cc/80?img=47" },
    { name: "陈子昂", role: "前端工程师", src: "https://i.pravatar.cc/80?img=12" },
    { name: "王思远", role: "产品经理", src: "https://i.pravatar.cc/80?img=32" },
    { name: "李可乐", role: "运营", src: "https://i.pravatar.cc/80?img=5" },
    { name: "张小雨", role: "测试工程师", src: "https://i.pravatar.cc/80?img=44" },
  ];
  const [hover, setHover] = useState<string | null>(null);
  return (
    <SectionCard id="avatar" title="头像" en="Avatar" desc="图片 / 首字 / 图标三种头像，多种尺寸与堆叠组合。" code={`<Avatar src="/avatar.jpg" size={40} />
<Avatar name="林小满" size={40} />`}>
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">尺寸 Sizes</p>
          <div className="flex flex-wrap items-end gap-4">
            {[24, 32, 40, 56, 72].map((s) => (
              <div key={s} className="flex flex-col items-center gap-1.5">
                <Avatar name="林" size={s} />
                <span className="font-mono text-[11px] text-[#79747e]">{s}px</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">图片头像</p>
          <div className="flex flex-wrap gap-3">
            {people.map((p) => (
              <div key={p.name} className="flex flex-col items-center gap-1.5" onMouseEnter={() => setHover(p.name)} onMouseLeave={() => setHover(null)}>
                <Avatar name={p.name} src={p.src} size={48} />
                <span className="text-[11px] text-[#49454f]">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">堆叠组合 Avatar Group</p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex -space-x-2.5">
              {people.map((p) => <Avatar key={p.name} name={p.name} src={p.src} size={40} />)}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6750a4] text-xs font-bold text-white ring-2 ring-white">+9</span>
            </div>
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((n) => <Avatar key={n} name={n} size={36} />)}
            </div>
            <span className="text-sm text-[#49454f]">{hover ? `${hover} · ${people.find((p) => p.name === hover)?.role}` : "悬停查看成员信息"}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {["首字头像", "图标头像", "在线状态点", "堆叠 + 计数"].map((t) => <span key={t} className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#49454f]">{t}</span>)}
        </div>
      </div>
    </SectionCard>
  );
}

function BadgeDemo() {
  const [count, setCount] = useState(5);
  const [dotOn, setDotOn] = useState(true);
  return (
    <SectionCard id="badge" title="徽标与状态点" en="Badge & Dot" desc="数字徽标、红点与在线状态点，叠加在图标与头像上。" code={`<Badge count={5}>
  <Bell />
</Badge>
<Badge dot>
  <Avatar />
</Badge>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">数字徽标</p>
          <div className="flex flex-wrap items-center gap-5 rounded-[20px] bg-white border border-[#ece6f0] p-5">
            <BadgeDot count={count}><MIconButton variant="outlined"><Bell className="h-5 w-5" /></MIconButton></BadgeDot>
            <BadgeDot count={99}><MIconButton variant="outlined"><Mail className="h-5 w-5" /></MIconButton></BadgeDot>
            <BadgeDot count={1}><MIconButton variant="outlined"><MessageCircle className="h-5 w-5" /></MIconButton></BadgeDot>
            <div className="flex items-center gap-2">
              <button onClick={() => setCount(Math.max(0, count - 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4] font-bold">−</button>
              <span className="font-mono text-sm">{count}</span>
              <button onClick={() => setCount(count + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6750a4] text-white font-bold">+</button>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">状态点</p>
          <div className="flex flex-wrap items-center gap-5 rounded-[20px] bg-white border border-[#ece6f0] p-5">
            <span className="relative inline-flex"><Avatar name="林" size={44} /><span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#146c2e] ring-2 ring-white" /></span>
            <span className="relative inline-flex"><Avatar name="陈" size={44} /><span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#f9a825] ring-2 ring-white" /></span>
            <span className="relative inline-flex"><Avatar name="王" size={44} /><span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#79747e] ring-2 ring-white" /></span>
            <button onClick={() => setDotOn(!dotOn)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${dotOn ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4]"}`}>{dotOn ? "红点已开启" : "红点已关闭"}</button>
            {dotOn && <BadgeDot dot><MIconButton variant="outlined"><Bell className="h-5 w-5" /></MIconButton></BadgeDot>}
          </div>
          <div className="mt-3 flex gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c4eed0]/60 px-3 py-1.5 text-xs text-[#146c2e]"><span className="h-2 w-2 rounded-full bg-[#146c2e]" /> 在线</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffeed3] px-3 py-1.5 text-xs text-[#7a4a00]"><span className="h-2 w-2 rounded-full bg-[#f9a825]" /> 忙碌</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs text-[#79747e]"><span className="h-2 w-2 rounded-full bg-[#79747e]" /> 离线</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function ChipDemo() {
  const toast = useToast();
  const [filters, setFilters] = useState<string[]>(["设计"]);
  const [inputs, setInputs] = useState<string[]>(["Material 3", "胶囊风格"]);
  const toggle = (f: string) => setFilters((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  return (
    <SectionCard id="chip" title="标签" en="Chip / Tag" desc="Assist / Filter / Input / Suggestion 四种标签，支持选中与删除。" code={`<Chip icon={<Plus />} onClick={}>Assist</Chip>
<Chip selected>Filter 已选</Chip>
<Chip onClose>Input 可删</Chip>`}>
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">Assist 辅助标签</p>
          <div className="flex flex-wrap gap-2">
            <Chip icon={<Plus className="h-4 w-4" />}>新建</Chip>
            <Chip icon={<Download className="h-4 w-4" />}>导出</Chip>
            <Chip icon={<Share2 className="h-4 w-4" />}>分享</Chip>
            <Chip icon={<Calendar className="h-4 w-4" />}>日程</Chip>
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">Filter 筛选标签（可多选）</p>
          <div className="flex flex-wrap gap-2">
            {["设计", "开发", "产品", "运营", "市场", "数据"].map((f) => (
              <button key={f} onClick={() => toggle(f)} className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition ${filters.includes(f) ? "border-transparent bg-[#e8def8] text-[#1d192b]" : "border-[#79747e] bg-white text-[#49454f] hover:bg-[#f3edf7]"}`}>
                {filters.includes(f) && <Check className="h-4 w-4" />} {f}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#79747e]">已选：{filters.join("、") || "无"}</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">Input 输入标签（可删除）</p>
          <div className="flex flex-wrap items-center gap-2 rounded-[16px] border border-[#79747e] bg-white p-2">
            {inputs.map((t) => (
              <Chip key={t} selected onClose={() => setInputs(inputs.filter((x) => x !== t))}>{t}</Chip>
            ))}
            <input placeholder="输入后回车添加" className="min-w-[140px] flex-1 bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-[#79747e]" onKeyDown={(e) => { if (e.key === "Enter" && e.currentTarget.value.trim()) { setInputs([...inputs, e.currentTarget.value.trim()]); e.currentTarget.value = ""; } }} />
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">Suggestion 建议标签</p>
          <div className="flex flex-wrap gap-2">
            {["Material You", "动态配色", "Google Sans", "无障碍"].map((s) => (
              <button key={s} onClick={() => toast({ title: `已选择建议：${s}` })} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#cac4d0] bg-white px-3.5 text-sm text-[#49454f] transition hover:bg-[#f3edf7]"><Sparkles className="h-3.5 w-3.5 text-[#6750a4]" /> {s}</button>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

type Row = { id: number; name: string; role: string; status: "在线" | "忙碌" | "离线"; score: number; date: string };
const INITIAL_ROWS: Row[] = [
  { id: 1, name: "林小满", role: "产品设计师", status: "在线", score: 98, date: "2026-05-20" },
  { id: 2, name: "陈子昂", role: "前端工程师", status: "在线", score: 95, date: "2026-05-19" },
  { id: 3, name: "王思远", role: "产品经理", status: "忙碌", score: 92, date: "2026-05-18" },
  { id: 4, name: "李可乐", role: "运营", status: "离线", score: 88, date: "2026-05-17" },
  { id: 5, name: "张小雨", role: "测试工程师", status: "在线", score: 90, date: "2026-05-16" },
  { id: 6, name: "刘子涵", role: "后端工程师", status: "忙碌", score: 93, date: "2026-05-15" },
];

function TableDemo() {
  const toast = useToast();
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [sortKey, setSortKey] = useState<"score" | "name">("score");
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [selected, setSelected] = useState<number[]>([1, 3]);
  const [query, setQuery] = useState("");
  const sorted = [...rows].sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : -1) * sortDir).filter((r) => r.name.includes(query) || r.role.includes(query));
  const toggleSort = (k: "score" | "name") => { if (sortKey === k) setSortDir(sortDir === 1 ? -1 : 1); else { setSortKey(k); setSortDir(-1); } };
  const toggleRow = (id: number) => setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const statusColor = { "在线": "bg-[#c4eed0] text-[#146c2e]", "忙碌": "bg-[#ffeed3] text-[#7a4a00]", "离线": "bg-[#f3edf7] text-[#79747e]" };
  return (
    <SectionCard id="data-table" title="表格" en="Data Table" desc="可排序、可选择、可搜索的数据表格，胶囊状态标签。" code={`<DataTable
  columns={["姓名", "角色", "评分"]}
  data={rows} sortable selectable
/>`}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex h-10 items-center gap-2 rounded-full bg-white border border-[#e6e0e9] px-3.5">
          <Search className="h-4 w-4 text-[#79747e]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索姓名 / 角色…" className="w-44 bg-transparent text-sm outline-none placeholder:text-[#79747e]" />
        </div>
        <span className="text-xs text-[#79747e]">已选 {selected.length} 行</span>
        <div className="ml-auto flex gap-2">
          <MButton size="sm" variant="tonal" icon={<Download className="h-3.5 w-3.5" />} onClick={() => toast({ title: "已导出 CSV" })}>导出</MButton>
          <MButton size="sm" variant="filled" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => { setRows([{ id: Date.now(), name: "新成员", role: "设计师", status: "在线", score: 85, date: "2026-05-21" }, ...rows]); toast({ title: "已添加一行" }); }}>新增</MButton>
        </div>
      </div>
      <div className="overflow-x-auto rounded-[20px] border border-[#ece6f0] bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#ece6f0] bg-[#f7f2fa]">
              <th className="px-4 py-3 w-10"><input type="checkbox" checked={selected.length === sorted.length && sorted.length > 0} onChange={(e) => setSelected(e.target.checked ? sorted.map((r) => r.id) : [])} className="h-4.5 w-4.5 accent-[#6750a4]" /></th>
              <th className="px-4 py-3 font-semibold text-[#49454f]"><button onClick={() => toggleSort("name")} className="inline-flex items-center gap-1 hover:text-[#6750a4]">姓名 {sortKey === "name" ? (sortDir === 1 ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />) : <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />}</button></th>
              <th className="px-4 py-3 font-semibold text-[#49454f]">角色</th>
              <th className="px-4 py-3 font-semibold text-[#49454f]">状态</th>
              <th className="px-4 py-3 font-semibold text-[#49454f]"><button onClick={() => toggleSort("score")} className="inline-flex items-center gap-1 hover:text-[#6750a4]">评分 {sortKey === "score" ? (sortDir === 1 ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />) : <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />}</button></th>
              <th className="px-4 py-3 font-semibold text-[#49454f]">日期</th>
              <th className="px-4 py-3 w-10" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.id} className={`border-b border-[#f3edf7] transition hover:bg-[#f7f2fa] ${selected.includes(r.id) ? "bg-[#f3edf7]" : ""}`}>
                <td className="px-4 py-3"><input type="checkbox" checked={selected.includes(r.id)} onChange={() => toggleRow(r.id)} className="h-4.5 w-4.5 accent-[#6750a4]" /></td>
                <td className="px-4 py-3"><span className="flex items-center gap-2.5"><Avatar name={r.name} size={32} /><span className="font-medium text-[#1d1b20]">{r.name}</span></span></td>
                <td className="px-4 py-3 text-[#49454f]">{r.role}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span></td>
                <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-16 overflow-hidden rounded-full bg-[#ece6f0]"><span className="block h-full rounded-full bg-[#6750a4]" style={{ width: `${r.score}%` }} /></span><span className="font-mono text-xs">{r.score}</span></span></td>
                <td className="px-4 py-3 font-mono text-xs text-[#79747e]">{r.date}</td>
                <td className="px-4 py-3"><button onClick={() => toast({ title: `查看 ${r.name}` })} className="rounded-full p-1.5 hover:bg-[#eaddff]"><MoreHorizontal className="h-4 w-4 text-[#79747e]" /></button></td>
              </tr>
            ))}
            {sorted.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-[#79747e]">未找到匹配「{query}」的数据</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#79747e]">
        <span>共 {sorted.length} 条 · 点击表头排序 · 勾选行选择</span>
        <span className="inline-flex items-center gap-1"><Filter className="h-3.5 w-3.5" /> 支持搜索过滤</span>
      </div>
    </SectionCard>
  );
}

function ListDemo() {
  const toast = useToast();
  const [liked, setLiked] = useState<number[]>([1]);
  const [starred, setStarred] = useState<number[]>([2]);
  const [active, setActive] = useState(0);
  const items = [
    { id: 1, title: "设计系统评审", desc: "林小满 · 10 分钟前", Icon: FileText, color: "bg-[#eaddff] text-[#6750a4]" },
    { id: 2, title: "新版本发布通知", desc: "系统消息 · 1 小时前", Icon: Bell, color: "bg-[#d3e3fd] text-[#0b57d0]" },
    { id: 3, title: "用户访谈记录", desc: "陈子昂 · 昨天", Icon: Users, color: "bg-[#c4eed0] text-[#146c2e]" },
    { id: 4, title: "数据报表导出", desc: "王思远 · 2 天前", Icon: Download, color: "bg-[#ffd8e4] text-[#7d5260]" },
  ];
  return (
    <SectionCard id="list" title="列表" en="List" desc="单行 / 双行 / 带操作列表，支持点赞、收藏与选中态。" code={`<List>
  <ListItem leading={<Avatar />} trailing={<Star />} />
</List>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white">
          <div className="flex items-center justify-between border-b border-[#ece6f0] bg-[#f7f2fa] px-4 py-3">
            <span className="text-sm font-semibold text-[#1d1b20]">消息列表</span>
            <span className="rounded-full bg-[#6750a4] px-2.5 py-0.5 text-[11px] font-bold text-white">{items.length}</span>
          </div>
          {items.map((it, idx) => (
            <button key={it.id} onClick={() => setActive(idx)} className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition ${idx !== items.length - 1 ? "border-b border-[#f3edf7]" : ""} ${active === idx ? "bg-[#f3edf7]" : "hover:bg-[#f7f2fa]"}`}>
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${it.color}`}><it.Icon className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-[#1d1b20]">{it.title}</span>
                <span className="block truncate text-xs text-[#79747e]">{it.desc}</span>
              </span>
              <span onClick={(e) => { e.stopPropagation(); setLiked(liked.includes(it.id) ? liked.filter((x) => x !== it.id) : [...liked, it.id]); }} className="rounded-full p-2 hover:bg-[#f9dedc]"><Heart className={`h-4.5 w-4.5 ${liked.includes(it.id) ? "fill-[#b3261e] text-[#b3261e]" : "text-[#79747e]"}`} /></span>
              <span onClick={(e) => { e.stopPropagation(); setStarred(starred.includes(it.id) ? starred.filter((x) => x !== it.id) : [...starred, it.id]); }} className="rounded-full p-2 hover:bg-[#ffeed3]"><Star className={`h-4.5 w-4.5 ${starred.includes(it.id) ? "fill-[#f9a825] text-[#f9a825]" : "text-[#79747e]"}`} /></span>
            </button>
          ))}
        </div>
        <div className="space-y-3">
          <div className="overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white">
            {[{ label: "个人资料", desc: "头像、昵称与简介", Icon: User }, { label: "通知设置", desc: "邮件与推送偏好", Icon: Bell }, { label: "隐私与安全", desc: "密码与两步验证", Icon: Settings }].map(({ label, desc, Icon }, i) => (
              <button key={label} onClick={() => toast({ title: label })} className={`flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-[#f7f2fa] ${i !== 2 ? "border-b border-[#f3edf7]" : ""}`}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4]"><Icon className="h-5 w-5" /></span>
                <span className="flex-1"><span className="block text-sm font-medium text-[#1d1b20]">{label}</span><span className="block text-xs text-[#79747e]">{desc}</span></span>
                <ChevronRight className="h-4 w-4 text-[#79747e]" />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-[20px] bg-[#1d1b20] p-4 text-white">
            <Avatar name="林" size={40} />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">林小满</p><p className="truncate text-xs text-white/60">产品设计师 · 在线</p></div>
            <button onClick={() => toast({ title: "已发起通话" })} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"><Phone className="h-4.5 w-4.5" /></button>
            <button onClick={() => toast({ title: "已打开消息" })} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6750a4] hover:bg-[#5a4496]"><MessageCircle className="h-4.5 w-4.5" /></button>
          </div>
          <p className="text-xs text-[#79747e]">点击列表项切换选中 · 心形 / 星标可独立切换</p>
        </div>
      </div>
    </SectionCard>
  );
}

function CollapseDemo() {
  const [open, setOpen] = useState<number | null>(0);
  const [open2, setOpen2] = useState<number | null>(null);
  const faqs = [
    { q: "什么是胶囊风格？", a: "胶囊风格（Capsule Style）强调全圆角、柔和阴影与胶囊形按钮，源自 Google Material 3 的 Material You 设计语言，让界面更亲切、更现代。" },
    { q: "如何使用动态配色？", a: "通过 CSS 变量定义 Primary / Secondary / Surface 等语义色，切换主题时只需更新变量值，全部组件自动适配。" },
    { q: "组件是否支持无障碍？", a: "所有交互组件均支持键盘导航、焦点指示与 ARIA 属性，颜色对比度符合 WCAG AA 标准。" },
  ];
  return (
    <SectionCard id="collapse" title="折叠面板" en="Expansion Panel" desc="手风琴式折叠面板：单开 / 多开两种模式，动画展开。" code={`<ExpansionPanel
  title="什么是胶囊风格？"
  expanded={open === 0}
>
  胶囊风格强调全圆角…
</ExpansionPanel>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">单开模式（手风琴）</p>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className={`overflow-hidden rounded-[20px] border transition ${open === i ? "border-[#6750a4] bg-[#f3edf7]" : "border-[#ece6f0] bg-white"}`}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${open === i ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4]"}`}>{i + 1}</span>
                  <span className="flex-1 text-sm font-semibold text-[#1d1b20]">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-[#79747e] transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <div className="animate-slide-down px-5 pb-5 pl-[60px] text-sm leading-relaxed text-[#49454f]">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">多开模式</p>
          <div className="space-y-2">
            {["设计令牌", "组件规范", "开发指南"].map((t, i) => (
              <div key={t} className={`overflow-hidden rounded-[20px] border transition ${open2 === i ? "border-[#6750a4] bg-white shadow-card" : "border-[#ece6f0] bg-white"}`}>
                <button onClick={() => setOpen2(open2 === i ? null : i)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
                  <FileText className={`h-5 w-5 shrink-0 ${open2 === i ? "text-[#6750a4]" : "text-[#79747e]"}`} />
                  <span className="flex-1 text-sm font-semibold text-[#1d1b20]">{t}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${open2 === i ? "bg-[#eaddff] text-[#21005d]" : "bg-[#f3edf7] text-[#79747e]"}`}>{open2 === i ? "展开" : "折叠"}</span>
                  <ChevronDown className={`h-5 w-5 text-[#79747e] transition-transform ${open2 === i ? "rotate-180" : ""}`} />
                </button>
                {open2 === i && <div className="animate-slide-down border-t border-[#f3edf7] px-5 py-4 text-sm leading-relaxed text-[#49454f]">这是「{t}」的详细内容区域，支持丰富的图文排版与交互元素。</div>}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <MButton size="sm" variant="tonal" onClick={() => setOpen(0)}>展开第一项</MButton>
            <MButton size="sm" variant="outlined" onClick={() => setOpen(null)}>全部折叠</MButton>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function ImagePreviewDemo() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  return (
    <SectionCard id="image-preview" title="图片预览" en="Image Preview" desc="画廊预览：主图 + 缩略图切换，支持放大查看。" code={`<ImagePreview
  images={["/img1.jpg", "/img2.jpg"]}
  active={0}
/>`}>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="group relative overflow-hidden rounded-[24px] bg-[#1d1b20]">
            <img src={IMAGES[active].src} alt={IMAGES[active].alt} className={`aspect-[16/10] w-full object-cover transition duration-500 ${zoom ? "scale-150" : "group-hover:scale-105"}`} />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
              <div><p className="font-semibold text-white">{IMAGES[active].title}</p><p className="text-xs text-white/70">{active + 1} / {IMAGES.length} · 点击图片放大</p></div>
              <button onClick={() => setZoom(!zoom)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"><ZoomIn className="h-5 w-5" /></button>
            </div>
            <button onClick={() => setActive((active - 1 + IMAGES.length) % IMAGES.length)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => setActive((active + 1) % IMAGES.length)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
            {IMAGES.map((img, i) => (
              <button key={img.src} onClick={() => { setActive(i); setZoom(false); }} className={`relative overflow-hidden rounded-[16px] transition ${active === i ? "ring-[3px] ring-[#6750a4] ring-offset-2" : "opacity-70 hover:opacity-100"}`}>
                <img src={img.src} alt={img.alt} className="aspect-[4/3] w-full object-cover" />
                {active === i && <span className="absolute inset-0 flex items-center justify-center bg-[#6750a4]/20"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6750a4] text-white"><Check className="h-4 w-4" /></span></span>}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-[16px] bg-[#f3edf7] p-3">
            <ImageIcon className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <p className="text-xs leading-relaxed text-[#49454f]">当前：<strong className="text-[#1d1b20]">{IMAGES[active].title}</strong> · 共 {IMAGES.length} 张图片</p>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function EmptyDemo() {
  const toast = useToast();
  const [mode, setMode] = useState<"search" | "folder" | "wifi" | "cart">("search");
  const configs = {
    search: { Icon: Search, title: "未找到相关结果", desc: "试试更换关键词，或检查拼写是否正确。", action: "清除搜索" },
    folder: { Icon: FolderOpen, title: "文件夹是空的", desc: "这里还没有任何文件，点击下方按钮开始创建。", action: "新建文件" },
    wifi: { Icon: WifiOff, title: "网络连接失败", desc: "请检查网络设置，稍后重试。", action: "重新连接" },
    cart: { Icon: PackageOpen, title: "购物车是空的", desc: "去逛逛吧，总有一件你喜欢的商品。", action: "去购物" },
  } as const;
  const cfg = configs[mode];
  return (
    <SectionCard id="empty-state" title="空状态" en="Empty State" desc="插画 + 标题 + 描述 + 操作按钮，适合无数据场景。" code={`<EmptyState
  icon={<Search />}
  title="未找到相关结果"
  description="试试更换关键词"
  action="清除搜索"
/>`}>
      <div className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(configs) as (keyof typeof configs)[]).map((k) => (
          <button key={k} onClick={() => setMode(k)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${mode === k ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{k === "search" ? "搜索无结果" : k === "folder" ? "空文件夹" : k === "wifi" ? "断网" : "空购物车"}</button>
        ))}
      </div>
      <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#cac4d0] bg-white px-6 py-12 text-center">
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#f3edf7]">
          <cfg.Icon className="h-11 w-11 text-[#6750a4]" />
          <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#eaddff] text-[#6750a4]"><Sparkles className="h-3.5 w-3.5" /></span>
        </span>
        <h4 className="mt-5 text-lg font-semibold text-[#1d1b20]">{cfg.title}</h4>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#79747e]">{cfg.desc}</p>
        <MButton variant="filled" className="mt-5" onClick={() => toast({ title: cfg.action })}>{cfg.action}</MButton>
        <button onClick={() => toast({ title: "查看帮助文档" })} className="mt-2 text-sm font-medium text-[#6750a4] hover:underline">查看帮助文档</button>
      </div>
    </SectionCard>
  );
}
