import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import Image from "next/image"

const APP_STORES = [
  { id: 1, name: "App Store", image: "/images/apple.png" },
  { id: 2, name: "Google Play", image: "/images/google.png" },
]

const FEATURES = [
  { id: 1, title: "Saque Rápido" },
  { id: 2, title: "Aprovação Instantânea" },
  { id: 3, title: "Solicitação Rápida" },
  { id: 4, title: "Resultados Rápidos" },
  { id: 5, title: "Recompensas" },
  { id: 6, title: "Afiliados" },
]

export default function Downloads() {
  return (
    <section className="flex flex-col items-start justify-start py-10 bg-brand-gradient-vertical">
      <div className="container mx-auto px-4">
        <Card className="w-full rounded-2xl bg-brand-dark-card border-gray-600 overflow-hidden">
          <CardContent className="flex flex-col lg:flex-row justify-between p-4 sm:p-6 md:p-8 gap-6">
            <div className="flex flex-col flex-1">
              <CardTitle className="text-gray-300 text-xs sm:text-sm font-bold uppercase tracking-wider">
                Baixe Agora
              </CardTitle>
              <CardDescription className="text-white text-lg sm:text-xl md:text-2xl font-normal mt-1">
                Seu negócio na palma da sua mão
              </CardDescription>

              <div className="flex flex-wrap gap-2 sm:gap-3 mt-6 sm:mt-8">
                {FEATURES.slice(0, 3).map((feature) => (
                  <span
                    key={feature.id}
                    className="text-gray-300 text-[10px] sm:text-xs md:text-sm font-bold text-center border-2 border-white rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
                  >
                    {feature.title}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 sm:mt-3 mb-6 sm:mb-8">
                {FEATURES.slice(3, 6).map((feature) => (
                  <span
                    key={feature.id}
                    className="text-gray-300 text-[10px] sm:text-xs md:text-sm font-bold text-center border-2 border-white rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
                  >
                    {feature.title}
                  </span>
                ))}
              </div>

              <div className="flex flex-row gap-3 sm:gap-4">
                {APP_STORES.map((store) => (
                  <a key={store.id} href="#" className="hover:opacity-80 transition-opacity">
                    <Image
                      src={store.image}
                      alt={`Baixar na ${store.name}`}
                      width={130}
                      height={40}
                      className="w-24 sm:w-28 md:w-32 h-auto"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end relative">
              <Image
                src="/images/iphone.png"
                alt="App NewAge no iPhone"
                width={450}
                height={500}
                className="w-48 sm:w-64 md:w-80 lg:w-96 h-auto lg:-mt-16 lg:-mb-8"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
