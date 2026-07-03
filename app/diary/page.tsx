"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, FileText, PenLine } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";
import type { Diary } from "@/lib/types";

export default function DiaryListPage() {
  return (
    <RequireAuth>
      <DiaryList />
    </RequireAuth>
  );
}

function DiaryList() {
  const { user } = useAuth();
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDiaries() {
      if (!user) {
        return;
      }

      setLoading(true);
      const { data, error: loadError } = await supabase
        .from("diaries")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (loadError) {
        setError(loadError.message);
      } else {
        setDiaries(data ?? []);
      }

      setLoading(false);
    }

    loadDiaries();
  }, [user]);

  return (
    <>
      <AppHeader />
      <main className="page-shell">
        <section className="page-title">
          <div>
            <p className="eyebrow">PRIVATE JOURNAL</p>
            <h1>你的日记</h1>
          </div>
          <Link className="icon-button primary" href="/diary/new">
            <PenLine size={18} />
            <span>写日记</span>
          </Link>
        </section>

        {error ? <p className="error-banner">{error}</p> : null}

        {loading ? (
          <div className="empty-state">正在读取日记...</div>
        ) : diaries.length === 0 ? (
          <section className="empty-state">
            <FileText size={34} />
            <h2>还没有日记</h2>
            <p>写下第一篇，MVP 就正式活起来了。</p>
            <Link className="submit-button compact" href="/diary/new">
              开始写
            </Link>
          </section>
        ) : (
          <section className="diary-grid" aria-label="日记列表">
            {diaries.map((diary) => (
              <Link className="diary-card" href={`/diary/${diary.id}`} key={diary.id}>
                <h2>{diary.title || "未命名日记"}</h2>
                <p>{getExcerpt(diary.content)}</p>
                <time dateTime={diary.updated_at}>
                  <CalendarDays size={16} />
                  {formatDate(diary.updated_at)}
                </time>
              </Link>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

function getExcerpt(content: string) {
  return content.length > 100 ? `${content.slice(0, 100)}...` : content;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
