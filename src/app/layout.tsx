import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { TaskProvider } from "@/context/TaskContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Task Manager — Time Travel",
  description: "Collaborative task manager with time-travel undo/redo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-gray-50 font-sans" suppressHydrationWarning>
        <TaskProvider>{children}</TaskProvider>
      </body>
    </html>
  );
}
