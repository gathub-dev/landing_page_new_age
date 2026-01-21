import { Card, CardHeader } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const FAQ_ITEMS = [
  {
    id: 1,
    title: "Quais são as taxas da NewAge?",
    description:
      "A NewAge cobra uma taxa de 2% por cada transação. Além disso, a NewAge cobra uma taxa de 2% por cada transação. Além disso, a NewAge cobra uma taxa de 2% por cada transação.",
  },
  {
    id: 2,
    title: "A NewAge atende apenas e-commerces?",
    description:
      "A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces.",
  },
  {
    id: 3,
    title: "Quais meios de pagamento são aceitos?",
    description:
      "A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces.",
  },
  {
    id: 4,
    title: "Quanto tempo demora para o dinheiro ficar disponível?",
    description:
      "A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces. A NewAge atende apenas e-commerces.",
  },
]

export default function Faq() {
  return (
    <section className="flex flex-col items-start justify-start py-10 bg-brand-gradient-vertical">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-10">
          <div className="flex flex-col gap-2 w-full md:w-1/2 order-2 md:order-1">
            <h2 className="text-white text-base sm:text-lg font-bold text-left">
              FAQ - Perguntas Frequentes
            </h2>

            <div className="mt-4 sm:mt-6">
              <Accordion type="single" collapsible className="w-full">
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id.toString()}
                    className="border-b border-white/10"
                  >
                    <AccordionTrigger className="py-4 hover:no-underline">
                      <span className="text-white text-xs sm:text-sm font-bold text-left">
                        {item.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="flex items-center justify-center w-full md:w-1/2 order-1 md:order-2">
            <Card className="w-full sm:w-80 md:w-96 h-48 sm:h-72 md:h-96 rounded-2xl bg-brand-dark-card flex items-end justify-center border-0 relative overflow-hidden">
              <Image
                src="/images/duvidas.png"
                alt="Dúvidas"
                fill
                className="object-cover opacity-80"
                sizes="(max-width: 768px) 100vw, 384px"
              />
              <CardHeader className="flex flex-col items-center justify-end pb-6 sm:pb-8 z-10">
                <Button className="rounded-full bg-brand-gradient border-0 px-4 sm:px-6 py-2 hover:opacity-90 transition-opacity">
                  <span className="text-white text-xs sm:text-sm font-bold">
                    Ainda tem dúvidas?
                  </span>
                </Button>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
