import {Product} from "@/data/products";import ProductCard from "./ProductCard";
export default function ProductGrid({items}:{items:Product[]}){return <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">{items.map(p=><ProductCard key={p.slug} p={p}/>)}</div>}
