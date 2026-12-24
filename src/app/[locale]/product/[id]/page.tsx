import { notFound } from "next/navigation";

import shoes from "@/shared/data/shoes.json";
import bags from "@/shared/data/bags.json";
import ProductPage from "@/modules/productPage/components/ProductPage/ProductPage";
import { Product } from "@/types/product";

const products: Product[] = [
  ...shoes.filter((product) => product.category === "shoes"),
  ...bags,
];

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return <ProductPage data={product} />;
}
