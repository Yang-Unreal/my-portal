import { Toaster as Sonner, type ToasterProps } from "solid-sonner";
import { CircleCheck, Info, Loader2, OctagonAlert, TriangleAlert } from "@/components/icons";

const Toaster = (props: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      class="toaster group"
      icons={{
        success: <CircleCheck class="size-4" />,
        info: <Info class="size-4" />,
        warning: <TriangleAlert class="size-4" />,
        error: <OctagonAlert class="size-4" />,
        loading: <Loader2 class="size-4 animate-spin" />,
      }}
      style={{
        "--normal-bg": "var(--canvas)",
        "--normal-text": "var(--ink)",
        "--normal-border": "var(--hairline)",
        "--border-radius": "12px",
      }}
      toastOptions={{
        classNames: {
          toast: "cn-toast font-normal",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
