"use client";

import * as React from "react";
import { HeroUIProvider } from "@heroui/system";
import { useRouter } from "next/navigation";
import { ToastProvider } from "@heroui/toast";
import { Provider } from "react-redux";
import { store } from "@lib/store/store";
import AOS from "aos";

export interface ProvidersProps {
  children: React.ReactNode;
}

declare module "@react-types/shared" {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>["push"]>[1]
    >;
  }
}

export function Providers({ children }: ProvidersProps) {
  const router = useRouter();

  React.useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <HeroUIProvider navigate={router.push}>
      <Provider store={store}>
        <ToastProvider placement={"top-right"} toastOffset={4} />
        {children}
      </Provider>
    </HeroUIProvider>
  );
}