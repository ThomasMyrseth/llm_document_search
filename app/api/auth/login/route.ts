// app/api/sso-login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { signInEmail } from '@/app/auth/authUserServer';

export async function POST(req: NextRequest) {
  const {email, password} = await req.json();

  const {signInData, singInError} = await signInEmail(email, password)

  // If there's an error, return it as a JSON response
  if (singInError) {
    console.log("login error: \n", singInError)
    return NextResponse.json({ singInError }, { status: 400 });
  }

  // Return the data as a JSON response
  return NextResponse.json({ signInData }, { status: 200 });
}