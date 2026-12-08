import { useState } from "react";
import { Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  logoClassName?: string;
  wordmarkClassName?: string;
  showWordmark?: boolean;
};

export default function BrandLogo({
  className,
  logoClassName,
  wordmarkClassName,
  showWordmark = true,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {!imageError ? (
        <img
          src="/logo.svg"
          alt="Bethelmind Digital Solutions"
          className={cn("h-8 w-auto", logoClassName)}
          loading="eager"
          decoding="async"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="p-2 bg-[#0A0F1D] rounded-xl border border-[#F59E0B]/30 shadow-[0_0_16px_rgba(245,158,11,0.18)]">
          <Cpu className="h-5 w-5 text-[#F59E0B]" />
        </div>
      )}

      {showWordmark && (
        <div className={cn("flex flex-col leading-none", wordmarkClassName)}>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-50">
            Bethelmind
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F59E0B]">
            Digital Solutions
          </span>
        </div>
      )}
    </div>
  );
}
