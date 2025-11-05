import { mergeClass } from "@/app/lib/classMerge";
import * as React from "react";

export const Card = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={mergeClass([
        "rounded-lg border bg-card text-card-foreground shadow-sm",
        className,
      ])}
      {...props}
    />
  );
};
