import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://letterfromtgcf.vercel.app"),
  title: { default: "Winners Youth Corpers Fellowship", template: "%s | Winners Youth Corpers Fellowship" },
  description: "Open your letter from Winners Youth Corpers Fellowship.",
  icons: { icon: "/icon.jpeg", apple: "/apple-icon.jpeg" },
  openGraph: {
    title: "Winners Youth Corpers Fellowship",
    description: "You’ve received a letter from Winners Youth Corpers Fellowship.",
    type: "website",
    images: [{ url: "/icon.jpeg", width: 1080, height: 1042, alt: "Gidomites M633 Army" }],
  },
  twitter: { card: "summary", title: "Winners Youth Corpers Fellowship", description: "You’ve received a letter from Winners Youth Corpers Fellowship.", images: ["/icon.jpeg"] },
};

export default function RootLayout({ children }) { return <html lang="en"><body>{children}</body></html>; }
