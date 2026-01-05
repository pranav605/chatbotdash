// app/root-client.tsx  (Client Component)
"use client";

import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { AuthProvider } from "@/context/auth-context";
import { usePathname } from "next/navigation";

export function RootClient({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    // Only render after client mounts
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    // Pages that should NOT show the sidebar
    const noSidebar = ["/login", "/register"];
    const showSidebar = !noSidebar.includes(pathname);

    return (
        <AuthProvider>
            {showSidebar ? (
                <SidebarProvider>
                    <AppSidebar />
                    <main className="flex-1 min-h-screen">
                        <SidebarTrigger />
                        {children}
                    </main>
                </SidebarProvider>
            ) : (
                <main className="min-h-screen">{children}</main>
            )}
        </AuthProvider>
    );
}
