// app/api/sso-login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { signOut } from '@/app/auth/authUserServer';

export async function POST(req: NextRequest) {

  const {error} = await signOut()

  // If there's an error, return it as a JSON response
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  // Return the data as a JSON response
  return NextResponse.json({message: "signed out succesfully" }, { status: 200 });
}