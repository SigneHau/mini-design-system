'use client'

import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export function LogInForm({ 
  email, 
  password, 
  message,
  onEmailChange, 
  onPasswordChange,
  onSubmit 
}) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Enter your email and password to login</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-6">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="m@example.com" 
              required
              value={email}
              onChange={onEmailChange}
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
                Forgot your password?
              </a>
            </div>
            <Input 
              id="password" 
              type="password" 
              required
              value={password}
              onChange={onPasswordChange}
            />
          </div>

          {message && <p className="text-red-500">{message}</p>}
        </form>
      </CardContent>

      <CardFooter className="flex-col gap-2">
        <Button className="w-full" variant="myDesign" onClick={onSubmit}>Login</Button>
        <CardAction>
          <p>
            Don’t have an account?{" "}
            <Button asChild variant="link">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </p>
        </CardAction>
      </CardFooter>
    </Card>
  )
}
