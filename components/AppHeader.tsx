"use client";

import Link from "next/link";
import { BookOpenText, LogOut, PenLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/AuthProvider";

export function AppHeader() {
  const router = useRouter();
  const { user } = useAuth();

  async function signOut() {
    await supabase.auth.signOut();
    router.push("/auth");
  }

  return (
    <header className="app-header">
      <Link className="brand" href="/diary" aria-label="MyDiary">
        <BookOpenText size={24} />
        <span>MyDiary</span>
      </Link>
      <nav className="header-actions" aria-label="Main navigation">
        {user ? (
          <>
            <Link className="icon-button primary" href="/diary/new" title="写日记">
              <PenLine size={18} />
              <span>写日记</span>
            </Link>
            <button className="icon-button" type="button" onClick={signOut} title="退出登录">
              <LogOut size={18} />
              <span>退出</span>
            </button>
          </>
        ) : (
          <Link className="icon-button primary" href="/auth">
            登录
          </Link>
        )}
      </nav>
    </header>
  );
}
