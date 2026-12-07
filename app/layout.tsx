import "./globals.css";
import Navbar from "./components/Navbar";
import AuthProvider from "./components/AuthProvider";
import FavoritesProvider from "./components/FavoritesProvider";


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <FavoritesProvider>
            <header><Navbar /></header>
            {children}
          </FavoritesProvider>
        </AuthProvider>
      </body>
      
    </html>
  );
}
