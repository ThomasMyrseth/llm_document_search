import { SignInEmail, SignOut, SignUpEmail } from "./auth/authuserClient";
import React from "react";

export default function Home() {
  
  return(<>
    <SignInEmail/>
    <SignUpEmail />
    <SignOut />
  </>)
}
