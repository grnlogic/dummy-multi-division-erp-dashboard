"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogIn,
  AlertCircle,
  User,
  ArrowRight,
  ShieldCheck,
  Building2,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { authenticateUser, setCurrentUser } from "@/lib/auth";

// Role options for quick login
const ROLE_OPTIONS = [
  {
    username: "superadmin_dummy",
    label: "Super Admin",
    icon: ShieldCheck,
    color: "bg-purple-600 hover:bg-purple-700",
  },
  {
    username: "keuangan_divisi_a",
    label: "Keuangan Divisi A",
    icon: Briefcase,
    color: "bg-blue-600 hover:bg-blue-700",
  },
  {
    username: "produksi_divisi_a",
    label: "Produksi Divisi A",
    icon: Building2,
    color: "bg-green-600 hover:bg-green-700",
  },
  {
    username: "pemasaran",
    label: "Pemasaran",
    icon: Briefcase,
    color: "bg-orange-600 hover:bg-orange-700",
  },
  {
    username: "hrd",
    label: "HRD",
    icon: User,
    color: "bg-teal-600 hover:bg-teal-700",
  },
];

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRoleSelect = async (username: string) => {
    setIsLoading(true);
    setError("");

    try {
      // Auto-login with dummy password (any password works in mock mode)
      const user = await authenticateUser(username, "dummy");

      if (!user) {
        setError("Gagal melakukan login");
        setIsLoading(false);
        return;
      }

      if (user && user.role) {
        if (user.role === "SUPER_ADMIN") {
          router.push("/super-admin/dashboard");
        } else {
          router.push("/division-admin/journal");
        }
      }

      setCurrentUser(user);
    } catch (err) {
      setError("Terjadi kesalahan saat login");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Left Side - Modern Gradient & Branding */}
      <div className="hidden lg:flex lg:w-5/12 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
          <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-blue-600 blur-[80px]"></div>
          <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] rounded-full bg-indigo-600 blur-[80px]"></div>
          <div className="absolute -bottom-[10%] right-[20%] w-[300px] h-[300px] rounded-full bg-teal-500 blur-[60px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/10">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-lg font-semibold tracking-wide text-gray-200">
              PORTFOLIO DEMO
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-teal-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-full shadow-2xl border-4 border-slate-800">
              <Building2 className="h-24 w-24 text-blue-400" />
            </div>
          </div>
          <div className="space-y-4 max-w-sm">
            <h1 className="text-4xl font-bold tracking-tight">PERUSAHAAN</h1>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              Sistem Informasi Akuntansi & Manajemen Terintegrasi
            </p>
          </div>
        </div>

        <div className="relative z-10 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} PERUSAHAAN. All rights reserved.
        </div>
      </div>

      {/* Right Side - Role Selection */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative">
        <div className="w-full max-w-[520px] space-y-8">
          {/* Mobile Logo Only */}
          <div className="lg:hidden text-center mb-8">
            <div className="bg-slate-900 p-6 rounded-full mx-auto w-fit shadow-lg mb-4">
              <Building2 className="h-12 w-12 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              Portfolio Demo
            </h2>
            <p className="text-slate-500">
              Select a role to view the dashboard
            </p>
          </div>

          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Pilih Role
            </h2>
            <p className="text-slate-500 text-lg">
              Klik salah satu role untuk login otomatis ke dashboard.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6">
            {error && (
              <Alert
                variant="destructive"
                className="bg-red-50 border-red-200 text-red-700 mb-6 animate-in fade-in slide-in-from-top-2"
              >
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="font-medium">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <div className="grid gap-3">
              {ROLE_OPTIONS.map((role) => {
                const Icon = role.icon;
                return (
                  <Button
                    key={role.username}
                    onClick={() => handleRoleSelect(role.username)}
                    disabled={isLoading}
                    className={`w-full h-14 ${role.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 font-medium text-base group justify-start`}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="bg-white/20 p-2 rounded-lg">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="flex-1 text-left">{role.label}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Button>
                );
              })}
            </div>

            {isLoading && (
              <div className="flex items-center justify-center gap-2 mt-6 text-slate-600">
                <div className="h-5 w-5 border-2 border-slate-300 border-t-slate-900 rounded-full animate-spin"></div>
                <span>Memproses login...</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-700">Demo Mode:</span>{" "}
              Semua data adalah dummy/mock data untuk tujuan portfolio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
