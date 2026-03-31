import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

type AssistantEnv = {
  apiKey: string;
  baseUrl: string;
  chatPath: string;
  model: string;
};

function formatProxyError(e: unknown) {
  const err = e as any;
  const msg = err?.message ?? String(e);
  const causeCode = err?.cause?.code ? ` code=${String(err.cause.code)}` : "";
  const causeMsg = err?.cause?.message
    ? ` cause=${String(err.cause.message)}`
    : "";
  return `${msg}${causeCode}${causeMsg}`;
}

function parseEnvFile(filePath: string) {
  if (!existsSync(filePath)) return {};
  const raw = readFileSync(filePath, "utf8");
  const map: Record<string, string> = {};
  raw.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const idx = trimmed.indexOf("=");
    if (idx <= 0) return;
    const key = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, "");
    map[key] = value;
  });
  return map;
}

function getAssistantEnv(): AssistantEnv {
  const root = process.cwd();
  const customEnv = parseEnvFile(resolve(root, "apikey.env.local"));
  const localEnv = parseEnvFile(resolve(root, ".env.local"));
  const merged = { ...localEnv, ...customEnv };

  return {
    apiKey: process.env.DASHSCOPE_API_KEY ?? merged.DASHSCOPE_API_KEY ?? "",
    baseUrl:
      process.env.DASHSCOPE_BASE_URL ??
      merged.DASHSCOPE_BASE_URL ??
      "https://dashscope.aliyuncs.com/compatible-mode/v1",
    chatPath:
      process.env.DASHSCOPE_CHAT_COMPLETIONS_PATH ??
      merged.DASHSCOPE_CHAT_COMPLETIONS_PATH ??
      "/chat/completions",
    model: process.env.DASHSCOPE_MODEL ?? merged.DASHSCOPE_MODEL ?? "qwen-plus"
  };
}

export default defineConfig({
  plugins: [
    vue(),
    {
      name: "assistant-dashscope-proxy",
      configureServer(server) {
        // 仅开发环境启用：把大模型请求放到服务端，避免泄露 API Key
        server.middlewares.use("/api/assistant", async (req, res, next) => {
          if (req.method !== "POST") {
            next();
            return;
          }

          try {
            const assistantEnv = getAssistantEnv();
            const apiKey = assistantEnv.apiKey;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  error:
                    "DASHSCOPE_API_KEY 未配置。请在服务端环境变量中设置后再使用智能问答。"
                })
              );
              return;
            }

            const baseUrl = assistantEnv.baseUrl;
            const chatPath = assistantEnv.chatPath;
            const model = assistantEnv.model;

            const raw = await new Promise<string>((resolve, reject) => {
              let data = "";
              req.on("data", (chunk) => {
                data += chunk;
              });
              req.on("end", () => resolve(data));
              req.on("error", reject);
            });

            const payload = raw ? JSON.parse(raw) : {};
            const question: string = payload.question ?? "";
            const fullContext: string = String(payload.fullContext ?? "");

            const messages = [
              {
                role: "system",
                content: "请基于提供的资料回答用户问题。"
              },
              {
                role: "user",
                content: `用户问题：${question}\n\n资料来源（@referenceresume.md 全文）：\n${fullContext}`
              }
            ];

            const url = `${baseUrl}${chatPath}`;

            const lmResp = await fetch(url, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
              },
              body: JSON.stringify({
                model,
                messages,
                temperature: 0.3,
                max_tokens: 2048,
                stream: false
              })
            });

            if (!lmResp.ok) {
              const errText = await lmResp.text();
              res.statusCode = 502;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  error: `DashScope请求失败(${lmResp.status})`,
                  detail: errText
                })
              );
              return;
            }

            const data = await lmResp.json();
            const text =
              data?.choices?.[0]?.message?.content ??
              data?.output?.choices?.[0]?.text ??
              "";

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ text }));
          } catch (e: any) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                error: formatProxyError(e)
              })
            );
          }
        });
      }
      ,
      configurePreviewServer(server) {
        // 让 `vite preview` 也具备同样的代理能力（本地验证用）
        server.middlewares.use("/api/assistant", async (req, res, next) => {
          if (req.method !== "POST") {
            next();
            return;
          }

          try {
            const assistantEnv = getAssistantEnv();
            const apiKey = assistantEnv.apiKey;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  error:
                    "DASHSCOPE_API_KEY 未配置。请在服务端环境变量中设置后再使用智能问答。"
                })
              );
              return;
            }

            const baseUrl = assistantEnv.baseUrl;
            const chatPath = assistantEnv.chatPath;
            const model = assistantEnv.model;

            const raw = await new Promise<string>((resolve, reject) => {
              let data = "";
              req.on("data", (chunk) => {
                data += chunk;
              });
              req.on("end", () => resolve(data));
              req.on("error", reject);
            });

            const payload = raw ? JSON.parse(raw) : {};
            const question: string = payload.question ?? "";
            const fullContext: string = String(payload.fullContext ?? "");

            const messages = [
              {
                role: "system",
                content: "请基于提供的资料回答用户问题。"
              },
              {
                role: "user",
                content: `用户问题：${question}\n\n资料来源（@referenceresume.md 全文）：\n${fullContext}`
              }
            ];

            const url = `${baseUrl}${chatPath}`;

            const lmResp = await fetch(url, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
              },
              body: JSON.stringify({
                model,
                messages,
                temperature: 0.3,
                max_tokens: 2048,
                stream: false
              })
            });

            if (!lmResp.ok) {
              const errText = await lmResp.text();
              res.statusCode = 502;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  error: `DashScope请求失败(${lmResp.status})`,
                  detail: errText
                })
              );
              return;
            }

            const data = await lmResp.json();
            const text =
              data?.choices?.[0]?.message?.content ??
              data?.output?.choices?.[0]?.text ??
              "";

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ text }));
          } catch (e: any) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                error: formatProxyError(e)
              })
            );
          }
        });
      }
    }
  ],
  build: {
    target: "es2020"
  }
});
