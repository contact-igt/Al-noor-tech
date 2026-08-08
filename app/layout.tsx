import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Al Noor Tech Inspection Services",
    description: "Independent NDT & QA/QC Inspection Services for Oil & Gas, Petrochemical, Power, and Offshore sectors",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
