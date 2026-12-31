"use client";
import {useEffect,useRef,useState} from "react";
// Shows a quiet champagne tile if an image cannot load.
const blank="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 5'%3E%3Crect width='4' height='5' fill='%23EBDDC0'/%3E%3Cpath d='M2 1.8l.6.7-.6.7-.6-.7z' fill='none' stroke='%23A8843F' stroke-width='.04'/%3E%3C/svg%3E";
export default function Photo({src,alt,...rest}:React.ImgHTMLAttributes<HTMLImageElement>&{src:string;alt:string}){const [bad,setBad]=useState(false),ref=useRef<HTMLImageElement>(null);
useEffect(()=>{setBad(false);const i=ref.current;if(i?.complete&&!i.naturalWidth)setBad(true)},[src]);
return <img ref={ref} {...rest} src={bad?blank:src} alt={alt} onError={()=>setBad(true)}/>}
