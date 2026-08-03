import { createSupabaseServer, accountMode } from "./supabase/server";

export async function paidAccess(){
  if(!accountMode()) return {mode:"local" as const,user:null,grant:null};
  const supabase=await createSupabaseServer();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user?.email) return {mode:"account" as const,user:null,grant:null};
  const {data:grant}=await supabase.from("access_grants").select("id,role,status,purchase_id").eq("email",user.email.toLowerCase()).eq("status","active").maybeSingle();
  return {mode:"account" as const,user,grant};
}
