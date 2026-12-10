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

export function StripeWordmark({
  className = "",
  color = "#061b31",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="25"
      viewBox="0 0 60 25"
      aria-label="Stripe logo"
      className={className}
    >
      <path
        fill={color}
        fillRule="evenodd"
        d="M59.6444 14.2813h-8.062c.1843 1.9296 1.5983 2.5476 3.2032 2.5476 1.6352 0 2.9534-.3656 4.0453-.9506v3.3179c-1.1186.7115-2.5964 1.1068-4.5645 1.1068-4.011 0-6.8218-2.5122-6.8218-7.4783 0-4.19441 2.3837-7.52509 6.3017-7.52509 3.912 0 5.9537 3.28038 5.9537 7.49819 0 .3982-.0372 1.261-.0556 1.4835Zm-5.9241-5.62407c-1.0294 0-2.1739.72812-2.1739 2.58387h4.2573c0-1.85362-1.0721-2.58387-2.0834-2.58387ZM40.9547 20.303c-1.4411 0-2.322-.6087-2.9133-1.0417l-.0088 4.6271-4.1181.8755-.0014-19.19053h3.7543l.0864 1.01784c.6035-.52914 1.6114-1.29157 3.2256-1.29162 2.8925 0 5.6162 2.6052 5.6162 7.39971 0 5.2327-2.6948 7.6037-5.6409 7.6037Zm-.959-11.35573c-.9453 0-1.5376.34559-1.9669.81586l.0245 6.11967c.3997.433.9763.7813 1.9424.7813 1.5231 0 2.5437-1.6575 2.5437-3.8745 0-2.1544-1.037-3.84233-2.5437-3.84233Zm-11.7602-3.3739h4.1341V20.0088h-4.1341V5.57337Zm0-4.694699L32.3696 0v3.35821l-4.1341.87868V.878671ZM23.9198 10.2223v9.7861h-4.1156V5.57296h3.6867l.1317 1.21751c1.0035-1.7722 3.0722-1.41321 3.6209-1.21594v3.78524c-.5242-.16908-2.2894-.42779-3.3237.86253Zm-8.5525 4.7221c0 2.4275 2.5988 1.6719 3.1263 1.4609v3.3522c-.5492.3013-1.5437.5458-2.8901.5458-2.4441 0-4.2773-1.7999-4.2773-4.2379l.0173-13.17658 4.0206-.85464.0032 3.5395h3.1278V9.0857h-3.1278v5.8588-.0001Zm-4.9069.7026c0 2.9645-2.31051 4.6562-5.73464 4.6562-1.41958 0-2.92289-.2761-4.453935-.9347v-3.9319c1.382085.7516 3.093705 1.315 4.457755 1.315.91864 0 1.53106-.2459 1.53106-1.0069C6.26064 13.7786 0 14.5192 0 9.95995 0 7.04457 2.27622 5.2998 5.61655 5.2998c1.36404 0 2.72806.20934 4.09208.75351V9.9317c-1.25265-.67618-2.84332-1.05979-4.09588-1.05979-.86296 0-1.44753.24965-1.44753.8924.0001 1.85329 6.29518.97249 6.29518 5.88279v-.0001Z"
        clipRule="evenodd"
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
    "stripe-arrow-trigger inline-flex items-center justify-center font-medium whitespace-nowrap rounded-[4px] transition-all duration-200 cursor-pointer select-none";
  const sizes = {
    sm: "h-[36px] px-[14px] text-[14px] leading-none",
    md: "h-[44px] px-[18px] text-[15px] leading-none",
  };
  const variants = {
    primary:
      "bg-[#533afd] text-white hover:bg-[#4032c8] shadow-[0_1px_2px_rgba(6,27,49,0.08)]",
    secondary:
      "bg-white text-[#533afd] border border-[#d6d9fc] hover:border-[#b9b9f9] hover:bg-[#f5f5ff]",
    white:
      "bg-white text-[#533afd] hover:bg-[#f5f5ff] shadow-[0_2px_6px_rgba(0,0,0,0.12)]",
    darkOutline:
      "bg-[#222069]/60 text-white border border-[#5d64fe]/40 hover:bg-[#2c2484] hover:border-[#7389ff]",
    subtle:
      "bg-[#e8e9ff] text-[#533afd] hover:bg-[#d6d9fc]",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        <span>{children}</span>
        {arrow && <HoverArrow />}
      </a>
    );
  }

  return (
    <button type="button" className={cls} onClick={onClick}>
      <span>{children}</span>
      {arrow && <HoverArrow />}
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
