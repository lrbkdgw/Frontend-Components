import { useState } from "react";
import { Bell, Calendar, Check, Download, Heart, Loader2, Lock, Mail, Plus, Search, Settings, Star, Trash2, User, Zap, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, MapPin, Share2, Eye, EyeOff, Bookmark, Grid3X3, Clock } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, MIconButton, useToast } from "../components/primitives";

export default function ButtonsSection() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [muted, setMuted] = useState(false);
  const [segment, setSegment] = useState("day");
  const [multi, setMulti] = useState<string[]>(["bold"]);
  const [view, setView] = useState("grid");

  const toggleMulti = (v: string) => setMulti((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  return (
    <div className="space-y-10">
      <CategoryHeader id="buttons" index="03" title="按钮" en="Buttons" desc="M3 五种按钮类型 + 胶囊全圆角，状态层、禁用与加载状态一应俱全。" count={3} />

      {/* 按钮 */}
      <SectionCard id="button" title="按钮" en="Button" desc="Filled / Tonal / Outlined / Text / Elevated 五种类型，三种尺寸，支持图标、禁用与加载。" code={`<MButton variant="filled" size="md" icon={<Plus />}>
  新建项目
</MButton>
<MButton variant="tonal">次级操作</MButton>
<MButton variant="outlined">描边按钮</MButton>`}>
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">类型 Variants</p>
            <div className="flex flex-wrap items-center gap-3">
              <MButton variant="filled" icon={<Plus className="h-4 w-4" />}>Filled 填充</MButton>
              <MButton variant="tonal" icon={<Download className="h-4 w-4" />}>Tonal 柔和</MButton>
              <MButton variant="outlined" icon={<Mail className="h-4 w-4" />}>Outlined 描边</MButton>
              <MButton variant="text" icon={<Share2 className="h-4 w-4" />}>Text 文本</MButton>
              <MButton variant="elevated" icon={<Zap className="h-4 w-4" />}>Elevated 浮起</MButton>
              <MButton variant="error">Error 错误</MButton>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">尺寸 Sizes</p>
            <div className="flex flex-wrap items-end gap-3">
              <MButton size="sm" variant="filled">Small 小</MButton>
              <MButton size="md" variant="filled">Medium 中</MButton>
              <MButton size="lg" variant="filled">Large 大</MButton>
              <MButton size="sm" variant="tonal" icon={<Plus className="h-3.5 w-3.5" />}>带图标</MButton>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">状态 States</p>
            <div className="flex flex-wrap items-center gap-3">
              <MButton variant="filled" disabled>禁用 Disabled</MButton>
              <MButton variant="outlined" disabled>禁用描边</MButton>
              <MButton variant="filled" disabled={loading} onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); toast({ title: "加载完成" }); }, 1600); }} icon={loading ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}>
                {loading ? "加载中…" : "点击加载"}
              </MButton>
              <MButton variant="tonal" onClick={() => toast({ title: "已触发操作", desc: "Tonal 按钮" })}>点击反馈</MButton>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white border border-[#ece6f0] p-4">
            <span className="text-xs text-[#79747e]">胶囊圆角 rounded-full · 状态层 hover 8% · 按下缩放 98%</span>
            <span className="ml-auto font-mono text-[11px] text-[#6750a4]">h-11 · px-6 · text-sm · font-medium</span>
          </div>
        </div>
      </SectionCard>

      {/* 图标按钮 */}
      <SectionCard id="icon-button" title="图标按钮" en="Icon Button" desc="Standard / Filled / Tonal / Outlined 四种形态，支持选中切换状态。" code={`<MIconButton variant="filled">
  <Bell />
</MIconButton>
<MIconButton variant="tonal" active>
  <Heart />
</MIconButton>`}>
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">形态 Variants</p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col items-center gap-1.5"><MIconButton variant="standard"><Bell className="h-5 w-5" /></MIconButton><span className="text-[11px] text-[#79747e]">Standard</span></div>
              <div className="flex flex-col items-center gap-1.5"><MIconButton variant="filled"><Bell className="h-5 w-5" /></MIconButton><span className="text-[11px] text-[#79747e]">Filled</span></div>
              <div className="flex flex-col items-center gap-1.5"><MIconButton variant="tonal"><Bell className="h-5 w-5" /></MIconButton><span className="text-[11px] text-[#79747e]">Tonal</span></div>
              <div className="flex flex-col items-center gap-1.5"><MIconButton variant="outlined"><Bell className="h-5 w-5" /></MIconButton><span className="text-[11px] text-[#79747e]">Outlined</span></div>
              <div className="flex flex-col items-center gap-1.5"><MIconButton variant="standard" disabled><Bell className="h-5 w-5" /></MIconButton><span className="text-[11px] text-[#79747e]">Disabled</span></div>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">选中切换 Toggle（可交互）</p>
            <div className="flex flex-wrap items-center gap-3 rounded-[20px] bg-white border border-[#ece6f0] p-4">
              <MIconButton variant="standard" active={liked} onClick={() => setLiked(!liked)}><Heart className={`h-5 w-5 ${liked ? "fill-[#b3261e] text-[#b3261e]" : ""}`} /></MIconButton>
              <span className="text-sm text-[#49454f]">{liked ? "已喜欢" : "未喜欢"}</span>
              <span className="h-6 w-px bg-[#cac4d0]" />
              <MIconButton variant="tonal" active={bookmarked} onClick={() => setBookmarked(!bookmarked)}><Bookmark className={`h-5 w-5 ${bookmarked ? "fill-[#6750a4] text-[#6750a4]" : ""}`} /></MIconButton>
              <span className="text-sm text-[#49454f]">{bookmarked ? "已收藏" : "收藏"}</span>
              <span className="h-6 w-px bg-[#cac4d0]" />
              <MIconButton variant="outlined" active={muted} onClick={() => setMuted(!muted)}>{muted ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</MIconButton>
              <span className="text-sm text-[#49454f]">{muted ? "已隐藏" : "可见"}</span>
              <span className="ml-auto text-xs text-[#79747e]">点击图标切换选中态</span>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">工具栏组合</p>
            <div className="flex flex-wrap items-center gap-2 rounded-full bg-[#1d1b20] p-2 w-fit max-w-full">
              {[Search, Settings, User, Star, Trash2, Lock].map((Icon, i) => (
                <button key={i} onClick={() => toast({ title: `工具 ${i + 1} 已点击` })} className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"><Icon className="h-5 w-5" /></button>
              ))}
              <span className="mx-1 h-6 w-px bg-white/20" />
              <button className="flex h-10 items-center gap-1.5 rounded-full bg-[#6750a4] px-4 text-sm font-medium text-white"><Plus className="h-4 w-4" /> 新建</button>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 切换按钮 */}
      <SectionCard id="segmented-button" title="切换按钮" en="Segmented Button" desc="单选分段器与多选工具栏，胶囊分段 + 选中填充，适合视图切换与格式工具。" code={`<SegmentedButton
  options={["日", "周", "月"]}
  value={value} onChange={setValue}
/>`}>
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">单选分段器 Single Select</p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex rounded-full border border-[#79747e] bg-white p-1">
                {[{ id: "day", label: "日", Icon: Calendar }, { id: "week", label: "周", Icon: Clock }, { id: "month", label: "月", Icon: Calendar }].map(({ id, label, Icon }) => (
                  <button key={id} onClick={() => setSegment(id)} className={`inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium transition ${segment === id ? "bg-[#eaddff] text-[#21005d] shadow-sm" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                    {segment === id && <Check className="h-4 w-4" />}<Icon className="h-4 w-4" /> {label}
                  </button>
                ))}
              </div>
              <span className="text-sm text-[#49454f]">当前：<strong className="text-[#1d1b20]">{segment === "day" ? "日视图" : segment === "week" ? "周视图" : "月视图"}</strong></span>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">多选工具栏 Multi Select</p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex flex-wrap rounded-full border border-[#79747e] bg-white p-1">
                {[{ id: "bold", Icon: Bold, label: "加粗" }, { id: "italic", Icon: Italic, label: "斜体" }, { id: "underline", Icon: Underline, label: "下划线" }, { id: "left", Icon: AlignLeft, label: "左对齐" }, { id: "center", Icon: AlignCenter, label: "居中" }, { id: "right", Icon: AlignRight, label: "右对齐" }].map(({ id, Icon, label }) => (
                  <button key={id} title={label} onClick={() => toggleMulti(id)} className={`flex h-10 w-11 items-center justify-center rounded-full transition ${multi.includes(id) ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}><Icon className="h-4.5 w-4.5" /></button>
                ))}
              </div>
              <span className="text-sm text-[#49454f]">已选 {multi.length} 项：{multi.join(", ") || "无"}</span>
            </div>
            <div className="mt-3 rounded-[16px] bg-white border border-[#ece6f0] p-4">
              <p className={`text-[15px] leading-relaxed text-[#1d1b20] ${multi.includes("bold") ? "font-bold" : ""} ${multi.includes("italic") ? "italic" : ""} ${multi.includes("underline") ? "underline underline-offset-4" : ""} ${multi.includes("center") ? "text-center" : multi.includes("right") ? "text-right" : "text-left"}`}>这是一段可格式化的示例文本，点击上方工具栏切换样式。</p>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#79747e]">视图切换</p>
            <div className="inline-flex rounded-full border border-[#79747e] bg-white p-1">
              {[{ id: "grid", Icon: Grid3X3, label: "网格" }, { id: "list", Icon: List, label: "列表" }, { id: "map", Icon: MapPin, label: "地图" }].map(({ id, Icon, label }) => (
                <button key={id} onClick={() => setView(id)} className={`inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium transition ${view === id ? "bg-[#6750a4] text-white" : "text-[#49454f] hover:bg-[#f3edf7]"}`}><Icon className="h-4 w-4" /> {label}</button>
              ))}
            </div>
            <span className="ml-3 text-sm text-[#49454f]">当前视图：{view}</span>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
