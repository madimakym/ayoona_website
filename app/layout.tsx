import "@styles/globals.css";
import { Metadata } from "next";
import clsx from "clsx";
import { Providers } from "./providers";
import { fontSans } from "@config/fonts";
import { NotificationProvider } from "@lib/contexts/notification-context";
import { ModalProvider } from "@lib/contexts/modal-context";
import { CartProvider } from "@lib/contexts/cart-context";
import { getAllCategories } from "@lib/api/categorie-service";
import { UserProvider } from "@lib/contexts/user-context";
import Header from "@components/Header";
import Footer from "@components/Footer";
import "aos/dist/aos.css";

export const metadata: Metadata = {
  title: "Ayoona -  ",
  description: "",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categoriesResponse = await getAllCategories();
  const categories = categoriesResponse.data || [];

  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body className={clsx("text-foreground bg-background font-sans antialiased cz-shortcut-listen=\"true\"", fontSans.variable)}>
        <NotificationProvider>
          <ModalProvider>
            <CartProvider>
              <UserProvider>
                <Providers>
                  <Header initialCategories={categories} />
                  <main>
                    {children}
                  </main>
                  <Footer />
                </Providers>
              </UserProvider>
            </CartProvider>
          </ModalProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
