import * as React from "react";
import { Slot } from "@radix-ui/react-slot@1.1.2";
import { cva, type VariantProps } from "class-variance-authority@0.7.1";

import { cn } from "./utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent badge-primary",
        secondary:
          "border-transparent badge-secondary", 
        accent:
          "border-transparent badge-accent",
        destructive:
          "border-transparent bg-red-50 text-red-700 [a&]:hover:bg-red-100 dark:bg-red-950/50 dark:text-red-400 dark:[a&]:hover:bg-red-950/70",
        success:
          "border-transparent bg-green-50 text-green-700 [a&]:hover:bg-green-100 dark:bg-green-950/50 dark:text-green-400 dark:[a&]:hover:bg-green-950/70",
        warning:
          "border-transparent bg-yellow-50 text-yellow-700 [a&]:hover:bg-yellow-100 dark:bg-yellow-950/50 dark:text-yellow-400 dark:[a&]:hover:bg-yellow-950/70",
        info:
          "border-transparent bg-blue-50 text-blue-700 [a&]:hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-400 dark:[a&]:hover:bg-blue-950/70",
        outline:
          "text-foreground border-border [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        "outline-primary":
          "text-neutral-600 border-neutral-300 bg-transparent [a&]:hover:bg-neutral-50 dark:text-neutral-400 dark:border-neutral-600 dark:[a&]:hover:bg-neutral-800",
        "outline-secondary":
          "text-neutral-500 border-neutral-200 bg-transparent [a&]:hover:bg-neutral-50 dark:text-neutral-500 dark:border-neutral-700 dark:[a&]:hover:bg-neutral-800",
        "outline-destructive":
          "text-red-600 border-red-200 bg-transparent [a&]:hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:[a&]:hover:bg-red-950/30",
        "outline-success":
          "text-green-600 border-green-200 bg-transparent [a&]:hover:bg-green-50 dark:text-green-400 dark:border-green-800 dark:[a&]:hover:bg-green-950/30",
        "outline-warning":
          "text-yellow-600 border-yellow-200 bg-transparent [a&]:hover:bg-yellow-50 dark:text-yellow-400 dark:border-yellow-800 dark:[a&]:hover:bg-yellow-950/30",
        "outline-info":
          "text-blue-600 border-blue-200 bg-transparent [a&]:hover:bg-blue-50 dark:text-blue-400 dark:border-blue-800 dark:[a&]:hover:bg-blue-950/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
