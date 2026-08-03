import { NextResponse } from "next/server";
import { createSupabaseAdmin } from "@/lib/supabase/admin";

type License="individual"|"household"|"family";
const seatsFor=(license:License)=>license==="family"?3:license==="household"?2:1;
const licenseFor=(seats:number):License=>seats>=3?"family":seats===2?"household":"individual";

export async function POST(request:Request){
  if(!process.env.STAN_PROVISIONING_SECRET||request.headers.get("authorization")!==`Bearer ${process.env.STAN_PROVISIONING_SECRET}`)return NextResponse.json({error:"Unauthorized"},{status:401});
  const body=await request.json() as {email?:string;orderId?:string;product?:string;license?:License};
  const email=body.email?.trim().toLowerCase();const orderId=body.orderId?.trim();const license=body.license||"individual";
  if(!email||!/^\S+@\S+\.\S+$/.test(email)||!orderId||!["individual","household","family"].includes(license))return NextResponse.json({error:"Valid email, orderId, and license are required"},{status:400});
  const requestedSeats=seatsFor(license);const product=body.product?.trim()||"VERITY Credit Protocol";const admin=createSupabaseAdmin();
  const {data:existingEvent}=await admin.from("purchase_events").select("stan_order_id,seats_total").eq("stan_order_id",orderId).maybeSingle();
  if(existingEvent)return NextResponse.json({provisioned:true,seats:existingEvent.seats_total,replayed:true});
  const {data:ownerGrant}=await admin.from("access_grants").select("purchase_id").eq("email",email).eq("role","owner").eq("status","active").maybeSingle();
  if(ownerGrant){
    const {data:purchase}=await admin.from("purchases").select("seats_total").eq("id",ownerGrant.purchase_id).single();
    const seats=Math.max(purchase?.seats_total||1,requestedSeats);const updatedLicense=licenseFor(seats);
    const {error:updateError}=await admin.from("purchases").update({license_type:updatedLicense,seats_total:seats,status:"paid"}).eq("id",ownerGrant.purchase_id);
    if(updateError)return NextResponse.json({error:"Plan upgrade failed"},{status:500});
    const {error:eventError}=await admin.from("purchase_events").insert({stan_order_id:orderId,buyer_email:email,product_name:product,license_type:license,seats_total:requestedSeats});
    if(eventError)return NextResponse.json({error:"Upgrade record failed"},{status:500});
    return NextResponse.json({provisioned:true,upgraded:true,seats});
  }
  const {error:purchaseError}=await admin.from("purchases").insert({stan_order_id:orderId,buyer_email:email,product_name:product,license_type:license,seats_total:requestedSeats,status:"paid"});
  if(purchaseError)return NextResponse.json({error:"Provisioning failed"},{status:500});
  const {data:purchase}=await admin.from("purchases").select("id").eq("stan_order_id",orderId).single();
  if(!purchase)return NextResponse.json({error:"Purchase record unavailable"},{status:500});
  const {error:grantError}=await admin.from("access_grants").insert({purchase_id:purchase.id,email,role:"owner",status:"active"});
  if(grantError)return NextResponse.json({error:"Access grant failed"},{status:500});
  const {error:eventError}=await admin.from("purchase_events").insert({stan_order_id:orderId,buyer_email:email,product_name:product,license_type:license,seats_total:requestedSeats});
  if(eventError)return NextResponse.json({error:"Purchase record failed"},{status:500});
  return NextResponse.json({provisioned:true,seats:requestedSeats});
}
