import { cn } from "@/lib/utils";

type ButtonVariant = "solid" | "outline" | "ghost";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  href: string;
  external?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  solid:
    "bg-gxarha-red text-white border border-gxarha-red hover:bg-gxarha-red-dark",
  outline:
    "bg-transparent text-white border border-white hover:border-gxarha-red hover:text-gxarha-red",
  ghost:
    "bg-transparent text-gxarha-red border border-gxarha-red hover:bg-gxarha-red hover:text-white",
};

export function Button({
  variant = "solid",
  children,
  className,
  href,
  external,
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200",
        variants[variant],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
