# web3coffee

极简 Web3 搞钱日报：每天抓取 X KOL 推文 → LLM 精选最多 10 条 → 存入 Postgres → 前台只读展示。

## 本地启动

1) 安装依赖

```bash
cd /Users/xuxiao/Documents/Demo/web3coffee
npm install
```

> UI 使用了 Aceternity UI 风格组件（TailwindCSS + Framer Motion）。首次拉取代码后请确保依赖已安装。

2) 准备环境变量

- 复制 `env.example` 到 `.env.local`，并填入你的值（本地 `.env.local` 不提交到 Git）。
- 最少需要：`DATABASE_URL`（建议云端 Neon/Vercel Postgres）、`LLM_*`、`RAPIDAPI_*`、`CRON_SECRET`。

3) 初始化数据库表

> 需要本机可用的 `psql` 命令（你已经通过 `brew install libpq` 安装过了）。

```bash
cd /Users/xuxiao/Documents/Demo/web3coffee
set -a
source .env.local
set +a

psql "$DATABASE_URL" -f db/schema.sql
```

4) 启动

```bash
npm run dev
```

打开 `http://localhost:3000`

## 手动触发生成（本地）

本地不会带 `x-vercel-cron` 头，所以需要 `CRON_SECRET`：

```bash
curl -sS "http://localhost:3000/api/cron/daily?secret=$CRON_SECRET" | cat
```

## 部署到 Vercel（规划流程）

1) 创建 Vercel Project（从 GitHub repo 导入）
2) 配置环境变量（Project → Settings → Environment Variables）
   - `DATABASE_URL`
   - `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL`
   - `RAPIDAPI_KEY`, `RAPIDAPI_HOST`
   - （期号起始日已在代码中写死为 `2025-11-30`，无需环境变量）
   - `CRON_SECRET`（可选：用于你手动触发；Vercel Cron 自带 `x-vercel-cron` 头）
3) 部署成功后，Vercel Cron 会按 `vercel.json` 的计划执行：
   - `0 0 * * *`（UTC 00:00 = 北京时间 08:00）

### “第一次部署自动执行一次”怎么做？

Vercel Cron 本身是**按时间点触发**，不会在部署完成后立刻自动跑一次。你有两个选择：

- **推荐（稳定）**：部署后手动触发一次（只做一次）
  - 访问：`/api/cron/daily?secret=你的CRON_SECRET`
- **可选（不推荐，风险更高）**：把“首次生成”塞进 build 流程（可能导致 build 因外部 API/LLM 波动而失败）
