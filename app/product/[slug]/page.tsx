import {notFound} from "next/navigation";import {products} from "@/data/products";import ProductDetails from "@/components/ProductDetails";import ProductGrid from "@/components/ProductGrid";import Reviews from "@/components/Reviews";
type P={params:Promise<{slug:string}>};
const find=async(x:P)=>{const {slug}=await x.params;return products.find(p=>p.slug===slug)};
export const generateStaticParams=()=>products.map(p=>({slug:p.slug}));
export async function generateMetadata(x:P){const p=await find(x);return {title:p?.name,description:p?.description}}
export default async function Page(x:P){const p=await find(x);if(!p)notFound();return <><ProductDetails key={p.slug} p={p}/><section className="sec"><h2 className="text-3xl mb-6">You may also like</h2><ProductGrid items={products.filter(o=>o.slug!==p.slug&&o.categories.some(c=>p.categories.includes(c))).slice(0,4)}/></section><Reviews/></>}
