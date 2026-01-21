import Hero from "@/components/hero/hero";
import Advantages from "@/components/advantages/advantages";
import Integrations from "@/components/integrations/integrations";
import Downloads from "@/components/downloads/downloads";
import Awards from "@/components/award/award";
import Faq from "@/components/faq/faq";
import Footer from "@/components/footer/footer";
export default function Home() {
  return (
    <main>
      <Hero />
      <Advantages />
      <Integrations />
      <Downloads />
      <Awards />
      <Faq />
      <Footer />
    </main>
  );
}
