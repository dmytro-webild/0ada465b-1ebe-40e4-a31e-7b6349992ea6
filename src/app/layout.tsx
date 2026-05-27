import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'SocialSphere Agency - Elevate Your Social Presence',
  description: 'Premium social media agency crafting data-driven strategies for brand growth, engagement, and measurable results.',
  keywords: ["social media agency, digital marketing, content creation, social media management, brand growth, online presence, paid social campaigns"],
  openGraph: {
    "title": "SocialSphere Agency - Elevate Your Social Presence",
    "description": "Premium social media agency crafting data-driven strategies for brand growth, engagement, and measurable results.",
    "url": "https://www.socialsphereagency.com",
    "siteName": "SocialSphere Agency",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/female-manager-reviewing-documents_482257-123692.jpg",
        "alt": "SocialSphere Agency team collaborating on a digital marketing strategy"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "SocialSphere Agency - Elevate Your Social Presence",
    "description": "Premium social media agency crafting data-driven strategies for brand growth, engagement, and measurable results.",
    "images": [
      "http://img.b2bpic.net/free-photo/female-manager-reviewing-documents_482257-123692.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
