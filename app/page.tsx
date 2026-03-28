import ProductCard from "@/components/ProductCard";
import products from "@/data/products.json";

export default function HomePage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-black">
      {products.map((p,q) => (
        <ProductCard key={q} product={p} />
      ))}
    </div>
  );
}