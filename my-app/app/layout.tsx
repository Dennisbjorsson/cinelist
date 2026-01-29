import type { Metadata } from "next";
import Header from "./component/header";
import Footer from "./component/footer";



export const metadata: Metadata = {
  title: "CineList",
  description: "No CineList você encontra seu filme favorito",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pr-BR">
      <body> 
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
