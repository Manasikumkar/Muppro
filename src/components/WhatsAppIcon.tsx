interface WhatsAppIconProps {
  className?: string;
}

/** Crisp 24x24 WhatsApp speech bubble + handset glyph inheriting current text color. */
export function WhatsAppIcon({ className = "h-4 w-4" }: WhatsAppIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M4.66 17.08L3 21l4.32-1.4A9.2 9.2 0 1 0 4.66 17.08Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.6c-.6 0-1 .5-1 1.1 0 3.9 3.3 7.2 7.2 7.2.6 0 1.1-.4 1.1-1v-1.3c0-.4-.3-.7-.7-.8l-1.6-.5c-.4-.1-.8 0-1 .3l-.6.7c-1.5-.8-1.6-.9-2.4-2.4l.7-.6c.3-.2.4-.6.3-1l-.5-1.1c-.1-.4-.4-.6-.8-.6Z"
        fill="currentColor"
      />
    </svg>
  );
}
