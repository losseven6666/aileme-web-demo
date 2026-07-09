import { Github, Mail, ShieldCheck } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const navigate = useNavigate();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    window.localStorage.setItem("aileme-auth", "demo-user");
    navigate("/studio");
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-visual">
          <Link to="/" className="auth-back">返回首页</Link>
          <div>
            <h1>让 AI 短剧作品被看见</h1>
            <p>上传作品、管理主页、接收合作邀约，建立你的 AI 影视创作者档案。</p>
          </div>
        </div>
        <div className="auth-form-wrap">
          <BrandLogo />
          <div>
            <h2>{mode === "login" ? "欢迎回来" : "创建创作者账号"}</h2>
            <p>{mode === "login" ? "登录后管理作品与合作需求。" : "注册后即可进入创作者后台。"}</p>
          </div>
          <div className="auth-socials">
            <button><Github size={17} /> GitHub 登录</button>
            <button><Mail size={17} /> 邮箱魔法链接</button>
          </div>
          <div className="auth-divider"><span>Or</span></div>
          <form onSubmit={submit} className="auth-form">
            {mode === "register" && <label>创作者昵称<input placeholder="例如：Losseven" /></label>}
            <label>邮箱<input type="email" placeholder="creator@aileme.ai" /></label>
            <label>密码<input type="password" placeholder="请输入密码" /></label>
            <button type="submit">{mode === "login" ? "登录" : "注册并进入后台"}</button>
          </form>
          <div className="auth-switch">
            <span>{mode === "login" ? "还没有账号？" : "已有账号？"}</span>
            <button onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "立即注册" : "去登录"}</button>
          </div>
          <p className="auth-powered"><ShieldCheck size={14} /> Demo 登录，不会真实提交密码</p>
        </div>
      </section>
    </main>
  );
}
