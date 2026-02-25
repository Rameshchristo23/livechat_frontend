import "./globals.css";
import localFont from "next/font/local";

const josefinSans = localFont({
  src: [
    { path: "../public/fonts/JosefinSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/JosefinSans-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/JosefinSans-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/JosefinSans-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/JosefinSans-Italic.ttf", weight: "400", style: "italic" },
    { path: "../public/fonts/JosefinSans-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  display: "swap",
});

export const metadata = {
  title: "Live Chat",
  description: "Real-time live chat app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={josefinSans.className}>{children}</body>
    </html>
  );
}
