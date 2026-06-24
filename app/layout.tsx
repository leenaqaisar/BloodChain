import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Blood Network",
  description: "Central Blood Bank Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="m-0 font-sans bg-gray-50 text-gray-900 min-h-screen">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
