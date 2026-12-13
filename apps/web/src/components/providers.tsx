import type { JSX } from "@solidjs/web";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";
import { InquiryProvider } from "@/components/inquiry-provider";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5_000,
      gcTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

interface ProvidersProps {
  children: JSX.Element;
}

export function Providers(props: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <InquiryProvider>{props.children}</InquiryProvider>
    </QueryClientProvider>
  );
}
