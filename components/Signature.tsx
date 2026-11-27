"use client";
import { useEffect, useRef, useState } from "react";
/** A personal wordmark treatment. Replace with a scan of Kshitij's own handwritten signature when supplied. */
export default function Signature({className=""}:{className?:string}) {
 const [visible,setVisible]=useState(false); const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setVisible(true);observer.disconnect();}},{threshold:.2});observer.observe(node);return()=>observer.disconnect();},[]);
 return <div ref={ref} className={`signature-wordmark ${visible?"signature-visible":""} ${className}`} aria-label="Kshitij Yadav wordmark" aria-describedby="signature-note"><span>Kshitij</span><i/><small id="signature-note">Personal signature wordmark</small><style>{`.signature-wordmark{display:inline-flex;flex-direction:column;align-items:flex-start;color:var(--accent);opacity:0;transform:translateY(6px);transition:opacity .7s ease,transform .7s ease}.signature-visible{opacity:1;transform:none}.signature-wordmark span{font-family:cursive;font-size:clamp(30px,5vw,48px);font-style:italic;letter-spacing:-2px;line-height:1}.signature-wordmark i{height:1px;width:70%;margin-top:8px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .6s .25s ease}.signature-visible i{transform:scaleX(1)}.signature-wordmark small{margin-top:7px;color:var(--fg-3);font:9px var(--font-mono);letter-spacing:.08em;text-transform:uppercase}@media(prefers-reduced-motion:reduce){.signature-wordmark,.signature-wordmark i{transition:none}}`}</style></div>
}

