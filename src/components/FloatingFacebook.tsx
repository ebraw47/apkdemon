interface FloatingFacebookProps {
  href: string;
  label?: string;
}

export default function FloatingFacebook({
  href,
  label = "Facebook",
}: FloatingFacebookProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-[6.75rem] right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition hover:scale-105 hover:bg-[#166FE5] sm:bottom-[7.75rem] sm:right-6"
    >
      <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    </a>
  );
}
