import { mergeClass } from "@/app/lib/classMerge";
import * as React from "react";
import { Root, Image, Fallback } from "@radix-ui/react-avatar";

export const Avatar = ({
  className,
  children,
}: { className?: string } & React.PropsWithChildren) => {
  return (
    <Root
      className={mergeClass([
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
        className,
      ])}
    >
      {children}
    </Root>
  );
};

export const AvatarImage = (
  props: {
    className?: string;
  } & React.PropsWithChildren &
    React.ComponentProps<typeof Image>
) => {
  const { className, children, ...rest } = props;
  return (
    <Image
      className={mergeClass(["aspect-square h-full w-full", className])}
      {...rest}
    >
      {children}
    </Image>
  );
};

export const AvatarFallback = ({
  className,
  children,
}: { className?: string } & React.PropsWithChildren) => {
  return (
    <Fallback
      className={mergeClass([
        "flex h-full w-full items-center justify-center rounded-full bg-muted",
        className,
      ])}
    >
      {children}
    </Fallback>
  );
};
