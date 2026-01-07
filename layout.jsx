export const metadata = {
  title: 'Mohammad Rezaei | Computer Engineer',
  description: 'Mohammad Rezaei, Computer Engineer specializing in software, networks, and systems support',
  keywords: ['Mohammad Rezaei', 'Computer Engineer', 'Software', 'Networking', 'ICDL'],
  authors: [{ name: 'Mohammad Rezaei' }],
}

export default function RootLayoutEN({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Mohammad Rezaei",
              "jobTitle": "Computer Engineer",
              "url": "https://your-domain.com/en",
              "sameAs": [
                "https://www.linkedin.com/in/your-linkedin",
                "https://github.com/your-github"
              ],
              "alumniOf": "High School Diploma – Computer Science, Software & Networking",
              "knowsAbout": [
                "ICDL",
                "Networking",
                "Operating Systems",
                "Office Suite"
              ]
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
