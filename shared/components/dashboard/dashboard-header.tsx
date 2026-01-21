'use client';
import { useUser } from "@lib/contexts/user-context";

export default function DashboardHeader() {
    const { user } = useUser();
    if (!user) {
        return (
            <div className="flex justify-center items-center h-20">
                <span className="text-gray-500 animate-pulse">Chargement...</span>
            </div>
        );
    }

    return (
        <div className={`${user.role === "customer" ? "bg-primary" : "bg-secondary"} mt-6 py-6 text-left pl-5 rounded-[6px]`}>
            <div className="text-[20px] font-medium text-white">
                {user.role === "customer" ? "Espace client" : "Espace vendeur"}
            </div>
        </div>
    );
}
