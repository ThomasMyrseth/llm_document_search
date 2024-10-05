"use server"
import { supabase } from "../lib/supabase"

export async function signUp(email :string, password :string) {
    const { data :signUpData, error :singUpError } = await supabase.auth.signUp({
        email: email,
        password: password,
    }) 

    return {signUpData, singUpError}
}

export async function signIn(email :string, password :string) {
    const { data :signInData, error :singINError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    }) 

    return {signInData, singINError}
}

export async function singInWithSSO(domain :string) {
      // You can extract the user's email domain and use it to trigger the
  // authentication flow with the correct identity provider.

  const { data, error } = await supabase.auth.signInWithSSO({
    domain: domain
  })

  if (data?.url) {
    // redirect the user to the identity provider's authentication flow
    window.location.href = data.url
  }

  return {data, error}

}

export async function signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
}