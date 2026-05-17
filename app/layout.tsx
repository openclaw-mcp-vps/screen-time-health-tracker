import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Screen Time Health Tracker — Monitor Screen Time Impact on Sleep',
  description: 'Correlate your device screen time with sleep quality metrics and get personalized recommendations to improve your health.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="03a13411-d172-433f-869f-c3458c4a8415"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
