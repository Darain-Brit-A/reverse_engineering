// Inline SVG icons, so no icon library is needed. They inherit the text colour.
function Icon({ children, size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Icon>
  );
}

export function HeartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8.1 3.6 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.6 0 5.7 3.6 4.5 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
    </Icon>
  );
}

export function CartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M5 8h14l-1 12.2a1 1 0 0 1-1 .8H7a1 1 0 0 1-1-.8L5 8Z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </Icon>
  );
}

export function ChevronDownIcon(props) {
  return (
    <Icon size={14} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function MenuIcon(props) {
  return (
    <Icon size={22} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function TagIcon(props) {
  return (
    <Icon size={16} {...props}>
      <path d="M3 12.2V4a1 1 0 0 1 1-1h8.2a1 1 0 0 1 .7.3l8 8a1 1 0 0 1 0 1.4l-8.2 8.2a1 1 0 0 1-1.4 0l-8-8a1 1 0 0 1-.3-.7Z" />
      <circle cx="7.5" cy="7.5" r="1.3" />
    </Icon>
  );
}

export function CopyIcon(props) {
  return (
    <Icon size={16} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </Icon>
  );
}

export function CheckIcon(props) {
  return (
    <Icon size={16} strokeWidth="2.4" {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  );
}

export function CloseIcon(props) {
  return (
    <Icon size={22} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function PlusIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

export function MinusIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      <path d="M5 12h14" />
    </Icon>
  );
}

export function RotateIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 4v7h-7" />
    </Icon>
  );
}

export function BoltIcon(props) {
  return (
    <Icon size={14} {...props}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </Icon>
  );
}

// Mouse-pointer arrow (used for the "Drag the ring" hint).
export function PointerIcon(props) {
  return (
    <Icon size={16} {...props}>
      <path d="M5 3.5 18.5 11l-6 1.6-2.6 5.9L5 3.5Z" />
    </Icon>
  );
}

export function FilterIcon(props) {
  return (
    <Icon size={16} {...props}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </Icon>
  );
}

export function StarIcon(props) {
  return (
    <Icon size={14} {...props}>
      <path
        d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"
        fill="currentColor"
      />
    </Icon>
  );
}

export function MapPinIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>
  );
}

export function PhoneIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 5.7a2 2 0 0 1 2-2.2Z" />
    </Icon>
  );
}

export function MailIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </Icon>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  );
}

/* ---------- Product page service boxes ---------- */

export function TruckIcon(props) {
  return (
    <Icon {...props}>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="16.5" cy="17.5" r="1.8" />
    </Icon>
  );
}

export function ShieldIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 2.5 4.5 5.5v6c0 4.5 3.2 8.2 7.5 10 4.3-1.8 7.5-5.5 7.5-10v-6L12 2.5Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </Icon>
  );
}

export function ReturnIcon(props) {
  return (
    <Icon {...props}>
      <path d="M9 7 4.5 11.5 9 16" />
      <path d="M4.5 11.5H15a4.5 4.5 0 0 1 0 9h-2" />
    </Icon>
  );
}

// Arrow pointing up and to the right (north-east).
export function ArrowUpRightIcon(props) {
  return (
    <Icon size={16} strokeWidth="2.2" {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Icon>
  );
}

export function InstagramIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </Icon>
  );
}

// Classic Twitter bird, drawn as an outline (not filled), like the other icons.
export function TwitterIcon(props) {
  return (
    <Icon size={18} strokeWidth="1.5" {...props}>
      <path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.9 11.6 11.6 0 0 1 3.6 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1.5 1.6 2.1 2.8 3.9 2.9A8.2 8.2 0 0 1 2 18.3a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1Z" />
    </Icon>
  );
}

export function YoutubeIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" />
    </Icon>
  );
}

export function LinkedinIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      {/* Just the letters "in", no box around them. */}
      <path d="M6 10v9M6 5.5v.01M11 19v-9M11 14a4 4 0 0 1 8 0v5" />
    </Icon>
  );
}

/* ---------- Category icons (Shop dropdown) ---------- */

export function SmartphoneIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </Icon>
  );
}

export function LaptopIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="4.5" y="5" width="15" height="10" rx="1.5" />
      <path d="M2.5 19h19l-1.5-4h-16l-1.5 4Z" />
    </Icon>
  );
}

export function HeadphonesIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
      <rect x="3" y="14" width="4.5" height="7" rx="1.5" />
      <rect x="16.5" y="14" width="4.5" height="7" rx="1.5" />
    </Icon>
  );
}

export function SmartwatchIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="6" y="6" width="12" height="12" rx="3" />
      <path d="M9 6l.6-3.5h4.8L15 6M9 18l.6 3.5h4.8L15 18M12 9.5V12l1.5 1.5" />
    </Icon>
  );
}

export function TabletIcon(props) {
  return (
    <Icon size={18} {...props}>
      <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </Icon>
  );
}

export function AccessoriesIcon(props) {
  return (
    <Icon size={18} {...props}>
      {/* Charging plug with cable */}
      <path d="M9 2.5v4M15 2.5v4M6.5 6.5h11v3a5.5 5.5 0 0 1-11 0v-3ZM12 15v3a3 3 0 0 0 3 3h2" />
    </Icon>
  );
}

// Gemini-style sparkle: a four-pointed star with curved (concave) sides. Solid shape.
export function GeminiSparkIcon(props) {
  return (
    <Icon size={24} {...props}>
      <path
        fill="currentColor"
        stroke="none"
        d="M12 1.5C12 7.6 16.4 12 22.5 12 16.4 12 12 16.4 12 22.5 12 16.4 7.6 12 1.5 12 7.6 12 12 7.6 12 1.5Z"
      />
    </Icon>
  );
}

/* ---------- Account menu icons ---------- */

export function ProfileIcon(props) {
  return (
    <Icon size={18} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </Icon>
  );
}

export function OrdersIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
    </Icon>
  );
}

export function SignOutIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M9 4.5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3" />
      <path d="M16 8l4 4-4 4M20 12H9" />
    </Icon>
  );
}

export function TrashIcon(props) {
  return (
    <Icon size={18} {...props}>
      <path d="M4 7h16M10 11v6M14 11v6" />
      <path d="M6 7l1 12a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8l1-12M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" />
    </Icon>
  );
}

export function FolderIcon(props) {
  return (
    <Icon size={22} {...props}>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-10Z" />
    </Icon>
  );
}

export function ArrowLeftIcon(props) {
  return (
    <Icon size={18} strokeWidth="2.2" {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Icon>
  );
}
