/*
Sebastian Brown & Noah Stelmack, December 7, 2026

This page allows users to log in or create an account
Users enter their email and their password through LoginForm
This page displays login form, and a weclome message
This page allows users to access their account(s)
 */


import LoginForm from "../components/LoginForm";
import { UserCircle } from "lucide-react";

const LoginPage = () => {
    return (
        <main className="bg-stone-100 min-h-screen">
            {/* Page heading */}
            <section className="bg-green-800 text-white text-center px-6 py-12">
                <UserCircle size={55} className="mx-auto mb-4" />

                <h1 className="text-4xl font-bold mb-3">
                    Welcome to the Zoo!
                </h1>
                <p className="text-lg">
                    Log in or create your account
                </p>
            </section>

            {/* Login form */}
            <section className="max-w-md mx-auto px-6 py-10">
                <LoginForm />
            </section>
        </main>
    );
};

export default LoginPage;