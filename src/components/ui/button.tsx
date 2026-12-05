import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva("button", {
  variants: {
    variant: {
      primary: "button-primary",
      outline: "button-outline",
      ghost: "button-ghost",
    },
    size: { icon: "button-icon", small: "button-small", default: "" },
  },
  defaultVariants: { variant: "outline", size: "default" },
});

export function buttonVariants({
  className,
  ...props
}: VariantProps<typeof variants> & { className?: string } = {}) {
  return cn(variants(props), className);
}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof variants>) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
