import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
export async function POST(request:Request){
  try{
    const {email}=await request.json() as {email?:string};const normalized=email?.trim().toLowerCase();
    if(!normalized) return NextResponse.json({error:"Enter the email used at checkout."},{status:400});
    const admin=createSupabaseAdmin();const {data:grant}=await admin.from("access_grants").select("id,status").eq("email",normalized).eq("status","active").maybeSingle();
    if(!grant) return NextResponse.json({error:"We could not find VERITY access for this email. Use the email from your purchase confirmation."},{status:403});
    return NextResponse.json({eligible:true});
  }catch{return NextResponse.json({error:"Your sign-in link could not be sent. Please try again shortly."},{status:500})}
}
