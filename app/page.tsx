import { getProduct } from "@/lib/shopify";
import { FinalCta } from "@/components/sections/FinalCta";

export default async function Home() {
  const product = await getProduct("sensowell-veloria"); // use your real product handle

  if (!product) return <p>Product not found</p>;

  const price = product.priceRange.minVariantPrice;
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 sm:px-6">

        <h1>{product.title}</h1>
        <p>{price.amount} {price.currencyCode}</p>
        {product.featuredImage && (
          <img src={product.featuredImage.url} alt={product.featuredImage.altText ?? ""} width={400} />
        )}
      </main>
      <FinalCta />
    </>
  );
}