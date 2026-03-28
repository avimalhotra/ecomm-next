import  products  from "@/data/products.json";
import AddToCartButton from "@/components/AddToCartButton";
import Image from "next/image";

export default async function ProductDetail({ params }) {

    const data=await params;

     const product =  products.find((p) => p.id == data.id);
    
  return (
    <div className="p-4 rounded">
      <Image src={product.image} alt={product.name} width={100} height={240} className="h-60" loading="lazy" />
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p>${product.price}</p>
      <AddToCartButton product={product} />
    </div>
  );
}