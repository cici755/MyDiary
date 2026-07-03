# MyDiary MVP

一个基于 Next.js + Supabase 的个人日记网站 MVP。

## 功能

- Email 注册、登录、退出
- 创建、查看、编辑、删除日记
- 日记列表按更新时间倒序展示
- 每条日记绑定 `user_id`
- Supabase Row Level Security 保证用户只能访问自己的数据

## 本地启动

1. 安装依赖：

   ```bash
   pnpm install
   ```

2. 在 Supabase 新建项目，然后进入 SQL Editor，执行：

   ```sql
   -- 复制并执行 supabase/schema.sql
   ```

3. 复制环境变量文件：

   ```bash
   cp .env.local.example .env.local
   ```

4. 在 `.env.local` 填入：

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=你的 Supabase Project URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 Supabase anon public key
   ```

5. 启动开发服务器：

   ```bash
   pnpm dev
   ```

   如果当前终端找不到 `node`，在这台机器上也可以直接运行：

   ```powershell
   .\scripts\dev.ps1
   ```

   构建验证：

   ```powershell
   .\scripts\build.ps1
   ```

## 数据安全核心

数据库表 `public.diaries` 开启了 RLS，并配置了四条策略：

- 只能读取自己的日记
- 只能创建绑定自己 `user_id` 的日记
- 只能更新自己的日记
- 只能删除自己的日记

应用层查询也会追加：

```ts
.eq("user_id", user.id)
```

最终权限以 Supabase RLS 为准。
