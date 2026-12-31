"use client";
import Link from "next/link";import {useStore} from "@/components/Store";import ProductGrid from "@/components/ProductGrid";import {products} from "@/data/products";
export default function W(){const {wish}=useStore();const l=products.filter(p=>wish.includes(p.slug));return <section className="sec"><h1 className="text-4xl mb-6">Wishlist</h1>{l.length?<ProductGrid items={l}/>:<Link className="btn" href="/shop">Nothing saved yet. Browse jewellery</Link>}</section>}
