import "./globals.css";
import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { StoreProvider } from "@/components/Store";

export const metadata: Metadata = {
  title: {
    default: "Prova Jewellers | Hallmark Gold & Diamond Jewellery in Bangladesh",
    template: "%s | Prova Jewellers",
  },
  description:
    "Discover 22K & 21K hallmark certified gold, bridal sets, and natural diamond jewellery with transparent weight & price breakdown at Prova Jewellers.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
