import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

interface ChildrenProps {
  children: ReactNode;
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

interface ImagePanelProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  uiId: string;
  eager?: boolean;
}

interface StatProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  unit: string;
  label: string;
  uiId: string;
}

interface OfficeCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  meta: string;
  price: string;
  uiId: string;
}

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  uiId: string;
}

export function PageShell({ children, ...props }: HTMLAttributes<HTMLElement> & ChildrenProps) {
  return (
    <main
      {...props}
      className="min-h-screen overflow-x-clip bg-[#f7f7f4] font-sans text-[#050505] dark:bg-[#0b0c0d] dark:text-[#f4f4ef]"
    >
      {children}
    </main>
  );
}

export function HeaderIconButton({ label, children, ...props }: IconButtonProps & ChildrenProps) {
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className="inline-grid h-[30px] min-w-[30px] place-items-center rounded-[5px] bg-black px-2 text-white transition hover:bg-[#2b2b2b] dark:bg-white dark:text-black dark:hover:bg-[#dddddd]"
    >
      {children}
    </button>
  );
}

export function SoftIconButton({ label, children, ...props }: IconButtonProps & ChildrenProps) {
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className="inline-grid h-[30px] min-w-[30px] place-items-center rounded-[5px] bg-black/[0.06] px-2 text-black transition hover:bg-black/[0.12] dark:bg-white/[0.12] dark:text-white dark:hover:bg-white/[0.20]"
    >
      {children}
    </button>
  );
}

export function OfficeButton({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex h-[30px] min-w-[188px] items-center justify-between rounded-[5px] bg-black px-3 text-[10px] font-medium uppercase leading-none tracking-[0] text-white transition hover:bg-[#2b2b2b] dark:bg-white dark:text-black dark:hover:bg-[#dddddd]"
    >
      {children}
    </a>
  );
}

export function TextControl({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & ChildrenProps) {
  return (
    <button
      {...props}
      className="inline-flex min-h-8 items-center bg-transparent p-0 text-[13px] font-medium uppercase leading-none text-current transition hover:opacity-60"
    >
      {children}
    </button>
  );
}

export function MenuLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="group grid border-b border-white/[0.18] py-5 text-white transition hover:opacity-70 md:grid-cols-[0.22fr_1fr]"
    >
      {children}
      <span aria-hidden="true" className="justify-self-end text-[24px] leading-none transition group-hover:translate-x-1 md:col-start-2">
        +
      </span>
    </a>
  );
}

export function Eyebrow({ children, ...props }: HTMLAttributes<HTMLParagraphElement> & ChildrenProps) {
  return (
    <p
      {...props}
      className="text-[11px] font-medium uppercase leading-[1.25] tracking-[0] text-black/[0.48] dark:text-white/[0.54]"
    >
      {children}
    </p>
  );
}

export function ArrowTextLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-[30px] w-fit items-center gap-3 rounded-[5px] bg-black px-3 text-[11px] font-medium uppercase leading-none text-white transition hover:bg-[#2b2b2b] dark:bg-white dark:text-black dark:hover:bg-[#dddddd]"
    >
      {children}
      <span aria-hidden="true" className="text-[18px] leading-none">
        ↗
      </span>
    </a>
  );
}

export function ImagePanel({ src, alt, uiId, eager = false, ...props }: ImagePanelProps) {
  return (
    <div
      {...props}
      data-melius-ui-id={uiId}
      data-melius-ui-role="image"
      className="relative h-full w-full overflow-hidden bg-[#d7dce1] dark:bg-[#181b1e]"
    >
      <img
        data-melius-ui-id={`${uiId}-image`}
        data-melius-ui-role="image"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : undefined}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className="h-full w-full object-cover transition duration-700 hover:scale-[1.018]"
      />
    </div>
  );
}

export function StatBlock({ value, unit, label, uiId, ...props }: StatProps) {
  return (
    <div
      {...props}
      data-melius-ui-id={uiId}
      data-melius-ui-role="metric"
      className="grid min-h-[124px] border-t border-black/[0.10] pt-5 dark:border-white/[0.16]"
    >
      <div className="flex items-start gap-3">
        <span data-melius-ui-id={`${uiId}-value`} className="text-[58px] font-normal leading-[0.9] tracking-[0] md:text-[74px]">
          {value}
        </span>
        <span data-melius-ui-id={`${uiId}-unit`} className="mt-1 text-[13px] font-medium uppercase leading-[1.15] text-black/[0.50] dark:text-white/[0.58]">
          {unit}
        </span>
      </div>
      <p data-melius-ui-id={`${uiId}-label`} className="self-end text-[12px] font-medium uppercase leading-[1.25] text-black/[0.56] dark:text-white/[0.60]">
        {label}
      </p>
    </div>
  );
}

export function OfficeCard({ title, meta, price, uiId, ...props }: OfficeCardProps) {
  return (
    <article
      {...props}
      data-melius-ui-id={uiId}
      data-melius-ui-role="card"
      className="grid gap-4 border-t border-black/[0.10] py-5 dark:border-white/[0.16] md:grid-cols-[1fr_0.7fr_0.4fr_auto] md:items-center"
    >
      <h3 data-melius-ui-id={`${uiId}-title`} className="text-[20px] font-normal uppercase leading-[1.05] tracking-[0] md:text-[26px]">
        {title}
      </h3>
      <p data-melius-ui-id={`${uiId}-meta`} className="text-[12px] font-medium uppercase leading-[1.35] text-black/[0.52] dark:text-white/[0.58]">
        {meta}
      </p>
      <p data-melius-ui-id={`${uiId}-price`} className="text-[14px] font-medium uppercase leading-none text-black/[0.64] dark:text-white/[0.70]">
        {price}
      </p>
      <a
        data-melius-ui-id={`${uiId}-link`}
        href="#request"
        className="inline-grid h-8 w-8 place-items-center rounded-[5px] bg-black text-[18px] leading-none text-white transition hover:bg-[#2b2b2b] dark:bg-white dark:text-black dark:hover:bg-[#dddddd]"
        aria-label={title}
      >
        ↗
      </a>
    </article>
  );
}

export function FormField({ label, uiId, ...props }: FormFieldProps) {
  return (
    <label data-melius-ui-id={uiId} data-melius-ui-role="field" className="grid gap-2 text-[11px] font-medium uppercase leading-none text-white/[0.58]">
      {label}
      <input
        {...props}
        data-melius-ui-id={`${uiId}-input`}
        className="h-11 rounded-none border-0 border-b border-white/[0.24] bg-transparent px-0 text-[16px] font-normal normal-case leading-none text-white placeholder:text-white/[0.36] focus:border-white focus:outline-none"
      />
    </label>
  );
}

export function FooterLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a {...props} className="text-[13px] font-medium uppercase leading-7 text-white/[0.62] transition hover:text-white">
      {children}
    </a>
  );
}

export function BarsIcon() {
  return (
    <span aria-hidden="true" className="grid w-7 gap-[5px]">
      <span className="h-[2px] w-7 bg-current" />
      <span className="h-[2px] w-4 bg-current" />
    </span>
  );
}

export function GridIcon() {
  return (
    <span aria-hidden="true" className="grid h-4 w-4 grid-cols-2 gap-[3px]">
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
    </span>
  );
}

export function HeartIcon() {
  return <span aria-hidden="true" className="text-[18px] leading-none">♡</span>;
}

export function DownIcon() {
  return <span aria-hidden="true" className="text-[22px] leading-none">↓</span>;
}
