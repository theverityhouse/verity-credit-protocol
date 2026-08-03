import { redirect } from "next/navigation";
import { paidAccess } from "@/lib/paid-access";

export default async function ProtocolLayout({children}:{children:React.ReactNode}){
  const access=await paidAccess();
  if(access.mode==="account"&&(!access.user||!access.grant)) redirect("/?access=required");
  return children;
}
