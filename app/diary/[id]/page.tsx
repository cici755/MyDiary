"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, LoaderCircle, Save, Trash2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";
import type { Diary } from "@/lib/types";

export default function DiaryDetailPage() {
  return (
    <RequireAuth>
      <DiaryDetail />
    </RequireAuth>
  );
}

function DiaryDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { user } = useAuth();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadDiary() {
      if (!user || !params.id) {
        return;
      }

      setLoading(true);
      const { data, error } = await supabase
        .from("diaries")
        .select("*")
        .eq("id", params.id)
        .eq("user_id", user.id)
        .single();

      if (error) {
        setMessage(error.message);
      } else {
        setDiary(data);
        setTitle(data.title ?? "");
        setContent(data.content);
      }

      setLoading(false);
    }

    loadDiary();
  }, [params.id, user]);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !diary) {
      return;
    }

    setMessage("");
    setSaving(true);
    const { data, error } = await supabase
      .from("diaries")
      .update({
        title: title.trim() || null,
        content: content.trim(),
        updated_at: new Date().toISOString()
      })
      .eq("id", diary.id)
      .eq("user_id", user.id)
      .select("*")
      .single();

    setSaving(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setDiary(data);
    setMessage("已保存。");
  }

  async function handleDelete() {
    if (!user || !diary) {
      return;
    }

    const confirmed = window.confirm("确定删除这篇日记吗？这个操作不能撤销。");
    if (!confirmed) {
      return;
    }

    setDeleting(true);
    const { error } = await supabase
      .from("diaries")
      .delete()
      .eq("id", diary.id)
      .eq("user_id", user.id);

    setDeleting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.replace("/diary");
  }

  return (
    <>
      <AppHeader />
      <main className="page-shell narrow">
        <Link className="back-link" href="/diary">
          <ArrowLeft size={18} />
          返回列表
        </Link>

        {loading ? (
          <section className="empty-state">正在打开日记...</section>
        ) : !diary ? (
          <section className="empty-state">没有找到这篇日记。</section>
        ) : (
          <>
            <section className="editor-header split">
              <div>
                <p className="eyebrow">EDIT ENTRY</p>
                <h1>编辑日记</h1>
              </div>
              <button
                className="danger-button"
                disabled={deleting}
                type="button"
                onClick={handleDelete}
              >
                {deleting ? <LoaderCircle className="spin" size={18} /> : <Trash2 size={18} />}
                删除
              </button>
            </section>

            <form className="editor" onSubmit={handleSave}>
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
              {message ? <p className="form-message">{message}</p> : null}
              <button className="submit-button editor-submit" disabled={saving} type="submit">
                {saving ? <LoaderCircle className="spin" size={18} /> : <Save size={18} />}
                保存修改
              </button>
            </form>
          </>
        )}
      </main>
    </>
  );
}
