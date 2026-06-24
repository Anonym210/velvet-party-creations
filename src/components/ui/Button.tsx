import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "whatsapp";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-dark text-cream hover:bg-taupe shadow-lg shadow-dark/10 hover:shadow-xl hover:shadow-taupe/20",
  secondary:
    "bg-dusty-rose text-cream hover:bg-taupe shadow-lg shadow-dusty-rose/20",
  outline:
    "border-2 border-cream/80 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream hover:text-dark",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1da851] shadow-lg shadow-[#25D366]/25",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
  external = false,
}: ButtonProps) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
}
