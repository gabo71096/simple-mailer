import { cn } from "@/lib/utils";

export default function H1({
  className,
  children,
}: Readonly<{
  children: React.ReactNode;
}> &
  React.ComponentProps<"h1">) {
  return <h1 className={cn("font-semibold text-xl", className)}>{children}</h1>;
}
