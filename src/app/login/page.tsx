"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

interface LoginForm { email: string; password: string; }

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  function onSubmit(data: LoginForm): void { console.log("Login:", data); router.push("/"); }
  return <div className="auth-card card shadow-sm mx-auto"><div className="card-body p-4"><h1 className="h3 mb-4">Entrar</h1><form onSubmit={handleSubmit(onSubmit)} noValidate><div className="mb-3"><label className="form-label" htmlFor="email">E-mail</label><input id="email" type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} {...register("email", { required: "Informe o e-mail" })}/><span className="invalid-feedback">{errors.email?.message}</span></div><div className="mb-3"><label className="form-label" htmlFor="password">Senha</label><input id="password" type="password" className={`form-control ${errors.password ? "is-invalid" : ""}`} {...register("password", { required: "Informe a senha", minLength: { value: 6, message: "A senha deve ter no mínimo 6 caracteres" } })}/><span className="invalid-feedback">{errors.password?.message}</span></div><button className="btn btn-primary w-100" type="submit">Entrar</button></form><p className="mt-3 mb-0">Não tem conta? <Link href="/register">Cadastre-se</Link></p></div></div>;
}
