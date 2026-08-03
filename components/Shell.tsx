"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { educationDisclaimer } from "@/lib/content/protocol";
import { createSupabaseBrowser } from "@/lib/supabase/client";

export function Shell({children,wide=false}:{children:React.ReactNode;wide?:boolean}){
 const accountMode=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
 const pathname=usePathname();
 const [signedIn,setSignedIn]=useState(false);
 useEffect(()=>{
  if(!accountMode)return;
  const supabase=createSupabaseBrowser();
  void supabase.auth.getUser().then(({data})=>setSignedIn(Boolean(data.user)));
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setSignedIn(Boolean(session?.user)));
  return()=>subscription.unsubscribe();
 },[accountMode]);
 return <div className="shell"><div className="ambient ambient-one" aria-hidden="true"/><div className="ambient ambient-two" aria-hidden="true"/><header className="topbar no-print"><Link className="wordmark" href={signedIn?"/protocol":"/"} aria-label="VERITY home"><Image className="header-logo" src="/brand/verity-header-v2.png" alt="VERITY" width={1088} height={323} priority/></Link><div className="top-actions"><span className="edition-mark">Credit Protocol</span>{accountMode&&signedIn?<form action="/api/auth/signout" method="post"><button className="text-button" type="submit">Sign out</button></form>:accountMode&&pathname!=="/"?<Link className="text-button" href="/">Sign in</Link>:null}</div></header><main className={`main ${wide?"wide":""}`}>{children}</main><footer className="footer no-print"><div className="footer-mark">Private by design · Built for clarity · Yours to carry forward</div>{educationDisclaimer}<br/>{accountMode?"Your progress is saved privately to your VERITY account.":"Founding Edition progress is stored privately on this device."}</footer></div>
}
