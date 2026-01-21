import Image from "next/image"

const AWARDS = [
  { id: 1, name: "2 Milhões", image: "/images/doismilhao.png" },
  { id: 2, name: "5 Milhões", image: "/images/cincomilhao.png" },
  { id: 3, name: "10 Milhões", image: "/images/dezmilhao.png" },
  { id: 4, name: "20 Milhões", image: "/images/vintemilhao.png" },
]

export default function Award() {
  return (
    <section className="relative flex flex-col items-center justify-start py-8 sm:py-10 bg-black bg-cover bg-center">
      <Image
        src="/images/bg.png"
        alt=""
        fill
        className="object-cover -z-10"
        sizes="100vw"
      />

      <div className="flex flex-col items-center justify-center w-full px-4">
        <h2 className="text-white text-lg sm:text-xl md:text-2xl font-bold text-center max-w-xs sm:max-w-md">
          Premiações que reconhecem as metas atingidas
        </h2>
      </div>

      <div className="container mx-auto mt-6 sm:mt-10">
        <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 p-4 flex-wrap">
          {AWARDS.map((award) => (
            <Image
              key={award.id}
              src={award.image}
              alt={`Premiação ${award.name}`}
              width={120}
              height={120}
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
