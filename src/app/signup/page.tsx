'use client'

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { SignUpForm } from "@/components/SignUpForm"

export default function SignUpPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [name, setName] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState(null)

  async function handleSignUp(e) {
    e.preventDefault()
    setMessage(null)

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!")
      return
    }

    // Opret bruger i Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password
    })

    if (authError) {
      setMessage(`Sign up failed: ${authError.message}`)
      return
    }

    // Tilføj ekstra info i teachers-tabellen
    const { error: dbError } = await supabase.from("teachers").insert({
      auth_id: authData.user?.id,
      name,
      email,
      subject
    })

    if (dbError) {
      setMessage(`Error saving teacher info: ${dbError.message}`)
      return
    }

    setMessage("✅ Account created! Check your email to confirm.")
    // Optional: reset fields
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setName("")
    setSubject("")
  }

  return (
    <div className="flex justify-center py-24">
      <SignUpForm
        email={email}
        password={password}
        confirmPassword={confirmPassword}
        name={name}
        subject={subject}
        message={message}
        onEmailChange={(e) => setEmail(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onConfirmPasswordChange={(e) => setConfirmPassword(e.target.value)}
        onNameChange={(e) => setName(e.target.value)}
        onSubjectChange={(e) => setSubject(e.target.value)}
        onSubmit={handleSignUp}
      />
    </div>
  )
}
