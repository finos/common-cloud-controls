import React from "react";
import clsx from "clsx";
import useIsBrowser from "@docusaurus/useIsBrowser";
import type { Props } from "@theme/ColorModeToggle";
import IconLightMode from "@theme/Icon/LightMode";
import IconDarkMode from "@theme/Icon/DarkMode";

// Light/dark mode as a switch rather than an icon button (issue #1319).
// Styles live in src/css/custom.css under .theme-switch.
function ColorModeToggle({ className, buttonClassName, value, onChange }: Props) {
  const isBrowser = useIsBrowser();
  const isDark = value === "dark";

  return (
    <div className={clsx("theme-switch-wrapper", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className={clsx("clean-btn", "theme-switch", buttonClassName)}
        onClick={() => onChange(isDark ? "light" : "dark")}
        disabled={!isBrowser}
      >
        <span className="theme-switch__thumb">
          {isDark ? <IconDarkMode width={14} height={14} /> : <IconLightMode width={14} height={14} />}
        </span>
      </button>
    </div>
  );
}

export default React.memo(ColorModeToggle);
