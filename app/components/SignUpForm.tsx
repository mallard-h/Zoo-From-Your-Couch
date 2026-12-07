"use client";


import { useContext, useState } from "react";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpInput } from "../lib/signup";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthProvider";

const SignUpForm = () => {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  const onSignUp: SubmitHandler<SignUpInput> = async ({ email, password }) => {
    setServerError("");

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setServerError(error.message);
      return;
    }

    // Supabase hides duplicate emails by returning a user with no identities
    if (data.user && data.user.identities?.length === 0) {
      setServerError("An account with that email already exists. Try logging in.");
      return;
    }

    // No session yet means Supabase is waiting for the user to confirm their email
    if (!data.session) {
      setNeedsConfirmation(true);
    }
  };

  // Already logged in (including right after a successful sign-up)
  if (session) {
    return (
      <div className="bg-white rounded-xl border border-[#D6CFC1] p-6 shadow-sm">
        <p className="text-[#5D5148] mb-4">
          You are logged in as {session.user.email}.
        </p>
        <Link href="/" className="font-semibold fg-primary hover:underline">
          Back to the zoo!
        </Link>
      </div>
    );
  }

  if (needsConfirmation) {
    return (
      <div className="bg-white rounded-xl border border-[#D6CFC1] p-6 shadow-sm">
        <p className="text-[#5D5148] mb-4">
          Account created! Check your email for a confirmation link, then log in.
        </p>
        <Link href="/login" className="font-semibold fg-primary hover:underline">
          Go to log in
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSignUp)}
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
        {errors.email && <p className="form-error">{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <label className="form-label">Password</label>
        <input
          type="password"
          {...register("password")}
          className="form-field"
          placeholder="Choose a password"
        />
        {errors.password && <p className="form-error">{errors.password.message}</p>}
      </div>

      <div className="mb-4">
        <label className="form-label">Confirm password</label>
        <input
          type="password"
          {...register("confirmPassword")}
          className="form-field"
          placeholder="Re-enter your password"
        />
        {errors.confirmPassword && (
          <p className="form-error">{errors.confirmPassword.message}</p>
        )}
      </div>

      <p className="text-sm text-red-600 mb-2">{serverError}</p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#FFB300] px-4 py-2 font-semibold text-[#3E342E] hover:bg-[#E6A100] transition-colors cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? "Creating account..." : "Sign up"}
      </button>

      <p className="text-sm text-[#5D5148] mt-4 text-center">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold fg-primary hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
};

export default SignUpForm;
