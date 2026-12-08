
"use client";

/*
Sebastian Brown & Noah Stelmack, December 7, 2026

This component allows users to log in or create an account.
Users enter their email and password into the form.
React Hook Form and Zod are used to validate the users input.
Supabase handles authentication and creates a session when appropriate.
The component displays validation errors, account information and authentication messages.
*/

import { useContext, useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "../lib/login";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthProvider";
import { Mail, Lock, LogIn, UserPlus, CheckCircle } from "lucide-react";

const LoginForm = () => {

    const { session } = useContext(AuthContext);
    const [serverError, setServerError] = useState("");
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    // Log the user in
    const onLogIn: SubmitHandler<LoginInput> = async (data) => {
        setServerError("");
        setMessage("");
        const { error } = await supabase.auth.signInWithPassword(data);

        if (error) {
            setServerError(error.message);
        }
    };

    // Create a new account
    const onSignUp: SubmitHandler<LoginInput> = async (data) => {

        setServerError("");
        setMessage("");

        const { error, data: result } = await supabase.auth.signUp(data);

        if (error) {
            setServerError(error.message);
        } else if (!result.session) {
            setMessage("Check your email to confirm your account.");
        }
    };

    // Display account information if the user is logged in
    if (session) {
        return (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">

                <CheckCircle size={50} className="mx-auto text-green-700 mb-4" />
                <h2 className="text-2xl font-bold text-green-800 mb-3">
                    You Are Logged In
                </h2>
                <p className="text-stone-600 mb-6">
                    You are logged in as {session.user.email}.
                </p>
                <Link
                    href="/"
                    className="inline-block bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-700"
                >
                    Back to the Zoo
                </Link>

            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit(onLogIn)}
            className="bg-white rounded-xl shadow-md p-8"
            noValidate
        >

            <h2 className="text-2xl font-bold text-green-800 mb-6">
                Your Account
            </h2>

            {/* Email input & regester */}
            <div className="mb-5">
                <label
                    htmlFor="email"
                    className="block font-semibold text-green-800 mb-2"
                >
                    Email address
                </label>
                <div className="flex items-center gap-3 border border-stone-300 rounded-lg px-3">
                    <Mail size={20} className="text-stone-500" />
                    <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className="w-full py-3 outline-none"
                        placeholder="Enter your email"
                    />
                </div>

                {errors.email && (
                    <p className="text-sm text-red-600 mt-2">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Password input & regester */}
            <div className="mb-5">

                <label
                    htmlFor="password"
                    className="block font-semibold text-green-800 mb-2"
                >
                    Password
                </label>

                <div className="flex items-center gap-3 border border-stone-300 rounded-lg px-3">
                    <Lock size={20} className="text-stone-500" />
                    <input
                        id="password"
                        type="password"
                        {...register("password")}
                        className="w-full py-3 outline-none"
                        placeholder="Enter your password"
                    />
                </div>

                {errors.password && (
                    <p className="text-sm text-red-600 mt-2">
                        {errors.password.message}
                    </p>
                )}
            </div>

            {/* Authentication messages */}
            {serverError && (
                <p className="text-sm text-red-600 mb-4">
                    {serverError}
                </p>
            )}
            {message && (
                <p className="text-sm text-green-700 mb-4">
                    {message}
                </p>
            )}

            {/* Login and sign up buttons */}
            <div className="flex flex-col gap-3">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 bg-green-800 text-white font-semibold px-4 py-3 rounded-lg hover:bg-green-700 cursor-pointer disabled:opacity-50"
                >
                    <LogIn size={20} />
                    Log in
                </button>

                <button
                    type="button"
                    onClick={handleSubmit(onSignUp)}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 bg-amber-400 text-green-950 font-semibold px-4 py-3 rounded-lg hover:bg-amber-300 cursor-pointer disabled:opacity-50"
                >
                    <UserPlus size={20} />
                    Create Account
                </button>
            </div>
        </form>
    );
};

export default LoginForm;
