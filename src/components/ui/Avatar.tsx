import * as React from "react"
import { cn } from "../../utils/cn"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  status?: "online" | "offline" | "busy" | "away";
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, status, ...props }, ref) => {
    const statusColors = {
      online: "bg-green-500",
      offline: "bg-slate-400",
      busy: "bg-red-500",
      away: "bg-yellow-500",
    }

    return (
      <div ref={ref} className={cn("relative inline-block", className)} {...props}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
          {src ? (
            <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" />
          ) : (
            <span className="text-sm font-medium text-secondary-foreground">{fallback}</span>
          )}
        </div>
        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background",
              statusColors[status]
            )}
          />
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
