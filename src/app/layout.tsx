import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Donate Meal | Hunger Relief & Community Meal Support in South India",
  description:
    "Donate Meal Charitable Trust serves freshly cooked, nutritious South Indian meals daily to elders, children, and vulnerable communities across Tamil Nadu and South India. 80G tax-exempt NGO.",
  keywords: [
    "Donate Meal",
    "NGO Chennai",
    "South India food charity",
    "Anna Dhanam",
    "80G tax exempt charity",
    "community kitchen",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
