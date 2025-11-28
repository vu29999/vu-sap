"use client";

import Container from "@/components/layout/Container";
import { ProductsDemo } from "@/screen/demo/ProductsDemo";
// import { QueryClient } from "@tanstack/react-query";

// Create a client
// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       staleTime: 60 * 1000, // 1 minute
//       refetchOnWindowFocus: false,
//     },
//   },
// });

export default function DemoPage() {
  return (
    <section>
      <Container>
        <h1 className="mb-6 text-3xl font-bold">TanStack Query API Demo   </h1>
        <ProductsDemo />
      </Container>
    </section>
  );
}
