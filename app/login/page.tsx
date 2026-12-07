/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: This page holds the login form, and is what is initially displayed to the user if they don't have an active session.
 */

import LoginForm from "../components/LoginForm";
 
const LoginPage = () => {
  return (
    <main className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Log in or sign up</h2>
      <LoginForm />
    </main>
  );
};
 
export default LoginPage;
