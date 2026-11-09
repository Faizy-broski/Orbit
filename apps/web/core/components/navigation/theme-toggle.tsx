/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { setToast, TOAST_TYPE } from "@plane/propel/toast";
import { Tooltip } from "@plane/propel/tooltip";
import { useUserProfile } from "@/hooks/store/user";

export const TopNavThemeToggle = observer(function TopNavThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { data: userProfile, updateUserTheme } = useUserProfile();

  const isCustom = resolvedTheme === "custom";
  const isDark = isCustom ? !!userProfile?.theme?.darkPalette : !!resolvedTheme?.startsWith("dark");
  const nextTheme = isDark ? "light" : "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const handleToggle = async () => {
    setTheme(nextTheme);
    try {
      await updateUserTheme({ theme: nextTheme });
      // Custom themes set inline colour variables that only a reload clears.
      if (isCustom) window.location.reload();
    } catch {
      setToast({
        type: TOAST_TYPE.ERROR,
        title: "Theme not saved",
        message: "It will reset on your next visit. Please try again.",
      });
    }
  };

  return (
    <Tooltip tooltipContent={label} position="bottom">
      <button
        type="button"
        aria-label={label}
        onClick={handleToggle}
        className="flex size-8 items-center justify-center rounded-md text-secondary hover:bg-layer-1-hover"
      >
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </Tooltip>
  );
});
