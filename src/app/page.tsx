import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { NoteShowcase } from "@/components/sections/NoteShowcase";
import { StickyLineBar } from "@/components/StickyLineBar";
import { getAllNotes, showDrafts } from "@/lib/note";
import { AudienceProvider } from "@/components/audience/AudienceContext";
import { AudienceTabs } from "@/components/sections/AudienceTabs";
import { Katariai } from "@/components/sections/katariai/Katariai";
import { HOME_META } from "@/lib/katariai";

const Pain = dynamic(() => import("@/components/sections/Pain").then((m) => ({ default: m.Pain })));
const BeforeAfter = dynamic(() => import("@/components/sections/BeforeAfter").then((m) => ({ default: m.BeforeAfter })));
const USP = dynamic(() => import("@/components/sections/USP").then((m) => ({ default: m.USP })));
const StepMethod = dynamic(() => import("@/components/sections/StepMethod").then((m) => ({ default: m.StepMethod })));
const Why = dynamic(() => import("@/components/sections/Why").then((m) => ({ default: m.Why })));
const Profile = dynamic(() => import("@/components/sections/Profile").then((m) => ({ default: m.Profile })));
const WhyStory = dynamic(() => import("@/components/sections/WhyStory").then((m) => ({ default: m.WhyStory })));
const Services = dynamic(() => import("@/components/sections/Services").then((m) => ({ default: m.Services })));
const CTASection = dynamic(() => import("@/components/sections/CTASection").then((m) => ({ default: m.CTASection })));
const Footer = dynamic(() => import("@/components/sections/Footer").then((m) => ({ default: m.Footer })));

// トップの題名・説明・SNS のカード。最初に開くタブ（カタリアイ）に合わせる
export const metadata: Metadata = {
  title: HOME_META.title,
  description: HOME_META.description,
  openGraph: {
    title: HOME_META.ogTitle,
    description: HOME_META.ogDescription,
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: HOME_META.ogTitle, description: HOME_META.ogDescription },
};

export default function Home() {
  const notes = getAllNotes({ includeDrafts: showDrafts() });
  return (
    <AudienceProvider>
      <Navbar />
      <main>
        {/* ページの一番上のタブで、会社向け・個人向け（カタリアイ）の中身を切り替える */}
        <AudienceTabs
          business={
            <>
              <Hero />
              <Pain />
              <BeforeAfter />
              <USP />
              <StepMethod />
              <Why />
              <NoteShowcase notes={notes} />
              <Profile />
              <WhyStory />
              <Services />
              <CTASection />
            </>
          }
          katariai={<Katariai />}
        />
      </main>
      <Footer />
      <StickyLineBar />
    </AudienceProvider>
  );
}
