"use client"

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ChatSection from "@/components/landing/ChatSection";
import HeroSection from "@/components/landing/HeroSection";
import MarqueeLogos from "@/components/landing/MarqueeLogos";
import { SessionProvider } from "next-auth/react";
export default function Home() {
  return (
    <section>
      <SessionProvider>
        <HeroSection />
        <MarqueeLogos />
        <ChatSection />
      </SessionProvider>
    </section>
  );
}
