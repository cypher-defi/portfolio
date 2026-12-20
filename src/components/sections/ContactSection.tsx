"use client"

import { Button } from "@/components/atoms/Button"
import { useState } from "react"
import { Check } from "lucide-react"

export const ContactSection = () => {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message })
      })
      if (res.ok) {
        setStatus("success")
        setEmail("")
        setMessage("")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id='contact' className='bg-[#F7F7F8] border-t border-black/6'>
      <div className='max-w-2xl mx-auto px-6 py-24 text-center'>
        <h2 className='text-4xl md:text-5xl font-extralight tracking-tighter text-[#111111] mb-6'>
          Tell me what you're building.
        </h2>
        <p className='text-[#555555] mb-10'>
          Send a few lines about the product, where it stands and when you need it. I reply by email.
        </p>

        {status === "success" ? (
          <p className='inline-flex items-center gap-2 text-[#111111] font-light'>
            <Check size={18} aria-hidden='true' />
            Message sent. I'll reply by email.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className='flex flex-col gap-3 text-left'>
            <input
              type='email'
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder='your@email.com'
              required
              className='px-4 py-3 bg-white border border-black/10 rounded-lg text-[#111111] placeholder-[#AAAAAA] focus:outline-none focus:border-[#4353ff] focus:shadow-[0_0_0_3px_rgba(67,83,255,0.1)] transition-[border-color,box-shadow] duration-150'
            />
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder='What are you building, and what do you have so far?'
              required
              rows={4}
              className='px-4 py-3 bg-white border border-black/10 rounded-lg text-[#111111] placeholder-[#AAAAAA] focus:outline-none focus:border-[#4353ff] focus:shadow-[0_0_0_3px_rgba(67,83,255,0.1)] transition-[border-color,box-shadow] duration-150 resize-none'
            />
            {status === "error" && (
              <p className='text-red-500 text-sm text-center'>
                Something went wrong — please try again.
              </p>
            )}
            <Button
              variant='primary'
              size='lg'
              type='submit'
              disabled={status === "loading"}
              className='self-center sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {status === "loading" ? "Sending..." : "Send project details"}
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
