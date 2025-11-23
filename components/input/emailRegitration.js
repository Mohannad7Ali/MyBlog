import React, { useState } from "react";
import { useContext } from "react";
import NotificationContext from "@/store/notification-context.js";
export default function EmailRegistration() {
  const notifCtx = useContext(NotificationContext);
  const [email, setEmail] = useState("");

  async function handleButtonClick(e) {
    e.preventDefault();

    notifCtx.showNotification({
      title: "pending",
      status: "pending",
      message: "sending....",
    });
    const data = { email: email };
    try {
      const res = await fetch("api/register", {
        method: "POST",
        body: JSON.stringify(data),
        Content_Type: "application/json",
      });
      if (res.ok) {
        notifCtx.showNotification({
          title: "success",
          status: "success",
          message: `email registeration successfully `,
        });
      } else {
        throw new Error("something went wrong !");
      }
      const resp = await res.json();
      console.log(resp);
    } catch (error) {
      notifCtx.showNotification({
        title: "error",
        status: "error",
        message: `error : ${error}`,
      });
    }
  }

  return (
    <div className="min-h-[220px] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6">
        <div className="flex flex-col gap-3">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Sign in with email only
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Enter your email below — we'll use it to sign you in. No passwords
              required.
            </p>
          </div>

          <form className="mt-4" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <div className="relative">
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400 select-none">
                @
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="submit"
                onClick={handleButtonClick}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium shadow-md transition"
              >
                Send sign-in link
              </button>
            </div>

            <p className="mt-3 text-xs text-center text-gray-500 dark:text-gray-400">
              By continuing you agree to receive sign-in emails. No marketing,
              just authentication.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
