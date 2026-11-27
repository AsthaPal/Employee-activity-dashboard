

import * as React from "react";
import { cn } from "../../utils/cn";

const Avatar = React.forwardRef(
  ({ className, src, alt, fallback, status, ...props }, ref) => {
    const statusColors = {
      online: "bg-green-500",
      offline: "bg-slate-400",
      busy: "bg-red-500",
      away: "bg-yellow-500",
    };

    // Use the employee name to generate initials
    const name = fallback || alt || "";

    const initials = name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase();

    return (
      <div
        ref={ref}
        className={cn("relative inline-block", className)}
        {...props}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
          <span className="text-sm font-bold">
            {initials || "?"}
          </span>
        </div>

        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background",
              statusColors[status] || "bg-slate-400"
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export { Avatar };
