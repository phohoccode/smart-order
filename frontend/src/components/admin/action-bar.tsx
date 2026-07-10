import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ActionBarProps = {
  children: ReactNode;
  className?: string;
  note?: ReactNode;
  sticky?: boolean;
};

export function ActionBar({
  children,
  className,
  note,
  sticky = false,
}: ActionBarProps) {
  const actions = Children.toArray(children);
  const isSingleAction = actions.length === 1;

  return (
    <div
      className={cn(
        "w-full",
        !isSingleAction && "rounded-xl border bg-card p-4 shadow-sm",
        sticky && "sticky bottom-4 z-20",
        className,
      )}
    >
      <div
        className={cn(
          "flex gap-2",
          isSingleAction
            ? "flex-col [&>*]:w-full"
            : "flex-col sm:flex-row [&>*]:flex-1",
          note && "sm:items-center sm:justify-between",
        )}
      >
        {note ? (
          <div className="text-xs text-muted-foreground">{note}</div>
        ) : null}
        <div
          className={cn(
            "flex gap-2",
            isSingleAction
              ? "w-full [&>*]:w-full"
              : "flex-col sm:flex-row sm:flex-1 [&>*]:flex-1",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export { ActionBar as AdminActionBar };
