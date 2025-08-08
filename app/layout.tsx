export const metadata = {
  title: "CV - Victor Weber",
  description: "Site CV étudiant — matériaux & physique du solide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
