"use server"
import { supabase } from "../lib/supabase"


export async function signUpEmail(email :string, password :string) {
    const { data :signUpData, error :singUpError } = await supabase.auth.signUp({
        email: email,
        password: password,
    }) 

    return {signUpData, singUpError}
}

export async function signInEmail(email :string, password :string) {
    const { data :signInData, error :singInError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    }) 

    return {signInData, singInError}
}

export async function signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
}