
/*
Sebastian Brown, Noah Stelmack & Munachi Amadike, December 7, 2026

This file defines the shared layout of our webste
The layout receives and displays the current page through children
AuthProvider allows components to access authentication info
FavoriteProvider allows components to access the favorites array
The layout displays the navbar, current page and footer
*/


import "./globals.css";
import Navbar from "./components/Navbar";
import AuthProvider from "./components/AuthProvider";
import Footer from "./components/Footer";
import FavoriteProvider from "./components/FavoriteProvider";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col">
                <AuthProvider>
                    <FavoriteProvider>

                        <header>
                            <Navbar />
                        </header>

                        {children}
                        
                    </FavoriteProvider>
                </AuthProvider>
                <Footer />
            </body>
        </html>
    );
}