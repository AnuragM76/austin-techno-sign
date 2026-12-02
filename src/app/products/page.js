import { Suspense } from "react";
import ProductsClient from "@/components/ProductsClient";

export const metadata = {
  title: "Products | SPT Printers and Adhesives",
  description:
    "Browse large-format solvent printers, Saint-Gobain Tekbond silicone & polyurethane sealants, printing inks, and custom bags.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div style={{ padding: "80px", textAlign: "center" }}>Loading catalog...</div>}>
      <ProductsClient />
    </Suspense>
  );
}
