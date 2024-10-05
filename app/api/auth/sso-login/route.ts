// app/api/sso-login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function POST(req: NextRequest) {
  const { domain } = await req.json(); // Extract the domain from the request body

  // Call the Supabase SSO sign-in method
  const { data, error } = await supabase.auth.signInWithSSO({ domain });

  // If there's an error, return it as a JSON response
  if (error) {
    console.log(error)
    return NextResponse.json({ error }, { status: 400 });
  }

  // Return the data as a JSON response
  return NextResponse.json({ data }, { status: 200 });
}