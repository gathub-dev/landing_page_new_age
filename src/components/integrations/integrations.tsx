import { Card, CardHeader } from "@/components/ui/card"
import Image from "next/image"
import { Plus } from "lucide-react"

const INTEGRATIONS = [
  { id: 1, name: "Adorei", image: "/images/adorei.png" },
  { id: 2, name: "Shopify", image: "/images/shopify.png" },
  { id: 3, name: "Vega", image: "/images/vega.png" },
]

export default function Integrations() {
  return (
    <section className="flex flex-col items-start justify-start py-10 bg-brand-gradient-purple">
      <div className="flex flex-row items-center justify-center w-full px-4">
        <div className="flex flex-col items-center justify-center">
          <span className="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">
            Integrações
          </span>
          <h2 className="text-white text-xl sm:text-2xl font-bold text-center mt-1 max-w-xs sm:max-w-md">
            Integrações completas para alavancar seu e-commerce ou infoproduto.
          </h2>
        </div>
      </div>

      <div className="container mx-auto mt-8 sm:mt-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 p-4">
          <div className="flex flex-col items-center justify-center w-full md:w-auto gap-2 sm:gap-3">
            {INTEGRATIONS.map((integration) => (
              <Card
                key={integration.id}
                className="w-full sm:w-72 md:w-80 lg:w-96 h-16 sm:h-18 md:h-20 rounded-2xl border-2 border-white bg-brand-dark-card shadow-md flex items-center justify-center"
              >
                <CardHeader className="flex items-center justify-center p-0">
                  <Image
                    src={integration.image}
                    alt={`Logo ${integration.name}`}
                    width={160}
                    height={40}
                    className="w-28 sm:w-32 md:w-40 h-auto"
                  />
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="flex items-center justify-center my-4 md:my-0">
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-purple text-white">
              <Plus className="w-4 h-4" />
            </div>
          </div>

          <div className="flex items-center justify-center w-full md:w-auto">
            <Card className="w-full sm:w-72 md:w-80 lg:w-96 h-40 sm:h-48 md:h-56 rounded-2xl bg-brand-dark-card flex items-center justify-center border-0">
              <CardHeader className="flex items-center justify-center">
                <p className="text-gray-500 text-sm">Mais integrações em breve</p>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
