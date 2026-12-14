"use client"
import supabase from "../../supabase"
import {useState, useEffect} from "react"
import {useRouter} from "next/navigation"
export default function Auth(){
  const router = useRouter();
  useEffect(() => {
    supabase.auth.getUser().then(({data}) => {
      if(data.user) router.replace("/app")
    })
  },[])

  const login = () => {
    supabase.auth.signInWithOAuth({
      provider : "google",
      options : {redirectTo : `${window.location.origin}/app`}
    })
  }
  
  return <h1 onClick={login}>logon?</h1>
}


