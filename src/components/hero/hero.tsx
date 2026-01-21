import { ChevronRight } from "lucide-react"
import Image from "next/image"
import List from "../list/list"
import Header from "../header/header"

export default function Hero() {
  return (
    <section className="relative overflow-hidden flex flex-col bg-cover bg-center bg-no-repeat">
      <Image
        src="/images/background.png"
        alt="Background hero"
        fill
        priority
        className="object-cover -z-10"
        sizes="100vw"
      />

      <div className="flex flex-row items-start justify-between w-full container mx-auto mt-8 mb-1 px-4">
        <Header />
      </div>

      <div className="flex flex-col md:flex-row items-start justify-between w-full container mx-auto">
        <div className="flex flex-col items-start text-left p-4">
          <article>
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white max-w-[280px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px]">
              Pague menos, receba mais rápido! O gateway mais completo para e-commerces e infoprodutores.
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-4 max-w-[280px] sm:max-w-[400px] md:max-w-[500px]">
              Taxas imbatíveis, saques instantâneos e o controle total do seu dinheiro. Transforme sua experiência de pagamentos com a solução mais eficiente do mercado.
            </p>

            <div className="flex items-center justify-start gap-2 mt-6">
              <a
                href="https://app.newagepag.com.br/sign-in"
                className="bg-brand-gradient shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-full px-6 py-3 text-white items-center justify-center gap-2 hidden sm:flex hover:opacity-90 transition-opacity"
              >
                Criar conta
                <ChevronRight className="w-4 h-4 ml-2" />
              </a>
            </div>
            <div className="mt-8" />
          </article>
        </div>

        <div className="relative w-full md:w-auto flex justify-center md:justify-end">
          <Image
            src="/images/phone.png"
            alt="App NewAge no celular"
            width={400}
            height={600}
            className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-auto translate-x-10 md:translate-x-0"
            priority
          />
        </div>
      </div>

      <List />
    </section>
  )
}
