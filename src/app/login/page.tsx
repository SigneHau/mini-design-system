'use client'

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { LogInForm } from "@/components/LogInForm"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState(null)
  const router = useRouter()

  async function handleLogin(e) {
    e.preventDefault()
    setMessage(null)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setMessage(`Login failed: ${error.message}`)
      return
    }

    // Login successful — redirect fx til teachers dashboard
    router.push("/sessions") 
  }

  return (
    <div className="flex justify-center py-24">
      <LogInForm
        email={email}
        password={password}
        message={message}
        onEmailChange={(e) => setEmail(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onSubmit={handleLogin}
      />
    </div>
  )
}
