import { SignInEmail, SignOut, SignUpEmail } from "./auth/authUserClient";

export default function Home() {
  
  return<>
    <SignInEmail/>
    <SignUpEmail />
    <SignOut />

  </>
}
