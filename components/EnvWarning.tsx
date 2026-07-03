"use client";

import { isSupabaseConfigured } from "@/lib/supabase";

export function EnvWarning() {
  if (isSupabaseConfigured) {
    return null;
  }

  return (
    <div className="env-warning" role="status">
      Supabase 尚未配置。复制 <code>.env.local.example</code> 为{" "}
      <code>.env.local</code>，填入项目 URL 和 anon key 后即可注册登录。
    </div>
  );
}
