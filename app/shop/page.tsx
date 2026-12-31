import Catalogue from "@/components/Catalogue";
export const metadata={title:"Shop"};
export default async function Shop({searchParams}:{searchParams:Promise<{category?:string}>}){const {category=""}=await searchParams;return <Catalogue initial={category}/>}
