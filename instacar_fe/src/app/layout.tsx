import type { Metadata } from "next";
import "./globals.css";
import { RootLayout } from "@/components/RootLayout";
import { GlobalProvider } from "@/lib/contexts/GlobalContext";
import SessionWrapper from "@/components/SessionWrapper";
export const metadata: Metadata = {
  title: {
    template: "%s - Instacars",
    default: "Cars on Demand",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='h-full w-full text-base antialiased'>
      <head>
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <link rel='icon' href='/favicon.ico' sizes='any' />
      </head>
      <body className='flex min-h-full flex-col bg-body-gradient text-white' style={{ backgroundAttachment: "fixed" }}>
        <GlobalProvider>
          <RootLayout>
            <SessionWrapper>
              {children}
              <div id='modal-root' />
            </SessionWrapper>
          </RootLayout>
        </GlobalProvider>
      </body>
    </html>
  );
}
