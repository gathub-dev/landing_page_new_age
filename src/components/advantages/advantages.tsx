"use client"

import Autoplay from "embla-carousel-autoplay"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

const ADVANTAGES_PRIMARY = [
  {
    id: 1,
    title: "Taxas Mais Competitivas",
    description: "Pague menos e maximize seus lucros.",
    image: "/images/taxas.png",
  },
  {
    id: 2,
    title: "Checkout Otimizado",
    description: "Experiência de compra aprimorada para aumentar vendas.",
    image: "/images/checkout.png",
  },
  {
    id: 3,
    title: "E-commerce & Infoprodutos",
    description: "Plataforma robusta que atende lojas virtuais e produtores digitais.",
    image: "/images/ecommerce.png",
  },
  {
    id: 4,
    title: "Suporte 24h",
    description: "Atendimento especializado a qualquer hora do dia.",
    image: "/images/suporte.png",
  },
  {
    id: 5,
    title: "Multi-Adquirência",
    description: "Escolha as melhores adquirentes para suas transações.",
    image: "/images/multi.png",
  },
  {
    id: 6,
    title: "Segurança e Estabilidade",
    description: "Infraestrutura confiável para operações seguras.",
    image: "/images/seguranca.png",
  },
]

const ADVANTAGES_SECONDARY = [
  {
    id: 7,
    title: "Saques Instantâneos e Ilimitados",
    description: "PIX com liquidação D+0 e Cartão de Crédito com D+2.",
    image: "/images/saque.png",
  },
  {
    id: 8,
    title: "Split de Pagamento Inteligente",
    description: "Divida comissões automaticamente entre afiliados e coprodutores.",
    image: "/images/split.png",
  },
  {
    id: 9,
    title: "Recorrência e Assinaturas",
    description: "Ferramenta ideal para monetização previsível e escalável.",
    image: "/images/recorrencia.png",
  },
  {
    id: 10,
    title: "Link de Crédito",
    description: "Ferramenta ideal para monetização previsível e escalável.",
    image: "/images/card.png",
  },
]

function AdvantageIcon() {
  return (
    <div className="relative w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-brand-purple/20 border border-brand-purple rounded-full shadow-md flex items-center justify-center ml-2 mt-2">
      <Image
        src="/images/idea.svg"
        alt=""
        width={20}
        height={20}
        className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
      />
    </div>
  )
}

export default function Advantages() {
  return (
    <section className="flex flex-col items-start justify-start py-10 bg-brand-gradient-vertical">
      <div className="flex flex-row items-center justify-center w-full">
        <div className="flex flex-col items-center justify-center px-4">
          <span className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">
            Benefícios
          </span>
          <h2 className="text-white text-xl sm:text-2xl font-bold mt-1">
            Vantagens da NewAge
          </h2>
        </div>
      </div>

      <div className="container mx-auto mt-8 sm:mt-10">
        <Carousel
          opts={{
            loop: true,
            align: "start",
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnMouseEnter: true,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent>
            {ADVANTAGES_PRIMARY.map((advantage) => (
              <CarouselItem
                key={advantage.id}
                className="flex flex-col items-center justify-center basis-1/2 sm:basis-1/3 md:basis-1/3 lg:basis-1/4"
              >
                <Card className="w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-52 lg:w-64 lg:h-56 bg-brand-dark-card rounded-2xl border border-white/20 shadow-md">
                  <AdvantageIcon />
                  <CardHeader className="flex flex-col items-center justify-center -mt-6 sm:-mt-8">
                    <Image
                      src={advantage.image}
                      alt={advantage.title}
                      width={80}
                      height={80}
                      className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-2"
                    />
                    <CardTitle className="text-white text-[10px] sm:text-xs md:text-sm font-bold text-center leading-tight">
                      {advantage.title}
                    </CardTitle>
                    <CardDescription className="text-gray-400 text-[8px] sm:text-[9px] md:text-[10px] text-center leading-tight mt-1">
                      {advantage.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="container mx-auto mt-8 sm:mt-10">
        <Carousel
          opts={{
            loop: true,
            align: "start",
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnMouseEnter: true,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent>
            {ADVANTAGES_SECONDARY.map((advantage) => (
              <CarouselItem
                key={advantage.id}
                className="flex flex-col items-center justify-center basis-1/2 sm:basis-1/2 md:basis-1/3"
              >
                <Card className="w-36 h-32 sm:w-56 sm:h-36 md:w-72 md:h-40 lg:w-96 lg:h-44 bg-brand-dark-card rounded-2xl border border-white/20 shadow-md">
                  <AdvantageIcon />
                  <CardHeader className="flex flex-row items-center justify-between -mt-2 sm:-mt-3 gap-2">
                    <div className="flex flex-col items-start flex-1">
                      <CardTitle className="text-white text-[9px] sm:text-xs md:text-sm font-bold text-left leading-tight">
                        {advantage.title}
                      </CardTitle>
                      <CardDescription className="text-gray-400 text-[7px] sm:text-[9px] md:text-[10px] text-left leading-tight mt-1">
                        {advantage.description}
                      </CardDescription>
                    </div>
                    <Image
                      src={advantage.image}
                      alt={advantage.title}
                      width={80}
                      height={80}
                      className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex-shrink-0"
                    />
                  </CardHeader>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
