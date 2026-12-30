import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
	variable: "--font-instrument",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
});

const newsreader = Newsreader({
	variable: "--font-newsreader",
	subsets: ["latin"],
	weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
	variable: "--font-plex-mono",
	subsets: ["latin"],
	weight: ["400", "500"],
});

const description =
	"Computer engineer at the University of Florida, graduating May 2027 and working toward product management. Took a camera test from five steps to one at Motorola Solutions and leads a six-person project sponsored by Lockheed Martin.";

export const metadata: Metadata = {
	metadataBase: new URL("https://afesenko.com"),
	title: "Andrew Fesenko",
	description,
	openGraph: {
		title: "Andrew Fesenko",
		description,
		url: "https://afesenko.com",
		siteName: "Andrew Fesenko",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Andrew Fesenko",
		description,
	},
};

export const viewport: Viewport = {
	themeColor: "#f7f4ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={`${instrument.variable} ${newsreader.variable} ${plexMono.variable}`}>
			<body>{children}</body>
		</html>
	);
}
