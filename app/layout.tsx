import type React from "react"
import type { Metadata } from "next"
import { Fjalla_One, Cantarell } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const fjallaOne = Fjalla_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fjalla",
})

const cantarell = Cantarell({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-cantarell",
})

export const metadata: Metadata = {
  title: "Dott.ssa Federica Franchi — Biologa Nutrizionista Milano",
  description:
    "Consulenze nutrizionali personalizzate a Milano. Gestione del peso, nutrizione sportiva, patologie croniche. Prenota la prima consulenza conoscitiva.",
  metadataBase: new URL("https://federicafranchi.it"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://federicafranchi.it",
    siteName: "Dott.ssa Federica Franchi",
    title: "Dott.ssa Federica Franchi — Biologa Nutrizionista Milano",
    description:
      "Consulenze nutrizionali personalizzate a Milano. Gestione del peso, nutrizione sportiva, patologie croniche. Prenota la prima consulenza.",
    images: [
      {
        url: "/images/design-mode/image.png",
        width: 800,
        height: 800,
        alt: "Dott.ssa Federica Franchi, Biologa Nutrizionista",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dott.ssa Federica Franchi — Biologa Nutrizionista Milano",
    description:
      "Consulenze nutrizionali personalizzate a Milano. Gestione del peso, nutrizione sportiva, patologie croniche.",
    images: ["/images/design-mode/image.png"],
  },
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": ["Person", "LocalBusiness"],
  name: "Dott.ssa Federica Franchi",
  jobTitle: "Biologa Nutrizionista",
  description:
    "Biologa Nutrizionista iscritta all'Albo con 10+ anni di esperienza clinica a Milano. Specializzata in gestione del peso, nutrizione sportiva e patologie croniche.",
  image: "https://federicafranchi.it/images/design-mode/image.png",
  telephone: "+39 123 456 7890",
  email: "federica.franchi@nutrizione.it",
  url: "https://federicafranchi.it",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Roma 123",
    addressLocality: "Milano",
    postalCode: "20100",
    addressCountry: "IT",
  },
  openingHours: "Mo-Fr 09:00-18:00",
  areaServed: { "@type": "City", name: "Milano" },
  knowsAbout: [
    "Nutrizione clinica",
    "Gestione del peso",
    "Nutrizione sportiva",
    "Malattie croniche e alimentazione",
    "Salute digestiva",
    "Biologia della nutrizione",
    "Pianificazione pasti",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Laurea Magistrale in Scienze della Nutrizione",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Biologa Nutrizionista iscritta all'Albo",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Membro Ordine Nazionale dei Biologi",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "5",
    bestRating: "5",
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Cosa fa una biologa nutrizionista?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Una biologa nutrizionista elabora piani alimentari personalizzati basati su evidenze scientifiche, gestisce il peso, supporta la nutrizione sportiva e affianca pazienti con patologie croniche o problemi digestivi.",
      },
    },
    {
      "@type": "Question",
      name: "Come si svolge una consulenza nutrizionale con la Dott.ssa Franchi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La prima consulenza è conoscitiva: si analizzano obiettivi, abitudini alimentari e storia clinica. Entro 48 ore viene consegnato un piano nutrizionale personalizzato con supporto continuo via email.",
      },
    },
    {
      "@type": "Question",
      name: "La Dott.ssa Franchi segue pazienti con malattie croniche?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sì. La Dott.ssa Franchi è specializzata nella gestione nutrizionale di diabete, sindrome dell'intestino irritabile e altre patologie croniche, con un approccio clinico basato sull'evidenza scientifica.",
      },
    },
    {
      "@type": "Question",
      name: "Dove riceve la nutrizionista Federica Franchi a Milano?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Lo studio si trova in Via Roma 123, 20100 Milano. La Dott.ssa Franchi riceve dal lunedì al venerdì, dalle 9:00 alle 18:00.",
      },
    },
    {
      "@type": "Question",
      name: "Quanto costa una consulenza nutrizionale a Milano?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Per informazioni sui costi e per prenotare la prima consulenza conoscitiva, contatta la Dott.ssa Franchi via email a federica.franchi@nutrizione.it o telefonicamente al +39 123 456 7890.",
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`${fjallaOne.variable} ${cantarell.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
