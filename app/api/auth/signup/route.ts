// app/api/sso-login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { signUpEmail } from '@/app/auth/authUserServer';

export async function POST(req: NextRequest) {
  const {email, password} = await req.json();

  const {signUpData, singUpError} = await signUpEmail(email, password)

  // If there's an error, return it as a JSON response
  if (singUpError) {
    return NextResponse.json({ singUpError }, { status: 400 });
  }

  // Return the data as a JSON response
  return NextResponse.json({ signUpData }, { status: 200 });
}