import React, { createContext, useCallback, useContext, useState } from "react";
import { Check, ChevronDown, Code2, Copy, X } from "lucide-react";
import { cn } from "../utils/cn";

/* ---------- Toast ---------- */
type Toast = { id: number; title: string; desc?: string; icon?: React.ReactNode };
const ToastCtx = createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((p) => [...p, { ...t, id }]);
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), 3200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-6 left-1/2 z-[120] flex -translate-x-1/2 flex-col items-center gap-2 pointer-events-none px-4 w-full max-w-md">
        {toasts.map((t) => (
          <div key={t.id} className="animate-toast-in pointer-events-auto flex w-full items-center gap-3 rounded-full bg-[#1d1b20] py-3 pl-4 pr-3 text-white shadow-pop">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">{t.icon ?? <Check className="h-4 w-4" />}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-tight">{t.title}</p>
              {t.desc && <p className="truncate text-xs text-white/70">{t.desc}</p>}
            </div>
            <button onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))} className="rounded-full p-1.5 hover:bg-white/15"><X className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- SectionCard (Demo wrapper) ---------- */
export function SectionCard({
  id, title, en, desc, code, children, badge,
}: {
  id: string; title: string; en?: string; desc: string; code: string; children: React.ReactNode; badge?: string;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const copyCode = async () => {
    try { await navigator.clipboard.writeText(code); } catch {}
    setCopied(true); toast({ title: "代码已复制", desc: title });
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <article id={id} className="scroll-mt-32 overflow-hidden rounded-[28px] border border-[#e6e0e9] bg-white shadow-card">
      <header className="flex flex-wrap items-start justify-between gap-3 px-6 pt-6 pb-4 sm:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-[#1d1b20]">{title}</h3>
            {en && <span className="rounded-full bg-[#f3edf7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6750a4]">{en}</span>}
            {badge && <span className="rounded-full bg-[#d3e3fd] px-2.5 py-0.5 text-[11px] font-medium text-[#0b57d0]">{badge}</span>}
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#49454f]">{desc}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={() => setShowCode(!showCode)} className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition", showCode ? "bg-[#6750a4] text-white" : "bg-[#f3edf7] text-[#6750a4] hover:bg-[#eaddff]")}>
            <Code2 className="h-3.5 w-3.5" /> {showCode ? "隐藏代码" : "查看代码"}
          </button>
          <button onClick={copyCode} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f3edf7] text-[#6750a4] transition hover:bg-[#eaddff]" title="复制代码">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </header>
      <div className="px-6 pb-6 sm:px-8">
        <div className="rounded-[20px] border border-[#ece6f0] bg-[#f7f2fa]/70 p-5 sm:p-6">{children}</div>
        {showCode && (
          <div className="animate-slide-down mt-4 overflow-hidden rounded-[20px] bg-[#1d1b20]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
              <span className="font-mono text-[11px] text-white/60">tsx · {id}</span>
              <button onClick={copyCode} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white hover:bg-white/20">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "已复制" : "复制"}</button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#eaddff]"><code>{code}</code></pre>
          </div>
        )}
      </div>
    </article>
  );
}

/* ---------- Category header ---------- */
export function CategoryHeader({ id, index, title, en, desc, count }: { id: string; index: string; title: string; en: string; desc: string; count: number }) {
  return (
    <div id={id} className="scroll-mt-32 pt-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6750a4] font-mono text-sm font-bold text-white shadow-elevated">{index}</span>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1d1b20]">{title} <span className="ml-1 text-sm font-medium text-[#79747e]">{en}</span></h2>
          <p className="text-sm text-[#49454f]">{desc}</p>
        </div>
        <span className="ml-auto hidden shrink-0 rounded-full border border-[#cac4d0] px-3 py-1 text-xs font-medium text-[#49454f] sm:block">{count} 个组件</span>
      </div>
      <div className="mt-5 h-px bg-gradient-to-r from-[#eaddff] via-[#cac4d0] to-transparent" />
    </div>
  );
}

/* ---------- Button ---------- */
type BtnVariant = "filled" | "tonal" | "outlined" | "text" | "elevated" | "error";
export function MButton({ variant = "filled", size = "md", icon, children, className, ...props }: {
  variant?: BtnVariant; size?: "sm" | "md" | "lg"; icon?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const sizes = { sm: "h-9 px-4 text-[13px]", md: "h-11 px-6 text-sm", lg: "h-13 px-8 text-[15px]" };
  const variants: Record<BtnVariant, string> = {
    filled: "bg-[#6750a4] text-white shadow-elevated hover:shadow-pop disabled:bg-[#1d1b20]/12 disabled:text-[#1d1b20]/38 disabled:shadow-none",
    tonal: "bg-[#e8def8] text-[#1d192b] hover:bg-[#ddd3f0] disabled:bg-[#1d1b20]/8 disabled:text-[#1d1b20]/38",
    outlined: "border border-[#79747e] text-[#6750a4] hover:bg-[#6750a4]/8 disabled:border-[#1d1b20]/12 disabled:text-[#1d1b20]/38",
    text: "text-[#6750a4] hover:bg-[#6750a4]/8 disabled:text-[#1d1b20]/38",
    elevated: "bg-[#f3edf7] text-[#6750a4] shadow-elevated hover:shadow-pop disabled:text-[#1d1b20]/38 disabled:shadow-none",
    error: "bg-[#b3261e] text-white hover:bg-[#a02018]",
  };
  return (
    <button className={cn("state-layer inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-all active:scale-[.98] disabled:cursor-not-allowed disabled:active:scale-100", sizes[size], variants[variant], className)} {...props}>
      {icon}{children}
    </button>
  );
}

export function MIconButton({ variant = "standard", active, children, className, ...props }: {
  variant?: "standard" | "filled" | "tonal" | "outlined"; active?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = {
    standard: active ? "bg-[#eaddff] text-[#21005d]" : "text-[#49454f] hover:bg-[#1d1b20]/8",
    filled: "bg-[#6750a4] text-white hover:bg-[#5a4496]",
    tonal: "bg-[#e8def8] text-[#1d192b] hover:bg-[#ddd3f0]",
    outlined: "border border-[#79747e] text-[#49454f] hover:bg-[#6750a4]/8",
  }[variant];
  return <button className={cn("state-layer inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition active:scale-95", v, className)} {...props}>{children}</button>;
}

/* ---------- Chip / Tag ---------- */
export function Chip({ children, icon, selected, onClose, className }: { children: React.ReactNode; icon?: React.ReactNode; selected?: boolean; onClose?: () => void; className?: string }) {
  return (
    <span className={cn("inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition", selected ? "border-transparent bg-[#e8def8] text-[#1d192b]" : "border-[#79747e] bg-white text-[#49454f] hover:bg-[#f3edf7]", className)}>
      {icon}{children}
      {onClose && <button onClick={onClose} className="ml-0.5 rounded-full p-0.5 hover:bg-black/10"><X className="h-3.5 w-3.5" /></button>}
    </span>
  );
}

/* ---------- TextField wrapper ---------- */
export function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return <label className="mb-2 block text-sm font-medium text-[#1d1b20]">{children}{required && <span className="ml-1 text-[#b3261e]">*</span>}</label>;
}
export function HelperText({ error, hint }: { error?: string; hint?: string }) {
  if (error) return <p className="mt-1.5 flex items-center gap-1 text-xs text-[#b3261e]">{error}</p>;
  if (hint) return <p className="mt-1.5 text-xs text-[#49454f]">{hint}</p>;
  return null;
}

/* ---------- Avatar ---------- */
export function Avatar({ name, src, size = 40, color, className }: { name: string; src?: string; size?: number; color?: string; className?: string }) {
  const bg = color ?? ["#eaddff", "#d3e3fd", "#ffd8e4", "#c4eed0", "#ffeed3"][name.charCodeAt(0) % 5];
  const fg = ["#21005d", "#0b57d0", "#7d5260", "#146c2e", "#7a4a00"][name.charCodeAt(0) % 5];
  if (src) return <img src={src} alt={name} style={{ width: size, height: size }} className={cn("shrink-0 rounded-full object-cover ring-2 ring-white", className)} />;
  return (
    <span style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.38 }} className={cn("inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-white", className)}>
      {name.slice(0, 1)}
    </span>
  );
}

/* ---------- Badge ---------- */
export function BadgeDot({ children, count, dot, className }: { children: React.ReactNode; count?: number; dot?: boolean; className?: string }) {
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      {dot ? (
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#b3261e] ring-2 ring-white" />
      ) : count !== undefined ? (
        <span className="absolute -right-2 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b3261e] px-1 text-[10px] font-bold text-white ring-2 ring-white">{count > 99 ? "99+" : count}</span>
      ) : null}
    </span>
  );
}

/* ---------- Dropdown (shared) ---------- */
export function useClickOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = React.useRef<T>(null);
  React.useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onOutside(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onOutside]);
  return ref;
}
export { ChevronDown };
