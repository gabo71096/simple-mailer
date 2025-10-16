import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Send emails!",
  description: "Small app to send emails with WYSIWYG editor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={"antialiased min-h-screen container mx-auto py-16"}>
        {children}
      </body>
    </html>
  );
}
