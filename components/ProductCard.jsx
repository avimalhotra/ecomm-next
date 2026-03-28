import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <img src={product.image} className="h-40 w-full object-cover" />
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>${product.price}</p>
      <Link href={`/products/${product.id}`}>
        <button className="bg-blue-500 text-white px-3 py-1 mt-2">View</button>
      </Link>
    </div>
  );
}