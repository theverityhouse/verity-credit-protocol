import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";
export async function GET(request:Request){
  const url=new URL(request.url);
  const authError=url.searchParams.get("error_code");
  if(authError){
    const reason=authError==="otp_expired"?"expired_link":"provider_error";
    return NextResponse.redirect(new URL(`/?authError=${reason}`,url.origin));
  }
  const code=url.searchParams.get("code");
  if(!code)return NextResponse.redirect(new URL("/?authError=missing_code",url.origin));
  const supabase=await createSupabaseServer();
  const {error}=await supabase.auth.exchangeCodeForSession(code);
  if(error)return NextResponse.redirect(new URL("/?authError=session_exchange",url.origin));
  return NextResponse.redirect(new URL("/protocol",url.origin));
}
