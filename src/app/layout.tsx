import type { Metadata } from "next";
import { Geist, Geist_Mono, Jersey_25 } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/ui/Navbar";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const jersey_25 = Jersey_25({
	variable: "--font-jersey_25",
	subsets: ["latin"],
	weight: "400",
});

export const metadata: Metadata = {
	title: "Forum dla młodych",
	description: "Po prostu forum :)",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pl">
			<body className={`${jersey_25.className} antialiased`}>
				<Navbar />
				{children}
			</body>
		</html>
	);
}
