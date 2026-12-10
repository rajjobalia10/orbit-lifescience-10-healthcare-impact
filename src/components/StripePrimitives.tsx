import React from "react";

export function HoverArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`inline-block ml-[6px] overflow-visible align-middle shrink-0 ${className}`}
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="arrow-stem"
        d="M0 5H7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="arrow-chevron"
        d="M3.5 1.75L6.75 5L3.5 8.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpandCornerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M11.25 4.75H15.25V8.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 15.25H4.75V11.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StripeButton({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "white" | "darkOutline" | "subtle";
  size?: "sm" | "md";
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const base =
    "btn stripe-arrow-trigger inline-flex items-center justify-center font-medium whitespace-nowrap rounded-full cursor-pointer select-none";
  const sizes = {
    sm: "h-[34px] pl-[14px] pr-[12px] text-[14px] leading-none",
    md: "h-[42px] pl-[18px] pr-[16px] text-[15px] leading-none",
  };
  const variants = {
    primary:
      "bg-[#533afd] text-white hover:bg-[#4032c8] shadow-[0_1px_1px_rgba(6,27,49,0.08),inset_0_1px_0_rgba(255,255,255,0.12)]",
    secondary:
      "bg-white text-[#061b31] border border-[#d4dee9] hover:border-[#95a4ba] hover:bg-[#f8fafd]",
    white:
      "bg-white text-[#061b31] hover:bg-[#f5f5ff] shadow-[0_1px_2px_rgba(0,0,0,0.12)]",
    darkOutline:
      "bg-white/[0.06] text-white border border-white/20 hover:bg-white/[0.12] hover:border-white/35",
    subtle:
      "bg-[#f5f5ff] text-[#533afd] hover:bg-[#e8e9ff]",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <HoverArrow />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={cls} onClick={onClick}>
      {content}
    </button>
  );
}

export function IconButton({
  label,
  onClick,
  children,
  dark = false,
  disabled = false,
  className = "",
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
  dark?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`icon-btn ${dark ? "icon-btn-dark" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

export function StripeLink({
  href = "#",
  children,
  dark = false,
  className = "",
}: {
  href?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`stripe-arrow-trigger inline-flex items-center font-medium text-[15px] leading-[1.35] transition-colors duration-150 ${
        dark
          ? "text-[#92adff] hover:text-white"
          : "text-[#533afd] hover:text-[#2e2b8c]"
      } ${className}`}
    >
      <span>{children}</span>
      <HoverArrow />
    </a>
  );
}
