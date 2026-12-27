type ContactActionIconName =
  | "call"
  | "directions"
  | "email"
  | "instagram"
  | "order"
  | "whatsapp";

export function ContactActionIcon({ name }: { name: ContactActionIconName }) {
  const commonProps = {
    "aria-hidden": true,
    className: "h-4 w-4 shrink-0",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  if (name === "call") {
    return (
      <svg {...commonProps}>
        <path d="M22 16.92v2.4a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.6 2 2 0 0 1 4.1 1.42h2.4a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.8a2 2 0 0 1-.45 2.11L7.7 9.06a16 16 0 0 0 7.24 7.24l1.01-1.01a2 2 0 0 1 2.11-.45c.9.31 1.84.53 2.8.66A2 2 0 0 1 22 16.92Z" />
      </svg>
    );
  }

  if (name === "directions") {
    return (
      <svg {...commonProps}>
        <path d="M12 21s7-5.4 7-12a7 7 0 1 0-14 0c0 6.6 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.4" />
      </svg>
    );
  }

  if (name === "email") {
    return (
      <svg {...commonProps}>
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...commonProps}>
        <rect width="16" height="16" x="4" y="4" rx="4" />
        <circle cx="12" cy="12" r="3.2" />
        <path d="M16.8 7.2h.01" />
      </svg>
    );
  }

  if (name === "order") {
    return (
      <svg {...commonProps}>
        <path d="M7 3h10l1 18H6L7 3Z" />
        <path d="M9 7a3 3 0 0 0 6 0" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M12 3.5a8.3 8.3 0 0 1 7.1 12.6 8.3 8.3 0 0 1-9.7 3.3L4.5 20.5l1.3-4.7A8.3 8.3 0 0 1 12 3.5Z" />
      <path d="M9 8.7c.2-.5.4-.6.8-.6h.5c.2 0 .4.1.6.5l.7 1.6c.1.3.1.5-.1.7l-.5.6c.6 1.1 1.5 2 2.6 2.6l.7-.5c.2-.2.5-.2.8-.1l1.5.7c.4.2.5.4.5.7v.4c0 .4-.2.7-.6.9-.6.3-1.6.3-2.8-.2-2.5-1-4.5-3-5.5-5.5-.4-1.2-.2-2.2.2-2.8Z" />
    </svg>
  );
}
