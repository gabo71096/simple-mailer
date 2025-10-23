import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/footer";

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
      <body className={"antialiased min-h-screen container mx-auto"}>
        {children}
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
