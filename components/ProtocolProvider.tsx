"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { initialState, ProtocolState } from "@/lib/types";
import { loadState, saveState } from "@/lib/storage";
type Context = { state:ProtocolState; ready:boolean; updateOutput:(id:string,data:Record<string,unknown>)=>void; complete:(id:string,next?:string)=>void; grant:()=>void; clear:()=>void };
const Ctx=createContext<Context|null>(null);
export function ProtocolProvider({children}:{children:React.ReactNode}){
 const [state,setState]=useState(initialState); const [ready,setReady]=useState(false);
 const cloudMode=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
 useEffect(()=>{if(!cloudMode){setState(loadState());setReady(true);return}fetch("/api/protocol").then(async response=>{if(!response.ok){setState(initialState);return}const result=await response.json() as {state:ProtocolState};setState({...result.state,accessGranted:true})}).finally(()=>setReady(true))},[cloudMode]);
 const persist=(next:ProtocolState)=>{if(cloudMode){void fetch("/api/protocol",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(next)})}else saveState(next)};
 const commit=(fn:(s:ProtocolState)=>ProtocolState)=>setState(s=>{const n=fn(s);persist(n);return n});
 const updateOutput=(id:string,data:Record<string,unknown>)=>commit(s=>({...s,outputs:{...s.outputs,[id]:{...(s.outputs[id]||{}),...data}}}));
 const complete=(id:string,next?:string)=>commit(s=>({...s,currentExperienceId:next||id,completedExperienceIds:s.completedExperienceIds.includes(id)?s.completedExperienceIds:[...s.completedExperienceIds,id]}));
 const grant=()=>commit(s=>({...s,accessGranted:true}));
 const clear=()=>{if(cloudMode)void fetch("/api/protocol",{method:"DELETE"});else localStorage.removeItem("verity.credit-protocol.v1");setState({...initialState,accessGranted:cloudMode})};
 return <Ctx.Provider value={{state,ready,updateOutput,complete,grant,clear}}>{children}</Ctx.Provider>
}
export const useProtocol=()=>{const c=useContext(Ctx);if(!c)throw new Error("ProtocolProvider missing");return c};
