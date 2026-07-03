import type { Metadata } from "next";
import { AuthProvider } from "@/components/AuthProvider";
import { EnvWarning } from "@/components/EnvWarning";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyDiary",
  description: "A private diary app built with Next.js and Supabase."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <AuthProvider>
          <EnvWarning />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
