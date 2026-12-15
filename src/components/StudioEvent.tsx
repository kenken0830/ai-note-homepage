"use client";
import type {ReactNode} from "react";

// Local event only. Never forward destinations, prices, user input or identifiers.
export function studioAction(action:"player_requested"|"store_intent"|"compare_edit"|"compare_export"|"layout_change",work:string,en:boolean){
 const path=window.location.pathname.replace(/^\/en(?=\/|$)/,"")||"/";
 const placement=({"/":"home","/works":"gallery","/works/yorube":"shop","/tools":"compare","/tools/elevenlabs":"voice"} as Record<string,string>)[path];
 if(placement)window.dispatchEvent(new CustomEvent("tasmio:action",{detail:{action,work,placement,language:en?"en":"ja"}}));
}

export function StoreIntent({href,work,en,children}:{href:string;work:string;en:boolean;children:ReactNode}){
 return <a href={href} className="studioAction" onClick={()=>studioAction("store_intent",work,en)}>{children}</a>
}
