import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/header";
import Footer from "../components/footer";

const quicksand = localFont({
  src: [
    { path: "./fonts/QuickSand/Quicksand-Light.otf", weight: "300" },
    { path: "./fonts/QuickSand/Quicksand-Regular.otf", weight: "400" },
    { path: "./fonts/QuickSand/Quicksand-Medium.otf", weight: "500" },
    { path: "./fonts/QuickSand/Quicksand-SemiBold.otf", weight: "600" },
    { path: "./fonts/QuickSand/Quicksand-Bold.otf", weight: "700" },
  ],
  variable: "--font-quicksand",
});

const britney = localFont({
  src: [
    { path: "./fonts/Britney/Britney-Light.otf", weight: "300" },
    { path: "./fonts/Britney/Britney-Regular.otf", weight: "400" },
    { path: "./fonts/Britney/Britney-Bold.otf", weight: "700" },
    { path: "./fonts/Britney/Britney-Ultra.otf", weight: "900" },
  ],
  variable: "--font-britney",
});

export const metadata: Metadata = {
  title: "Ata Khatri | Portfolio",
  description:
    "Personal portfolio website of Ata Khatri, showcasing skills and projects.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${britney.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}

        <Footer />
      </body>
    </html>
  );
}
