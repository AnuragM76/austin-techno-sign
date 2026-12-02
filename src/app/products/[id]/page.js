import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { catalogProducts } from "@/data/siteData";

export function generateStaticParams() {
  return catalogProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = catalogProducts.find((p) => p.id === id);
  if (!product) {
    return { title: "Product Not Found | SPT Printers and Adhesives" };
  }
  return {
    title: `${product.name} | SPT Printers and Adhesives`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = catalogProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = catalogProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
