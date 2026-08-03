import { NextResponse } from "next/server";
export async function POST(request:Request){
  const body=(await request.json()) as {code?:string};
  const expected=process.env.VERITY_ACCESS_CODE||"founding";
  return NextResponse.json({granted:body.code?.trim().toLowerCase()===expected.trim().toLowerCase()});
}
