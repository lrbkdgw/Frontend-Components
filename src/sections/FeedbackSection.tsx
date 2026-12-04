import { useState, useEffect } from "react";
import { AlertTriangle, Bell, Check, CheckCircle2, ChevronRight, Info, Loader2, RefreshCw, Share2, Trash2, X, XCircle, Zap, FileText, Heart, Home, Inbox, MessageCircle, Settings, Star, User, Mail, Sparkles } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, MIconButton, Avatar, useToast } from "../components/primitives";

export default function FeedbackSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="feedback" index="08" title="反馈与浮层" en="Feedback & Overlay" desc="对话框、抽屉、提示、气泡卡片、警告条、消息、进度、加载与骨架屏。" count={9} />
      <DialogDemo />
      <DrawerDemo />
      <TooltipDemo />
      <PopoverDemo />
      <BannerDemo />
      <SnackbarDemo />
      <ProgressDemo />
      <LoadingDemo />
      <SkeletonDemo />
    </div>
  );
}

function DialogDemo() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [name, setName] = useState("");
  return (
    <SectionCard id="dialog" title="对话框" en="Dialog" desc="标准对话框、表单对话框与确认对话框，遮罩点击关闭。" code={`<Dialog
  open={open}
  title="新建项目"
  actions={["取消", "创建"]}
>
  对话框内容
</Dialog>`}>
      <div className="flex flex-wrap gap-3">
        <MButton variant="filled" onClick={() => setOpen(true)}>标准对话框</MButton>
        <MButton variant="tonal" onClick={() => setOpen2(true)}>表单对话框</MButton>
        <MButton variant="outlined" onClick={() => setOpen3(true)}>确认对话框</MButton>
      </div>
      <p className="mt-3 text-xs text-[#79747e]">点击按钮打开对应对话框 · 点击遮罩或关闭按钮关闭</p>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="animate-scale-in w-full max-w-md rounded-[28px] bg-white p-6 shadow-pop" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaddff] text-[#6750a4]"><Sparkles className="h-5 w-5" /></span>
                <div><h4 className="text-lg font-semibold text-[#1d1b20]">新建项目</h4><p className="text-xs text-[#79747e]">创建一个新的胶囊项目</p></div>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-[#f3edf7]"><X className="h-5 w-5 text-[#79747e]" /></button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#49454f]">项目将使用 Material 3 动态配色与胶囊圆角，支持团队协作与版本管理。确定要创建吗？</p>
            <div className="mt-6 flex justify-end gap-2">
              <MButton variant="text" onClick={() => setOpen(false)}>取消</MButton>
              <MButton variant="filled" onClick={() => { setOpen(false); toast({ title: "项目创建成功" }); }}>创建</MButton>
            </div>
          </div>
        </div>
      )}

      {open2 && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setOpen2(false)}>
          <div className="animate-scale-in w-full max-w-md rounded-[28px] bg-white p-6 shadow-pop" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-lg font-semibold text-[#1d1b20]">新建项目</h4>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">项目名称</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：官网改版" className="h-12 w-full rounded-[14px] border border-[#79747e] px-4 text-[15px] outline-none focus:border-[#6750a4] focus:ring-4 focus:ring-[#6750a4]/10" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">项目类型</label>
                <div className="flex gap-2">{["Web", "移动端", "桌面"].map((t, i) => <button key={t} className={`rounded-full px-4 py-2 text-sm font-medium ${i === 0 ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#49454f]"}`}>{t}</button>)}</div>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <MButton variant="text" onClick={() => setOpen2(false)}>取消</MButton>
              <MButton variant="filled" disabled={!name.trim()} onClick={() => { setOpen2(false); toast({ title: `项目「${name}」已创建` }); }}>创建项目</MButton>
            </div>
          </div>
        </div>
      )}

      {open3 && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setOpen3(false)}>
          <div className="animate-scale-in w-full max-w-sm rounded-[28px] bg-white p-6 text-center shadow-pop" onClick={(e) => e.stopPropagation()}>
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f9dedc] text-[#b3261e]"><Trash2 className="h-7 w-7" /></span>
            <h4 className="mt-4 text-lg font-semibold text-[#1d1b20]">删除项目？</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#49454f]">此操作不可撤销，项目中的所有文件将被永久删除。</p>
            <div className="mt-6 flex gap-2">
              <MButton variant="outlined" className="flex-1" onClick={() => setOpen3(false)}>取消</MButton>
              <MButton variant="error" className="flex-1" onClick={() => { setOpen3(false); toast({ title: "项目已删除", desc: "已移至回收站" }); }}>删除</MButton>
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}

function DrawerDemo() {
  const toast = useToast();
  const [side, setSide] = useState(false);
  const [bottom, setBottom] = useState(false);
  const [side2, setSide2] = useState(false);
  return (
    <SectionCard id="drawer" title="抽屉" en="Drawer / Bottom Sheet" desc="侧边抽屉与底部抽屉，滑入动画与遮罩。" code={`<Drawer
  open={open}
  side="right"
>
  抽屉内容
</Drawer>`}>
      <div className="flex flex-wrap gap-3">
        <MButton variant="filled" onClick={() => setSide(true)}>右侧抽屉</MButton>
        <MButton variant="tonal" onClick={() => setSide2(true)}>左侧抽屉</MButton>
        <MButton variant="outlined" onClick={() => setBottom(true)}>底部抽屉</MButton>
      </div>

      {side && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm" onClick={() => setSide(false)}>
          <div className="animate-slide-down absolute right-0 top-0 h-full w-full max-w-sm bg-white p-6 shadow-pop" style={{ animationName: "slideInRight .3s cubic-bezier(.2,.8,.2,1) both" }} onClick={(e) => e.stopPropagation()}>
            <style>{`@keyframes slideInRight { from { transform: translateX(100%);} to { transform: none;} } @keyframes slideInLeft { from { transform: translateX(-100%);} to { transform: none;} } @keyframes slideInUp { from { transform: translateY(100%);} to { transform: none;} }`}</style>
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold">详情面板</h4>
              <button onClick={() => setSide(false)} className="rounded-full p-2 hover:bg-[#f3edf7]"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-5 space-y-3">
              <div className="rounded-[20px] bg-[#f3edf7] p-4"><p className="text-sm font-semibold">项目概览</p><p className="mt-1 text-sm text-[#49454f]">右侧抽屉适合展示详情、设置与筛选面板。</p></div>
              {["基本信息", "成员管理", "权限设置", "活动日志"].map((t) => (
                <button key={t} onClick={() => toast({ title: t })} className="flex w-full items-center justify-between rounded-[16px] border border-[#ece6f0] px-4 py-3.5 text-sm font-medium hover:bg-[#f7f2fa]">{t}<ChevronRight className="h-4 w-4 text-[#79747e]" /></button>
              ))}
            </div>
            <div className="absolute bottom-6 inset-x-6 flex gap-2">
              <MButton variant="outlined" className="flex-1" onClick={() => setSide(false)}>取消</MButton>
              <MButton variant="filled" className="flex-1" onClick={() => { setSide(false); toast({ title: "已保存" }); }}>保存</MButton>
            </div>
          </div>
        </div>
      )}

      {side2 && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm" onClick={() => setSide2(false)}>
          <div className="absolute left-0 top-0 h-full w-full max-w-xs bg-white p-6 shadow-pop" style={{ animation: "slideInLeft .3s cubic-bezier(.2,.8,.2,1) both" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <Avatar name="林" size={44} />
              <div><p className="font-semibold">林小满</p><p className="text-xs text-[#79747e]">lin@capsule.ui</p></div>
              <button onClick={() => setSide2(false)} className="ml-auto rounded-full p-2 hover:bg-[#f3edf7]"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-6 space-y-1">
              {[{ label: "首页", Icon: Home }, { label: "收件箱", Icon: Inbox }, { label: "收藏", Icon: Star }, { label: "设置", Icon: Settings }].map(({ label, Icon }) => (
                <button key={label} onClick={() => { setSide2(false); toast({ title: label }); }} className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-sm font-medium text-[#49454f] hover:bg-[#f3edf7]"><Icon className="h-5 w-5" /> {label}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {bottom && (
        <div className="fixed inset-0 z-[100] flex items-end bg-black/40 backdrop-blur-sm" onClick={() => setBottom(false)}>
          <div className="w-full rounded-t-[28px] bg-white p-6 pb-8 shadow-pop" style={{ animation: "slideInUp .32s cubic-bezier(.2,.8,.2,1) both" }} onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-[#cac4d0]" />
            <div className="mx-auto max-w-md">
              <h4 className="text-center text-lg font-semibold">分享到</h4>
              <div className="mt-5 grid grid-cols-4 gap-3">
                {[{ label: "微信", Icon: MessageCircle }, { label: "微博", Icon: Share2 }, { label: "邮件", Icon: Mail }, { label: "复制", Icon: FileText }].map(({ label, Icon }) => (
                  <button key={label} onClick={() => { setBottom(false); toast({ title: `已分享到${label}` }); }} className="flex flex-col items-center gap-2">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4] transition hover:bg-[#eaddff] hover:scale-105"><Icon className="h-6 w-6" /></span>
                    <span className="text-xs text-[#49454f]">{label}</span>
                  </button>
                ))}
              </div>
              <MButton variant="text" className="mx-auto mt-5 flex" onClick={() => setBottom(false)}>取消</MButton>
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}

function TooltipDemo() {
  const [show, setShow] = useState<string | null>(null);
  const items = [
    { id: "top", label: "上方提示", pos: "top" },
    { id: "bottom", label: "下方提示", pos: "bottom" },
    { id: "left", label: "左侧提示", pos: "left" },
    { id: "right", label: "右侧提示", pos: "right" },
  ];
  const posClass: Record<string, string> = {
    top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
    bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
    left: "right-full top-1/2 mr-2 -translate-y-1/2",
    right: "left-full top-1/2 ml-2 -translate-y-1/2",
  };
  return (
    <SectionCard id="tooltip" title="文字提示" en="Tooltip" desc="悬停显示的文字提示，支持四个方向。" code={`<Tooltip content="复制">
  <IconButton><Copy /></IconButton>
</Tooltip>`}>
      <div className="flex flex-wrap items-center justify-center gap-8 py-6">
        {items.map((it) => (
          <div key={it.id} className="relative" onMouseEnter={() => setShow(it.id)} onMouseLeave={() => setShow(null)}>
            <MButton variant="tonal" size="sm">{it.label}</MButton>
            {show === it.id && (
              <span className={`animate-fade-in absolute z-30 whitespace-nowrap rounded-full bg-[#1d1b20] px-3 py-1.5 text-xs font-medium text-white shadow-pop ${posClass[it.pos]}`}>
                这是 Tooltip 提示
                <span className={`absolute h-2 w-2 rotate-45 bg-[#1d1b20] ${it.pos === "top" ? "left-1/2 top-full -translate-x-1/2 -translate-y-1/2" : it.pos === "bottom" ? "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" : it.pos === "left" ? "left-full top-1/2 -translate-x-1/2 -translate-y-1/2" : "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"}`} />
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <MIconButton variant="outlined"><Bell className="h-5 w-5" /></MIconButton>
        <MIconButton variant="outlined"><Heart className="h-5 w-5" /></MIconButton>
        <MIconButton variant="outlined"><Star className="h-5 w-5" /></MIconButton>
        <MIconButton variant="outlined"><Settings className="h-5 w-5" /></MIconButton>
        <span className="ml-2 self-center text-xs text-[#79747e]">悬停按钮查看提示</span>
      </div>
    </SectionCard>
  );
}

function PopoverDemo() {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <SectionCard id="popover" title="气泡卡片" en="Popover" desc="点击触发的气泡卡片：用户信息卡与富文本卡。" code={`<Popover
  trigger={<MButton>用户信息</MButton>}
>
  <UserCard />
</Popover>`}>
      <div className="flex flex-wrap items-start gap-6">
        <div className="relative">
          <MButton variant="filled" icon={<User className="h-4 w-4" />} onClick={() => { setOpen(!open); setOpen2(false); }}>用户信息卡</MButton>
          {open && (
            <div className="animate-scale-in absolute left-0 top-full z-30 mt-3 w-72 rounded-[24px] border border-[#ece6f0] bg-white p-5 shadow-pop">
              <div className="flex items-center gap-3">
                <Avatar name="林" size={52} />
                <div><p className="font-semibold text-[#1d1b20]">林小满</p><p className="text-xs text-[#79747e]">产品设计师 · @lin</p></div>
                <span className="ml-auto rounded-full bg-[#c4eed0] px-2.5 py-1 text-[11px] font-medium text-[#146c2e]">在线</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#49454f]">专注于 Material 3 与胶囊风格设计，热爱简洁与圆角。</p>
              <div className="mt-4 flex gap-2">
                <MButton size="sm" variant="filled" className="flex-1">关注</MButton>
                <MButton size="sm" variant="outlined" className="flex-1">私信</MButton>
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <MButton variant="tonal" icon={<Sparkles className="h-4 w-4" />} onClick={() => { setOpen2(!open2); setOpen(false); }}>富文本卡</MButton>
          {open2 && (
            <div className="animate-scale-in absolute left-0 top-full z-30 mt-3 w-80 rounded-[24px] border border-[#ece6f0] bg-white p-5 shadow-pop">
              <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eaddff] text-[#6750a4]"><Zap className="h-4 w-4" /></span><p className="font-semibold text-[#1d1b20]">新功能上线</p></div>
              <p className="mt-2 text-sm leading-relaxed text-[#49454f]">动态配色现已支持自定义种子色，<a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-[#6750a4] underline-offset-4 hover:underline">了解更多</a>。</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{["动态配色", "深色模式", "无障碍"].map((t) => <span key={t} className="rounded-full bg-[#f3edf7] px-2.5 py-1 text-[11px] text-[#49454f]">{t}</span>)}</div>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-[200px] rounded-[20px] bg-[#f3edf7] p-4 text-sm text-[#49454f]">
          <p className="font-medium text-[#1d1b20]">与 Tooltip 的区别</p>
          <p className="mt-1 leading-relaxed">Tooltip 仅显示纯文本，Popover 可承载按钮、头像与富文本等交互内容。</p>
        </div>
      </div>
    </SectionCard>
  );
}

function BannerDemo() {
  const toast = useToast();
  const [show, setShow] = useState(true);
  const [show2, setShow2] = useState(true);
  const [show3, setShow3] = useState(true);
  return (
    <SectionCard id="banner" title="警告提示条" en="Banner / Alert" desc="页面顶部的横幅提示：信息 / 成功 / 警告 / 错误四种类型。" code={`<Banner
  type="warning"
  title="存储空间不足"
  action="升级"
/>`}>
      <div className="space-y-3">
        {show && (
          <div className="animate-slide-down flex flex-wrap items-center gap-3 rounded-[20px] bg-[#d3e3fd] px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/60 text-[#0b57d0]"><Info className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#0b57d0]">新版本 v2.4 已发布</p><p className="text-xs text-[#0b57d0]/80">新增动态配色与深色模式，立即体验。</p></div>
            <MButton size="sm" variant="filled" onClick={() => toast({ title: "开始更新" })}>立即更新</MButton>
            <button onClick={() => setShow(false)} className="rounded-full p-2 hover:bg-white/40"><X className="h-4 w-4 text-[#0b57d0]" /></button>
          </div>
        )}
        {show2 && (
          <div className="animate-slide-down flex flex-wrap items-center gap-3 rounded-[20px] bg-[#ffeed3] px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/60 text-[#7a4a00]"><AlertTriangle className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#7a4a00]">存储空间不足</p><p className="text-xs text-[#7a4a00]/80">已使用 92%，升级 Pro 解锁无限空间。</p></div>
            <MButton size="sm" variant="filled" onClick={() => toast({ title: "跳转升级页面" })}>升级</MButton>
            <button onClick={() => setShow2(false)} className="rounded-full p-2 hover:bg-white/40"><X className="h-4 w-4 text-[#7a4a00]" /></button>
          </div>
        )}
        {show3 && (
          <div className="animate-slide-down flex flex-wrap items-center gap-3 rounded-[20px] bg-[#f9dedc] px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/60 text-[#b3261e]"><XCircle className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#b3261e]">连接中断</p><p className="text-xs text-[#b3261e]/80">网络异常，数据可能未同步。</p></div>
            <MButton size="sm" variant="error" onClick={() => toast({ title: "正在重连…" })}>重试</MButton>
            <button onClick={() => setShow3(false)} className="rounded-full p-2 hover:bg-white/40"><X className="h-4 w-4 text-[#b3261e]" /></button>
          </div>
        )}
        {!show && !show2 && !show3 && (
          <div className="flex flex-col items-center gap-3 rounded-[20px] border border-dashed border-[#cac4d0] bg-white py-8">
            <p className="text-sm text-[#79747e]">所有提示条已关闭</p>
            <MButton size="sm" variant="tonal" onClick={() => { setShow(true); setShow2(true); setShow3(true); }}>重新显示</MButton>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d3e3fd] px-3 py-1.5 text-xs font-medium text-[#0b57d0]"><Info className="h-3.5 w-3.5" /> Info 信息</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c4eed0] px-3 py-1.5 text-xs font-medium text-[#146c2e]"><CheckCircle2 className="h-3.5 w-3.5" /> Success 成功</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffeed3] px-3 py-1.5 text-xs font-medium text-[#7a4a00]"><AlertTriangle className="h-3.5 w-3.5" /> Warning 警告</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f9dedc] px-3 py-1.5 text-xs font-medium text-[#b3261e]"><XCircle className="h-3.5 w-3.5" /> Error 错误</span>
        </div>
      </div>
    </SectionCard>
  );
}

function SnackbarDemo() {
  const toast = useToast();
  const [snack, setSnack] = useState<string | null>(null);
  const showSnack = (msg: string) => { setSnack(msg); setTimeout(() => setSnack(null), 3000); };
  return (
    <SectionCard id="snackbar" title="轻量消息提示" en="Snackbar / Toast" desc="底部浮动的轻量消息：成功 / 错误 / 信息，可带操作按钮。" code={`<Snackbar
  message="已保存"
  action="撤销"
  onAction={undo}
/>`}>
      <div className="flex flex-wrap gap-3">
        <MButton variant="filled" icon={<Check className="h-4 w-4" />} onClick={() => showSnack("已保存到云端")}>成功提示</MButton>
        <MButton variant="tonal" icon={<XCircle className="h-4 w-4" />} onClick={() => showSnack("上传失败，请重试")}>错误提示</MButton>
        <MButton variant="outlined" icon={<Bell className="h-4 w-4" />} onClick={() => showSnack("你有 3 条新通知")}>信息提示</MButton>
        <MButton variant="text" onClick={() => toast({ title: "全局 Toast", desc: "右下角浮动消息" })}>全局 Toast</MButton>
      </div>
      <div className="relative mt-6 flex h-36 items-end justify-center overflow-hidden rounded-[20px] bg-[#1d1b20] p-4">
        <p className="absolute left-4 top-4 text-xs text-white/50">Snackbar 预览区（底部浮动）</p>
        {snack ? (
          <div className="animate-toast-in flex w-full max-w-sm items-center gap-3 rounded-full bg-[#f3edf7] py-3 pl-5 pr-2 shadow-pop">
            <span className="flex-1 truncate text-sm font-medium text-[#1d1b20]">{snack}</span>
            <button onClick={() => { setSnack(null); toast({ title: "已撤销操作" }); }} className="rounded-full bg-[#6750a4] px-4 py-2 text-xs font-semibold text-white">撤销</button>
            <button onClick={() => setSnack(null)} className="rounded-full p-2 hover:bg-black/5"><X className="h-4 w-4 text-[#79747e]" /></button>
          </div>
        ) : (
          <p className="pb-6 text-sm text-white/60">点击上方按钮触发 Snackbar</p>
        )}
      </div>
    </SectionCard>
  );
}

function ProgressDemo() {
  const [val, setVal] = useState(45);
  const [indet, setIndet] = useState(false);
  const [circ, setCirc] = useState(72);
  useEffect(() => {
    if (!indet) return;
    const t = setInterval(() => setVal((v) => (v >= 100 ? 0 : v + 1)), 30);
    return () => clearInterval(t);
  }, [indet]);
  const r = 34, c = 2 * Math.PI * r;
  return (
    <SectionCard id="progress" title="进度条" en="Progress" desc="线性进度、环形进度与不确定进度，支持动画。" code={`<LinearProgress value={45} />
<CircularProgress value={72} />`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between"><span className="text-sm font-medium text-[#1d1b20]">线性进度 Linear</span><span className="font-mono text-xs text-[#6750a4]">{val}%</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#ece6f0]">
              <div className="h-full rounded-full bg-[#6750a4] transition-all duration-150" style={{ width: `${val}%` }} />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(+e.target.value)} className="flex-1" />
              <button onClick={() => setIndet(!indet)} className={`rounded-full px-3 py-1.5 text-xs font-medium ${indet ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4]"}`}>{indet ? "停止动画" : "自动动画"}</button>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-[#1d1b20]">不确定进度 Indeterminate</p>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-[#ece6f0]">
              <div className="absolute top-0 h-full w-1/3 rounded-full bg-[#6750a4]" style={{ animation: "progressIndeterminate 1.4s ease-in-out infinite" }} />
            </div>
            <p className="mt-2 text-xs text-[#79747e]">未知进度时的流光动画</p>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-[#1d1b20]">分段进度 Segmented</p>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-2.5 flex-1 rounded-full ${i <= 3 ? "bg-[#6750a4]" : "bg-[#ece6f0]"}`} />)}
            </div>
            <p className="mt-2 text-xs text-[#79747e]">3 / 5 段已完成</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 rounded-[20px] bg-white border border-[#ece6f0] p-6">
          <div className="relative">
            <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
              <circle cx="48" cy="48" r={r} fill="none" stroke="#ece6f0" strokeWidth="8" />
              <circle cx="48" cy="48" r={r} fill="none" stroke="#6750a4" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (circ / 100) * c} className="transition-all duration-300" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-[#1d1b20]">{circ}%</span>
          </div>
          <input type="range" min={0} max={100} value={circ} onChange={(e) => setCirc(+e.target.value)} className="w-full max-w-[220px]" />
          <p className="text-xs text-[#79747e]">环形进度 Circular · 拖动滑块调整</p>
          <div className="flex gap-2">
            {[25, 50, 75, 100].map((v) => <button key={v} onClick={() => setCirc(v)} className="rounded-full bg-[#f3edf7] px-3 py-1 font-mono text-xs text-[#6750a4] hover:bg-[#eaddff]">{v}%</button>)}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  return (
    <SectionCard id="loading" title="加载指示器" en="Loading Indicator" desc="环形加载、线性加载与按钮加载状态。" code={`<CircularProgress />
<LinearProgress indeterminate />`}>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white border border-[#ece6f0] p-6">
          <div className="relative h-12 w-12">
            <svg viewBox="0 0 48 48" className="h-12 w-12 animate-spin" style={{ animationDuration: "1.2s" }}>
              <circle cx="24" cy="24" r="20" fill="none" stroke="#ece6f0" strokeWidth="4" />
              <circle cx="24" cy="24" r="20" fill="none" stroke="#6750a4" strokeWidth="4" strokeLinecap="round" strokeDasharray="90 36" />
            </svg>
          </div>
          <p className="text-xs text-[#79747e]">环形加载</p>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[#6750a4] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </div>
          <p className="text-xs text-[#79747e]">三点跳动</p>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 rounded-[20px] bg-white border border-[#ece6f0] p-6">
          <button onClick={() => setLoading(!loading)} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${loading ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4]"}`}>{loading ? "停止加载" : "开始加载"}</button>
          {loading ? (
            <div className="w-full space-y-3">
              <div className="relative h-2 overflow-hidden rounded-full bg-[#ece6f0]"><div className="absolute top-0 h-full w-1/3 rounded-full bg-[#6750a4]" style={{ animation: "progressIndeterminate 1.2s ease-in-out infinite" }} /></div>
              <p className="flex items-center justify-center gap-2 text-xs text-[#79747e]"><Loader2 className="h-3.5 w-3.5 animate-spin" /> 正在加载数据…</p>
            </div>
          ) : (
            <p className="text-xs text-[#79747e]">点击按钮模拟加载</p>
          )}
        </div>
        <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-[#1d1b20] p-6">
          <MButton variant="filled" disabled={btnLoading} onClick={() => { setBtnLoading(true); setTimeout(() => setBtnLoading(false), 1800); }} icon={btnLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}>
            {btnLoading ? "提交中…" : "提交按钮"}
          </MButton>
          <p className="text-xs text-white/60">按钮加载状态</p>
          <div className="flex items-center gap-2 text-white/80"><RefreshCw className="h-4 w-4 animate-spin" style={{ animationDuration: "2s" }} /><span className="text-xs">刷新中…</span></div>
        </div>
      </div>
    </SectionCard>
  );
}

function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  return (
    <SectionCard id="skeleton" title="骨架屏" en="Skeleton" desc="加载占位骨架：文本、头像、卡片与列表骨架。" code={`<Skeleton variant="text" />
<Skeleton variant="card" />`}>
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => setLoading(!loading)} className={`rounded-full px-4 py-2 text-xs font-medium transition ${loading ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f]"}`}>{loading ? "加载中… 点击完成" : "已加载 · 点击重载"}</button>
        <span className="text-xs text-[#79747e]">骨架屏在数据加载时显示占位</span>
      </div>
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#ece6f0] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="skeleton-shimmer h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-2"><div className="skeleton-shimmer h-3.5 w-2/3 rounded-full" /><div className="skeleton-shimmer h-3 w-1/3 rounded-full" /></div>
            </div>
            <div className="skeleton-shimmer mt-4 h-32 rounded-[16px]" />
            <div className="mt-4 space-y-2"><div className="skeleton-shimmer h-3 w-full rounded-full" /><div className="skeleton-shimmer h-3 w-5/6 rounded-full" /><div className="skeleton-shimmer h-3 w-4/6 rounded-full" /></div>
            <div className="mt-4 flex gap-2"><div className="skeleton-shimmer h-9 w-24 rounded-full" /><div className="skeleton-shimmer h-9 w-24 rounded-full" /></div>
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 rounded-[20px] border border-[#ece6f0] bg-white p-4">
                <div className="skeleton-shimmer h-11 w-11 rounded-full" />
                <div className="flex-1 space-y-2"><div className="skeleton-shimmer h-3.5 w-1/2 rounded-full" /><div className="skeleton-shimmer h-3 w-3/4 rounded-full" /></div>
                <div className="skeleton-shimmer h-8 w-16 rounded-full" />
              </div>
            ))}
            <div className="rounded-[20px] border border-[#ece6f0] bg-white p-4">
              <div className="skeleton-shimmer h-4 w-1/3 rounded-full" />
              <div className="mt-3 grid grid-cols-3 gap-2"><div className="skeleton-shimmer h-16 rounded-[14px]" /><div className="skeleton-shimmer h-16 rounded-[14px]" /><div className="skeleton-shimmer h-16 rounded-[14px]" /></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#ece6f0] bg-white p-5">
            <div className="flex items-center gap-3">
              <Avatar name="林" size={48} />
              <div><p className="font-semibold text-[#1d1b20]">林小满</p><p className="text-xs text-[#79747e]">产品设计师 · 刚刚</p></div>
              <span className="ml-auto rounded-full bg-[#eaddff] px-3 py-1 text-xs font-medium text-[#21005d]">设计</span>
            </div>
            <img src="https://images.pexels.com/photos/34434150/pexels-photo-34434150.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="几何建筑" className="mt-4 h-32 w-full rounded-[16px] object-cover" />
            <p className="mt-4 text-sm leading-relaxed text-[#49454f]">骨架屏加载完成，真实内容已替换占位。骨架屏能有效减少布局抖动，提升感知性能。</p>
            <div className="mt-4 flex gap-2">
              <MButton size="sm" variant="filled">点赞</MButton>
              <MButton size="sm" variant="tonal">评论</MButton>
            </div>
          </div>
          <div className="space-y-3">
            {[{ n: "陈子昂", r: "前端工程师" }, { n: "王思远", r: "产品经理" }, { n: "李可乐", r: "运营" }].map((p) => (
              <div key={p.n} className="flex items-center gap-3 rounded-[20px] border border-[#ece6f0] bg-white p-4">
                <Avatar name={p.n} size={44} />
                <div className="flex-1"><p className="text-sm font-medium text-[#1d1b20]">{p.n}</p><p className="text-xs text-[#79747e]">{p.r}</p></div>
                <MButton size="sm" variant="tonal">关注</MButton>
              </div>
            ))}
            <div className="rounded-[20px] bg-[#f3edf7] p-4">
              <p className="text-sm font-semibold text-[#1d1b20]">统计概览</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-[14px] bg-white p-3"><p className="text-lg font-bold text-[#6750a4]">128</p><p className="text-[11px] text-[#79747e]">项目</p></div>
                <div className="rounded-[14px] bg-white p-3"><p className="text-lg font-bold text-[#6750a4]">3.2k</p><p className="text-[11px] text-[#79747e]">关注</p></div>
                <div className="rounded-[14px] bg-white p-3"><p className="text-lg font-bold text-[#6750a4]">98%</p><p className="text-[11px] text-[#79747e]">满意度</p></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
