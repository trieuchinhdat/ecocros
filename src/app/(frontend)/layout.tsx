import { Analytics } from '@vercel/analytics/next'
import { Lora } from 'next/font/google'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { preconnect } from 'react-dom'
import { dev } from '@/lib/env'
import Footer from '@/ui/footer'
import Header from '@/ui/header'
import VisualEditing from '@/ui/modules/visual-editing'
import '@/app.css'
import { getSite } from '@/sanity/lib/queries'
import ChatBox from '@/ui/chatbox'
import ThemeProvider from '@/ui/theme-provider'
import TrackingScripts from '@/ui/tracking-scripts'

// Cấu hình Font có Variable để map vào CSS
const fontSans = Lora({
	subsets: ['vietnamese'],
	variable: '--font-sans', // Quan trọng: Khớp với --font-sans trong app.css
	display: 'swap',
})

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	// Preconnect giúp load ảnh/icon nhanh hơn
	preconnect('https://cdn.sanity.io')
	preconnect('https://ic0n.dev')

	// Fetch data Theme
	const data = await getSite()
	const theme = data?.theme
	const tracking = data?.scripts

	return (
		// Thêm variable vào html để Tailwind nhận diện
		<html lang="vi" className={fontSans.variable}>
			<body className="bg-background text-foreground font-sans antialiased">
				{tracking && <TrackingScripts scripts={tracking} />}

				{/* ThemeProvider bơm biến CSS vào :root */}
				<ThemeProvider theme={theme} />

				{/* NuqsAdapter đặt trong body */}
				<NuqsAdapter>
					<div className="flex min-h-screen flex-col">
						<Header />

						<main className="grow">{children}</main>

						<Footer />
					</div>

					{/* Chatbox & Tool */}
					<ChatBox className="fixed right-8 bottom-16 z-50" />
					<VisualEditing />

					{!dev && <Analytics />}
				</NuqsAdapter>
			</body>
		</html>
	)
}
