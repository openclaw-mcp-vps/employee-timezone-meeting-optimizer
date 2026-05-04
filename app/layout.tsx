import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MeetSync — Find Optimal Meeting Times Across Global Teams',
  description: 'Analyzes team timezones, work preferences, and calendar availability to suggest meeting times that minimize disruption for remote teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="37dbd05b-0871-4028-ac1b-5b6e4b1a0d81"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
