"use client";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { AluminumSeries } from "@/components/site/AluminumSeries";
import { GlassGallery } from "@/components/site/GlassGallery";
import { GlassComparator } from "@/components/site/GlassComparator";
import { ColorPreview } from "@/components/site/ColorPreview";
import { ComparativaMarcas } from "@/components/site/ComparativaMarcas";
import { QuizRecomendador } from "@/components/site/QuizRecomendador";
import { ConfiguradorMampara } from "@/components/site/ConfiguradorMampara";
import { RealidadAumentada } from "@/components/site/RealidadAumentada";
import { Gallery } from "@/components/site/Gallery";
import { Process } from "@/components/site/Process";
import { B2BSection } from "@/components/site/B2BSection";
import { About } from "@/components/site/About";
import { CorporateClients } from "@/components/site/CorporateClients";
import { TiendaOnline } from "@/components/site/TiendaOnline";
import { Testimonials } from "@/components/site/Testimonials";
import { BlogSection } from "@/components/site/BlogSection";
import { Glosario } from "@/components/site/Glosario";
import { PDFDownload, WhatsAppTemplates } from "@/components/site/PDFDownload";
import { ZonesSection } from "@/components/site/ZonesSection";
import { MapSection } from "@/components/site/MapSection";
import { Agendamiento } from "@/components/site/Agendamiento";
import { PaymentsSection } from "@/components/site/PaymentsSection";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { LiveChat } from "@/components/site/LiveChat";
import { StickyCTA } from "@/components/site/StickyCTA";
import { PanelAdmin } from "@/components/site/PanelAdmin";
import { Inventario } from "@/components/site/Inventario";
import { CalculadoraCortes } from "@/components/site/CalculadoraCortes";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <AluminumSeries />
        <GlassGallery />
        <GlassComparator />
        <ColorPreview />
        <ComparativaMarcas />
        <QuizRecomendador />
        <ConfiguradorMampara />
        <RealidadAumentada />
        <Gallery />
        <Process />
        <B2BSection />
        <About />
        <CorporateClients />
        <TiendaOnline />
        <Inventario />
        <Testimonials />
        <BlogSection />
        <Glosario />
        <PDFDownload />
        <WhatsAppTemplates />
        <ZonesSection />
        <MapSection />
        <Agendamiento />
        <PaymentsSection />
        <CalculadoraCortes />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <LiveChat />
      <StickyCTA />
      <PanelAdmin />
    </div>
  );
}
