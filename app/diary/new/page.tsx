"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

export default function NewDiaryPage() {
  return (
    <RequireAuth>
      <NewDiary />
    </RequireAuth>
  );
}

function NewDiary() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) {
      return;
    }

    setError("");
    setSaving(true);
    const { data, error: saveError } = await supabase
      .from("diaries")
      .insert({
        user_id: user.id,
        title: title.trim() || null,
        content: content.trim()
      })
      .select("id")
      .single();

    setSaving(false);

    if (saveError) {
      setError(saveError.message);
      return;
    }

    router.replace(`/diary/${data.id}`);
  }

  return (
    <>
      <AppHeader />
      <main className="page-shell narrow">
        <Link className="back-link" href="/diary">
          <ArrowLeft size={18} />
          返回列表
        </Link>

        <section className="editor-header">
          <p className="eyebrow">NEW ENTRY</p>
          <h1>写一篇日记</h1>
        </section>

        <form className="editor" onSubmit={handleSubmit}>
          <input
            className="title-input"
            placeholder="标题，可选"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <textarea
            className="content-input"
            placeholder="今天发生了什么？"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
          />
          {error ? <p className="form-message">{error}</p> : null}
          <button className="submit-button editor-submit" disabled={saving} type="submit">
            {saving ? <LoaderCircle className="spin" size={18} /> : <Save size={18} />}
            保存
          </button>
        </form>
      </main>
    </>
  );
}
