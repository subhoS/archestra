"use client";

import { DEFAULT_APP_NAME } from "@shared";
import Image from "next/image";
import { useTheme } from "next-themes";
import config from "@/lib/config/config";
import { DEFAULT_APP_LOGO } from "@/lib/hooks/use-app-name";
import { useOrgTheme } from "@/lib/theme.hook";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  /**
   * When true (default), the default logo is centered.
   * When false, it's left-aligned with padding (for sidebar use).
   */
  centered?: boolean;
  className?: string;
}

export function AppLogo({ centered = true, className }: AppLogoProps) {
  const { logo, logoDark, isLoadingAppearance } = useOrgTheme() ?? {};
  const { resolvedTheme } = useTheme();
  const effectiveLogo = resolvedTheme === "dark" && logoDark ? logoDark : logo;

  if (isLoadingAppearance) {
    return <div className="h-[47px]" aria-hidden="true" />;
  }

  if (effectiveLogo) {
    return (
      <div
        className={cn(
          "flex",
          centered ? "justify-center" : "pl-8",
          className
        )}
      >
        <div className="flex flex-col items-center gap-1">
          <Image
            src={effectiveLogo}
            alt="Organization logo"
            width={200}
            height={60}
            className="object-contain h-12 w-auto max-w-[200px]"
          />
          {!config.enterpriseFeatures.fullWhiteLabeling && (
            <p className="text-[10px] text-muted-foreground">
              Powered by {DEFAULT_APP_NAME}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        centered ? "justify-center" : "",
        className
      )}
    >
      <Image
        src={DEFAULT_APP_LOGO}
        alt="Logo"
        width={28}
        height={28}
        className="h-auto w-auto"
      />
      <span className="text-base font-semibold">{DEFAULT_APP_NAME}</span>
    </div>
  );
}
