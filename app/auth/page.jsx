"use client"
import supabase from "../../supabase"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) router.replace("/app");
    });
  }, [router]);

  const googleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth` }
    });
  };

  const signupUser = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("Signup successful! Check email if confirmation is on.");
  };

  const loginUser = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else router.replace("/app"); // Login ke baad /app par bhejo
  };

  return (
    <>
      <button type="button" onClick={googleLogin}>Login with Google</button>

      <form onSubmit={signupUser}>
        <input
          placeholder="email..."
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="password..."
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign Up</button>
        <button type="button" onClick={loginUser}>Login</button>
      </form>
    </>
  );
}
