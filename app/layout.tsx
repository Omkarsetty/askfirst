import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@/store/Provider";

export const metadata: Metadata = {
  title: "Clary Care Tasks",
  description: "Mini clinical task workflow – React interview task",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
