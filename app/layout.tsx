import "./globals.css";
import Navbar from "./components/Navbar";
import AuthProvider from "./components/AuthProvider";
import Footer from "./components/Footer";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        <AuthProvider>
        <header><Navbar /></header>
          {children}
        </AuthProvider>
        <Footer />
      </body>
      
    </html>
  );
}
