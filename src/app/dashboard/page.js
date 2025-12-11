"use client";
import { useEffect } from "react";
import { getUser } from "../../services/AuthService";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user || user.role !== "admin") {
      router.push("/login");
    }
  }, []);

  return <h1 className="text-center text-2xl mt-10">Dashboard Admin</h1>;
}

