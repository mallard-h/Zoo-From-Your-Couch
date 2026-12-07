"use client";
/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Basic login form based off Activity C4: Talk Board. Utilized zod schema from lib/login.ts. 
 *              Communicates with supabase through AuthProvider and creates / accesses a session if there are no errors.
 */

import { useContext, useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "../lib/login";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthProvider";

const LoginForm = () => {
    const { session } = useContext(AuthContext);
    const [serverError, setServerError] = useState("");

    const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
        email: "",
        password: "",
    },
    });

  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
      setServerError(error.message);
    }
  };

  const onSignUp: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signUp(data);

    if (error) {
      setServerError(error.message);
    }
  };

  if (session) {
    return (
      <div className="bg-white rounded-xl border border-[#D6CFC1] p-6 shadow-sm">
        <p className="text-[#5D5148] mb-4">
          You are logged in as {session.user.email}.
        </p>
        <Link
          href="/"
          className="font-semibold fg-primary hover:underline"
        >
          Back to the zoo!
        </Link>
      </div>
    );
  }

    return (
    <form
        onSubmit={handleSubmit(onLogIn)}
        className="bg-white rounded-xl border border-[#D6CFC1] p-6 shadow-sm"
    >
        <div className="mb-4">
        <label className="form-label">Email</label>
        <input
            type="email"
            {...register("email")}
            className="form-field"
            placeholder="Enter your email"
        />
        {errors.email && (
            <p className="form-error">{errors.email.message}</p>
        )}
        </div>

        <div className="mb-4">
        <label className="form-label">Password</label>
        <input
            type="password"
            {...register("password")}
            className="form-field"
            placeholder="Enter your password"
        />
        {errors.password && (
            <p className="form-error">{errors.password.message}</p>
        )}
        </div>

        <p className="text-sm text-red-600 mb-2">{serverError}</p>

        <div className="flex gap-3 mt-2">
        <button
            type="submit"
            className="flex-1 rounded-lg bg-[#2E7D32] px-4 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
        >
            Log in
        </button>

        <button
            type="button"
            onClick={handleSubmit(onSignUp)}
            className="flex-1 rounded-lg bg-[#FFB300] px-4 py-2 font-semibold text-[#3E342E] hover:bg-[#E6A100] transition-colors cursor-pointer"
        >
            Sign up
        </button>
        </div>
    </form>
    );
};

export default LoginForm;
