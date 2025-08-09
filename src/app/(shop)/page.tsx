import { ProductGrid } from "@/features/products/components/ProductGrid";
import * as React from "react";
import ThemeSelector from "@/components/ui/use-theme";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section>
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <ProductGrid />
      </section>
    </div>
  );
}
