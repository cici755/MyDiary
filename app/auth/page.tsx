"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenText, LoaderCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/AuthProvider";

type AuthMode = "signin" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/diary");
    }
  }, [loading, router, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    const credentials = { email, password };
    const result =
      mode === "signin"
        ? await supabase.auth.signInWithPassword(credentials)
        : await supabase.auth.signUp(credentials);

    setSubmitting(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage("注册成功，请到邮箱确认后再登录。");
      return;
    }

    router.replace("/diary");
  }

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-mark">
          <BookOpenText size={34} />
        </div>
        <h1 id="auth-title">MyDiary</h1>
        <p>给自己的每日记录，一个安静、私密、能持续扩展的起点。</p>

        <div className="segmented" role="tablist" aria-label="登录或注册">
          <button
            className={mode === "signin" ? "active" : ""}
            type="button"
            onClick={() => setMode("signin")}
          >
            登录
          </button>
          <button
            className={mode === "signup" ? "active" : ""}
            type="button"
            onClick={() => setMode("signup")}
          >
            注册
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <input
              autoComplete="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            <span>密码</span>
            <input
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              minLength={6}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {message ? <p className="form-message">{message}</p> : null}
          <button className="submit-button" disabled={submitting} type="submit">
            {submitting ? <LoaderCircle className="spin" size={18} /> : null}
            {mode === "signin" ? "登录" : "创建账号"}
          </button>
        </form>
      </section>
    </main>
  );
}
