import React from 'react'

type Props = {
  image?: React.ReactNode
  title?: string
  children?: React.ReactNode
}

export default function AuthCard({ image, title, children }: Props) {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center justify-center">
        {image}
      </div>
      <div>
        <h2 className="text-2xl font-extrabold mb-2">{title}</h2>
        <p className="text-sm text-muted-foreground mb-6">Join our community and optimize your operations with AI-powered insights.</p>
        {children}
      </div>
    </div>
  )
}
