import { useState, useRef } from "react";
import { Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, FileText, Image as ImageIcon, Upload, CloudUpload, FileCheck2, Loader2, Trash2, Volume2, Sun, Moon, Bell, Wifi, Bluetooth, MapPin, User } from "lucide-react";
import { SectionCard, CategoryHeader, MButton, FieldLabel, HelperText, useToast, useClickOutside } from "../components/primitives";

export default function SelectionSection() {
  return (
    <div className="space-y-10">
      <CategoryHeader id="selection" index="05" title="选择与上传" en="Selection & Upload" desc="单选、复选、开关、滑块、下拉、日期、时间与文件上传 — 全部可交互。" count={8} />
      <RadioDemo />
      <CheckboxDemo />
      <SwitchDemo />
      <SliderDemo />
      <SelectDemo />
      <DateDemo />
      <TimeDemo />
      <UploadDemo />
    </div>
  );
}

function RadioDemo() {
  const [val, setVal] = useState("design");
  const [plan, setPlan] = useState("pro");
  const options = [
    { id: "design", label: "产品设计师", desc: "负责视觉与交互设计", Icon: User },
    { id: "frontend", label: "前端工程师", desc: "React / TypeScript", Icon: User },
    { id: "pm", label: "产品经理", desc: "需求与路线图", Icon: User },
  ];
  return (
    <SectionCard id="radio" title="单选框" en="Radio" desc="M3 单选按钮：选中时外圈填充 + 内点缩放动画，支持卡片式单选。" code={`<RadioGroup
  options={["设计师", "工程师"]}
  value={value} onChange={setValue}
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <FieldLabel>标准单选</FieldLabel>
          <div className="space-y-2">
            {options.map(({ id, label, desc }) => (
              <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-3.5 transition ${val === id ? "border-[#6750a4] bg-[#f3edf7]" : "border-[#e6e0e9] bg-white hover:bg-[#f7f2fa]"}`}>
                <span className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${val === id ? "border-[#6750a4]" : "border-[#79747e]"}`}>
                  <span className={`h-3 w-3 rounded-full bg-[#6750a4] transition-transform ${val === id ? "scale-100" : "scale-0"}`} />
                </span>
                <input type="radio" name="role" className="hidden" checked={val === id} onChange={() => setVal(id)} />
                <span className="flex-1"><span className="block text-sm font-medium text-[#1d1b20]">{label}</span><span className="block text-xs text-[#79747e]">{desc}</span></span>
                {val === id && <Check className="h-4 w-4 text-[#6750a4]" />}
              </label>
            ))}
          </div>
        </div>
        <div>
          <FieldLabel>卡片单选（套餐）</FieldLabel>
          <div className="grid grid-cols-3 gap-2">
            {[{ id: "free", label: "免费版", price: "¥0" }, { id: "pro", label: "专业版", price: "¥49" }, { id: "team", label: "团队版", price: "¥99" }].map((p) => (
              <button key={p.id} onClick={() => setPlan(p.id)} className={`relative rounded-[20px] border-2 p-4 text-center transition ${plan === p.id ? "border-[#6750a4] bg-[#eaddff]" : "border-[#e6e0e9] bg-white hover:border-[#cac4d0]"}`}>
                {plan === p.id && <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#6750a4] text-white"><Check className="h-3.5 w-3.5" /></span>}
                <p className="text-xs font-medium text-[#49454f]">{p.label}</p>
                <p className="mt-1 text-lg font-bold text-[#1d1b20]">{p.price}</p>
                <p className="text-[11px] text-[#79747e]">/ 月</p>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#49454f]">已选：<strong className="text-[#6750a4]">{plan === "free" ? "免费版" : plan === "pro" ? "专业版" : "团队版"}</strong></p>
          <div className="mt-3 flex gap-2">
            <span className={`rounded-full px-3 py-1 text-xs ${val === "design" ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#49454f]"}`}>角色：{val}</span>
            <span className="rounded-full bg-[#f3edf7] px-3 py-1 text-xs text-[#49454f]">套餐：{plan}</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState<string[]>(["design", "code"]);
  const [agree, setAgree] = useState(true);
  const items = [
    { id: "design", label: "设计评审", desc: "周五 14:00" },
    { id: "code", label: "代码评审", desc: "周五 16:00" },
    { id: "product", label: "产品需求会", desc: "周一 10:00" },
    { id: "retro", label: "复盘会议", desc: "周三 15:00" },
  ];
  const toggle = (id: string) => setChecked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const all = checked.length === items.length;
  return (
    <SectionCard id="checkbox" title="复选框" en="Checkbox" desc="M3 复选框：选中填充 + 对勾动画，支持全选与中间态。" code={`<Checkbox
  checked={checked}
  onChange={setChecked}
  label="设计评审"
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <FieldLabel>会议选择</FieldLabel>
          <label className="mb-2 flex cursor-pointer items-center gap-3 rounded-[16px] bg-[#f3edf7] p-3.5">
            <span onClick={(e) => { e.preventDefault(); setChecked(all ? [] : items.map((i) => i.id)); }} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border-2 transition ${all ? "border-[#6750a4] bg-[#6750a4] text-white" : checked.length > 0 ? "border-[#6750a4] bg-[#6750a4]/30 text-white" : "border-[#79747e] bg-white"}`}>
              {all ? <Check className="h-4 w-4" /> : checked.length > 0 ? <span className="h-2 w-2 rounded-sm bg-[#6750a4]" /> : null}
            </span>
            <span className="text-sm font-semibold text-[#1d1b20]">全选</span>
            <span className="ml-auto text-xs text-[#79747e]">{checked.length}/{items.length}</span>
          </label>
          <div className="space-y-2">
            {items.map((it) => (
              <label key={it.id} className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-3.5 transition ${checked.includes(it.id) ? "border-[#6750a4] bg-[#f3edf7]" : "border-[#e6e0e9] bg-white hover:bg-[#f7f2fa]"}`}>
                <span onClick={(e) => { e.preventDefault(); toggle(it.id); }} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border-2 transition ${checked.includes(it.id) ? "border-[#6750a4] bg-[#6750a4] text-white" : "border-[#79747e] bg-white"}`}>
                  {checked.includes(it.id) && <Check className="h-4 w-4" />}
                </span>
                <span className="flex-1"><span className="block text-sm font-medium text-[#1d1b20]">{it.label}</span><span className="block text-xs text-[#79747e]">{it.desc}</span></span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <FieldLabel>协议勾选</FieldLabel>
          <div className="space-y-3 rounded-[20px] border border-[#ece6f0] bg-white p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <span onClick={(e) => { e.preventDefault(); setAgree(!agree); }} className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border-2 transition ${agree ? "border-[#6750a4] bg-[#6750a4] text-white" : "border-[#79747e]"}`}>{agree && <Check className="h-4 w-4" />}</span>
              <span className="text-sm leading-relaxed text-[#49454f]">我已阅读并同意 <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-[#6750a4] underline-offset-4 hover:underline">《用户协议》</a> 与 <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-[#6750a4] underline-offset-4 hover:underline">《隐私政策》</a></span>
            </label>
            <div className="flex gap-2">
              <MButton size="sm" variant="filled" disabled={!agree}>确认注册</MButton>
              <MButton size="sm" variant="text">查看协议</MButton>
            </div>
            {!agree && <p className="text-xs text-[#b3261e]">请先勾选协议后才能注册</p>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["已禁用", "中间态", "选中态"].map((t, i) => (
              <span key={t} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${i === 0 ? "border-[#1d1b20]/12 text-[#1d1b20]/38" : i === 1 ? "border-[#6750a4] bg-[#6750a4]/15 text-[#6750a4]" : "border-[#6750a4] bg-[#6750a4] text-white"}`}>
                <span className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${i === 0 ? "border-[#1d1b20]/20" : "border-current"}`}>{i === 2 && <Check className="h-3 w-3" />}{i === 1 && <span className="h-1.5 w-1.5 rounded-sm bg-current" />}</span> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function SwitchDemo() {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);
  const [notif, setNotif] = useState(true);
  const [dark, setDark] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const rows = [
    { label: "Wi-Fi", desc: "Capsule-5G", Icon: Wifi, val: wifi, set: setWifi },
    { label: "蓝牙", desc: "已关闭", Icon: Bluetooth, val: bt, set: setBt },
    { label: "通知", desc: "允许推送通知", Icon: Bell, val: notif, set: setNotif },
    { label: "深色模式", desc: "跟随系统", Icon: Moon, val: dark, set: setDark },
    { label: "飞行模式", desc: "关闭所有无线连接", Icon: Sun, val: airplane, set: setAirplane },
  ];
  return (
    <SectionCard id="switch" title="开关" en="Switch" desc="M3 开关：轨道填充 + 拇指滑动，支持图标与禁用状态。" code={`<Switch
  checked={wifi}
  onChange={setWifi}
  label="Wi-Fi"
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white">
          {rows.map(({ label, desc, Icon, val, set }, i) => (
            <div key={label} className={`flex items-center gap-3 px-4 py-3.5 ${i !== rows.length - 1 ? "border-b border-[#ece6f0]" : ""}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${val ? "bg-[#eaddff] text-[#6750a4]" : "bg-[#f3edf7] text-[#79747e]"}`}><Icon className="h-5 w-5" /></span>
              <span className="flex-1"><span className="block text-sm font-medium text-[#1d1b20]">{label}</span><span className="block text-xs text-[#79747e]">{desc}</span></span>
              <SwitchBtn checked={val} onChange={set} />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-6 rounded-[20px] bg-[#f3edf7] p-5">
            <div className="flex flex-col items-center gap-2"><SwitchBtn checked={wifi} onChange={setWifi} /><span className="text-xs text-[#49454f]">开启</span></div>
            <div className="flex flex-col items-center gap-2"><SwitchBtn checked={bt} onChange={setBt} /><span className="text-xs text-[#49454f]">关闭</span></div>
            <div className="flex flex-col items-center gap-2"><SwitchBtn checked={false} disabled /><span className="text-xs text-[#79747e]">禁用</span></div>
            <div className="flex flex-col items-center gap-2"><SwitchBtn checked={true} disabled /><span className="text-xs text-[#79747e]">禁用开</span></div>
          </div>
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#79747e]">当前状态</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {rows.map((r) => <span key={r.label} className={`rounded-full px-3 py-1 text-xs font-medium ${r.val ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#79747e]"}`}>{r.label} {r.val ? "开" : "关"}</span>)}
            </div>
          </div>
          <p className="text-xs text-[#79747e]">点击开关切换状态 · 轨道 52×32 · 拇指 16→24 动画</p>
        </div>
      </div>
    </SectionCard>
  );
}

function SwitchBtn({ checked, onChange, disabled }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button disabled={disabled} onClick={() => onChange?.(!checked)} className={`switch-track relative h-8 w-[52px] shrink-0 rounded-full border-2 ${disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"} ${checked ? "border-[#6750a4] bg-[#6750a4]" : "border-[#79747e] bg-[#e6e0e9]"}`} aria-pressed={checked}>
      <span className={`switch-thumb absolute top-1/2 -translate-y-1/2 rounded-full ${checked ? "left-[26px] h-6 w-6 bg-white" : "left-[3px] h-4 w-4 bg-[#79747e]"}`} />
    </button>
  );
}

function SliderDemo() {
  const [vol, setVol] = useState(65);
  const [brightness, setBrightness] = useState(80);
  const [range, setRange] = useState<[number, number]>([20, 80]);
  const [temp, setTemp] = useState(24);
  return (
    <SectionCard id="slider" title="滑块" en="Slider" desc="单值、双值区间与带刻度滑块，拖动实时更新数值。" code={`<Slider
  value={65} min={0} max={100}
  onChange={setValue}
  showValue
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between"><FieldLabel>音量 Volume</FieldLabel><span className="rounded-full bg-[#eaddff] px-3 py-1 font-mono text-xs font-semibold text-[#21005d]">{vol}</span></div>
            <div className="flex items-center gap-3">
              <Volume2 className="h-5 w-5 shrink-0 text-[#79747e]" />
              <input type="range" min={0} max={100} value={vol} onChange={(e) => setVol(+e.target.value)} className="w-full" />
              <Volume2 className="h-5 w-5 shrink-0 text-[#6750a4]" />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[10px] text-[#79747e]"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between"><FieldLabel>亮度 Brightness</FieldLabel><span className="rounded-full bg-[#eaddff] px-3 py-1 font-mono text-xs font-semibold text-[#21005d]">{brightness}%</span></div>
            <div className="flex items-center gap-3">
              <Sun className="h-5 w-5 shrink-0 text-[#79747e]" />
              <input type="range" min={0} max={100} value={brightness} onChange={(e) => setBrightness(+e.target.value)} className="w-full" />
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#ece6f0]"><div className="h-full rounded-full bg-gradient-to-r from-[#ffeed3] to-[#f9a825] transition-all" style={{ width: `${brightness}%` }} /></div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between"><FieldLabel>温度 Temperature</FieldLabel><span className="rounded-full bg-[#eaddff] px-3 py-1 font-mono text-xs font-semibold text-[#21005d]">{temp}°C</span></div>
            <input type="range" min={16} max={32} value={temp} onChange={(e) => setTemp(+e.target.value)} className="w-full" />
            <div className="mt-1 flex justify-between text-[11px] text-[#79747e]"><span>16° 冷</span><span>24° 舒适</span><span>32° 热</span></div>
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <div className="mb-2 flex items-center justify-between"><FieldLabel>区间选择 Range</FieldLabel><span className="rounded-full bg-[#eaddff] px-3 py-1 font-mono text-xs font-semibold text-[#21005d]">{range[0]} – {range[1]}</span></div>
            <div className="relative h-6">
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#eaddff]" />
              <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#6750a4]" style={{ left: `${range[0]}%`, width: `${range[1] - range[0]}%` }} />
              <input type="range" min={0} max={100} value={range[0]} onChange={(e) => setRange([Math.min(+e.target.value, range[1] - 5), range[1]])} className="absolute inset-x-0 w-full bg-transparent" />
              <input type="range" min={0} max={100} value={range[1]} onChange={(e) => setRange([range[0], Math.max(+e.target.value, range[0] + 5)])} className="absolute inset-x-0 w-full bg-transparent" />
            </div>
            <HelperText hint="拖动两个滑块调整区间" />
          </div>
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#79747e]">预览</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 rounded-[16px] bg-[#f3edf7] p-4 text-center">
                <p className="text-2xl font-bold text-[#6750a4]">{vol}</p><p className="text-xs text-[#79747e]">音量</p>
              </div>
              <div className="flex-1 rounded-[16px] bg-[#f3edf7] p-4 text-center">
                <p className="text-2xl font-bold text-[#6750a4]">{brightness}%</p><p className="text-xs text-[#79747e]">亮度</p>
              </div>
              <div className="flex-1 rounded-[16px] bg-[#f3edf7] p-4 text-center">
                <p className="text-2xl font-bold text-[#6750a4]">{temp}°</p><p className="text-xs text-[#79747e]">温度</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function SelectDemo() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("设计");
  const [country, setCountry] = useState("中国");
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const options = ["设计", "开发", "产品", "运营", "市场"];
  const countries = ["中国", "美国", "日本", "英国", "德国"];
  return (
    <SectionCard id="select" title="下拉选择框" en="Select / Dropdown" desc="自定义下拉菜单：选中态、图标与搜索过滤。" code={`<Select
  options={["设计", "开发"]}
  value={value} onChange={setValue}
  placeholder="请选择"
/>`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div ref={ref}>
          <FieldLabel>职业选择</FieldLabel>
          <div className="relative">
            <button onClick={() => setOpen(!open)} className={`flex h-14 w-full items-center gap-2 rounded-[16px] border bg-white px-4 text-left transition ${open ? "border-[#6750a4] ring-4 ring-[#6750a4]/10" : "border-[#79747e]"}`}>
              <User className="h-5 w-5 shrink-0 text-[#6750a4]" />
              <span className="flex-1 text-[15px] text-[#1d1b20]">{value}</span>
              <ChevronDown className={`h-4 w-4 text-[#79747e] transition ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
              <div className="animate-slide-down absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-[20px] border border-[#ece6f0] bg-white p-1.5 shadow-pop">
                {options.map((o) => (
                  <button key={o} onClick={() => { setValue(o); setOpen(false); }} className={`flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-sm transition ${value === o ? "bg-[#eaddff] font-medium text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                    {value === o ? <Check className="h-4 w-4 text-[#6750a4]" /> : <span className="w-4" />} {o}
                  </button>
                ))}
              </div>
            )}
          </div>
          <HelperText hint="点击展开下拉菜单" />
        </div>
        <div>
          <FieldLabel>国家 / 地区</FieldLabel>
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <button key={c} onClick={() => setCountry(c)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition ${country === c ? "bg-[#6750a4] text-white" : "bg-white border border-[#cac4d0] text-[#49454f] hover:bg-[#f3edf7]"}`}>
                <MapPin className="h-3.5 w-3.5" /> {c}
              </button>
            ))}
          </div>
          <HelperText hint={`已选：${country}`} />
        </div>
      </div>
    </SectionCard>
  );
}

function DateDemo() {
  const today = new Date();
  const [selected, setSelected] = useState(today.getDate());
  const [monthOffset, setMonthOffset] = useState(0);
  const [dateVal, setDateVal] = useState("2026-05-20");
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const year = base.getFullYear(), month = base.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const isToday = (d: number) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  return (
    <SectionCard id="date-picker" title="日期选择器" en="Date Picker" desc="日历弹窗：月份切换、今日高亮与选中态，支持日期输入。" code={`<DatePicker
  value="2026-05-20"
  onChange={setDate}
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <FieldLabel>日期输入</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4]">
            <Calendar className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <input type="date" value={dateVal} onChange={(e) => setDateVal(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" />
          </div>
          <HelperText hint={`已选：${dateVal}`} />
          <div className="mt-4 flex flex-wrap gap-2">
            {["今天", "明天", "下周一", "月底"].map((t, i) => (
              <button key={t} onClick={() => { const d = new Date(); if (i === 1) d.setDate(d.getDate() + 1); if (i === 2) d.setDate(d.getDate() + (8 - d.getDay()) % 7 || 7); if (i === 3) d.setDate(new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()); setDateVal(d.toISOString().slice(0, 10)); }} className="rounded-full bg-[#f3edf7] px-3.5 py-1.5 text-xs font-medium text-[#6750a4] hover:bg-[#eaddff]">{t}</button>
            ))}
          </div>
        </div>
        <div>
          <FieldLabel>日历选择</FieldLabel>
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <button onClick={() => setMonthOffset(monthOffset - 1)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronLeft className="h-5 w-5" /></button>
              <span className="font-semibold text-[#1d1b20]">{year} 年 {month + 1} 月</span>
              <button onClick={() => setMonthOffset(monthOffset + 1)} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f3edf7]"><ChevronRight className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[#79747e]">
              {["日", "一", "二", "三", "四", "五", "六"].map((d) => <span key={d} className="py-1">{d}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {cells.map((d, i) => (
                <button key={i} disabled={d === null} onClick={() => d && setSelected(d)} className={`flex h-9 items-center justify-center rounded-full text-sm transition ${d === null ? "invisible" : selected === d && monthOffset === 0 ? "bg-[#6750a4] font-semibold text-white" : isToday(d!) ? "bg-[#eaddff] font-semibold text-[#21005d]" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>
                  {d ?? ""}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#ece6f0] pt-3">
              <span className="text-xs text-[#79747e]">已选 {year}-{String(month + 1).padStart(2, "0")}-{String(selected).padStart(2, "0")}</span>
              <button onClick={() => { setMonthOffset(0); setSelected(today.getDate()); }} className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs font-medium text-[#6750a4]">回到今天</button>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function TimeDemo() {
  const [time, setTime] = useState("14:30");
  const [hour, setHour] = useState(14);
  const [minute, setMinute] = useState(30);
  const [ampm, setAmpm] = useState<"AM" | "PM">("PM");
  const sync = (h: number, m: number, a: "AM" | "PM") => {
    const hh = a === "PM" && h !== 12 ? h + 12 : a === "AM" && h === 12 ? 0 : h;
    setTime(`${String(hh).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  };
  return (
    <SectionCard id="time-picker" title="时间选择器" en="Time Picker" desc="时钟式选择：小时 / 分钟 / 上下午切换，实时同步。" code={`<TimePicker
  value="14:30"
  onChange={setTime}
/>`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <FieldLabel>时间输入</FieldLabel>
          <div className="flex h-14 items-center gap-2 rounded-[16px] border border-[#79747e] bg-white px-4 transition focus-within:border-[#6750a4]">
            <Clock className="h-5 w-5 shrink-0 text-[#6750a4]" />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full bg-transparent text-[15px] outline-none" />
          </div>
          <HelperText hint={`已选：${time}`} />
          <div className="mt-4 flex flex-wrap gap-2">
            {["09:00", "12:30", "18:00", "23:59"].map((t) => <button key={t} onClick={() => setTime(t)} className="rounded-full bg-[#f3edf7] px-3.5 py-1.5 font-mono text-xs text-[#6750a4] hover:bg-[#eaddff]">{t}</button>)}
          </div>
        </div>
        <div>
          <FieldLabel>时钟选择器</FieldLabel>
          <div className="rounded-[20px] border border-[#ece6f0] bg-white p-4 shadow-card">
            <div className="flex items-center justify-center gap-2">
              <div className="flex flex-col items-center gap-1">
                <div className="grid grid-cols-4 gap-1">
                  {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((h) => (
                    <button key={h} onClick={() => { setHour(h); sync(h, minute, ampm); }} className={`flex h-9 w-9 items-center justify-center rounded-full text-sm transition ${hour === h ? "bg-[#6750a4] font-semibold text-white" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>{h}</button>
                  ))}
                </div>
                <span className="text-[11px] text-[#79747e]">小时</span>
              </div>
              <span className="text-2xl font-bold text-[#cac4d0]">:</span>
              <div className="flex flex-col items-center gap-1">
                <div className="grid grid-cols-3 gap-1">
                  {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((m) => (
                    <button key={m} onClick={() => { setMinute(m); sync(hour, m, ampm); }} className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs transition ${minute === m ? "bg-[#6750a4] font-semibold text-white" : "text-[#49454f] hover:bg-[#f3edf7]"}`}>{String(m).padStart(2, "0")}</button>
                  ))}
                </div>
                <span className="text-[11px] text-[#79747e]">分钟</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 border-t border-[#ece6f0] pt-3">
              {(["AM", "PM"] as const).map((a) => (
                <button key={a} onClick={() => { setAmpm(a); sync(hour, minute, a); }} className={`rounded-full px-5 py-2 text-sm font-medium transition ${ampm === a ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#49454f]"}`}>{a === "AM" ? "上午" : "下午"}</button>
              ))}
              <span className="ml-2 rounded-full bg-[#eaddff] px-3 py-1 font-mono text-sm font-semibold text-[#21005d]">{time}</span>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function UploadDemo() {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string; progress: number; done: boolean }[]>([
    { name: "design-system.fig", size: "12.4 MB", progress: 100, done: true },
    { name: "prototype-v2.png", size: "3.2 MB", progress: 64, done: false },
  ]);
  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = Array.from(list).map((f) => ({ name: f.name, size: (f.size / 1024 / 1024).toFixed(1) + " MB", progress: 0, done: false }));
    setFiles((p) => [...p, ...next]);
    next.forEach((f, idx) => {
      let p = 0;
      const timer = setInterval(() => {
        p += Math.random() * 22;
        if (p >= 100) { clearInterval(timer); setFiles((prev) => prev.map((x) => (x.name === f.name ? { ...x, progress: 100, done: true } : x))); toast({ title: "上传完成", desc: f.name }); }
        else setFiles((prev) => prev.map((x) => (x.name === f.name ? { ...x, progress: Math.floor(p) } : x)));
      }, 220 + idx * 60);
    });
  };
  const remove = (name: string) => setFiles((p) => p.filter((f) => f.name !== name));
  return (
    <SectionCard id="file-upload" title="文件上传" en="File Upload" desc="拖拽上传区 + 文件列表 + 进度条，支持点击选择与拖放。" code={`<FileUpload
  accept=".png,.jpg"
  onUpload={(files) => console.log(files)}
/>`}>
      <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }} onClick={() => inputRef.current?.click()} className={`flex cursor-pointer flex-col items-center justify-center rounded-[24px] border-2 border-dashed p-8 text-center transition ${drag ? "border-[#6750a4] bg-[#eaddff]/50" : "border-[#cac4d0] bg-white hover:border-[#6750a4] hover:bg-[#f7f2fa]"}`}>
        <span className={`flex h-16 w-16 items-center justify-center rounded-full transition ${drag ? "bg-[#6750a4] text-white scale-110" : "bg-[#eaddff] text-[#6750a4]"}`}><CloudUpload className="h-8 w-8" /></span>
        <p className="mt-4 font-semibold text-[#1d1b20]">{drag ? "松开鼠标开始上传" : "拖拽文件到此处，或点击上传"}</p>
        <p className="mt-1 text-sm text-[#79747e]">支持 PNG / JPG / PDF / ZIP，单个文件不超过 50MB</p>
        <MButton size="sm" variant="tonal" icon={<Upload className="h-4 w-4" />} className="mt-4 pointer-events-none">选择文件</MButton>
      </div>
      <div className="mt-4 space-y-2">
        {files.map((f) => (
          <div key={f.name} className="flex items-center gap-3 rounded-[16px] border border-[#ece6f0] bg-white p-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] ${f.done ? "bg-[#c4eed0] text-[#146c2e]" : "bg-[#eaddff] text-[#6750a4]"}`}>
              {f.done ? <FileCheck2 className="h-5 w-5" /> : f.name.endsWith(".png") || f.name.endsWith(".jpg") ? <ImageIcon className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#1d1b20]">{f.name}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ece6f0]"><div className={`h-full rounded-full transition-all ${f.done ? "bg-[#146c2e]" : "bg-[#6750a4]"}`} style={{ width: `${f.progress}%` }} /></div>
                <span className="font-mono text-[11px] text-[#79747e]">{f.done ? "完成" : `${f.progress}%`}</span>
              </div>
            </div>
            <span className="hidden font-mono text-[11px] text-[#79747e] sm:block">{f.size}</span>
            {!f.done && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#6750a4]" />}
            <button onClick={() => remove(f.name)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#79747e] hover:bg-[#f9dedc] hover:text-[#b3261e]"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
        {files.length === 0 && <p className="py-4 text-center text-sm text-[#79747e]">暂无文件，点击上方区域上传</p>}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-[#79747e]">
        <span>共 {files.length} 个文件 · {files.filter((f) => f.done).length} 个已完成</span>
        <button onClick={() => setFiles([])} className="font-medium text-[#6750a4] hover:underline">清空全部</button>
      </div>
    </SectionCard>
  );
}
