import Image from "next/image"

const LIST_ITEMS = [
  { id: 1, title: "Taxas imbatíveis" },
  { id: 2, title: "Saques instantâneos" },
  { id: 3, title: "Controle total" },
  { id: 4, title: "Suporte excepcional" },
]

export default function List() {
  return (
    <section className="overflow-hidden -mx-4">
      <ul className="flex items-center justify-around w-[105%] h-14 sm:h-16 px-5 bg-black/35 border border-white/[0.14] shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.04)] rotate-[9deg] -translate-x-2 -translate-y-2 list-none">
        {LIST_ITEMS.map((item) => (
          <li key={item.id} className="mx-4 sm:mx-5 whitespace-nowrap">
            <h3 className="flex items-center text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-white [text-shadow:0px_4px_4px_rgba(0,0,0,0.25)]">
              <Image
                src="/images/estrelinha.png"
                alt=""
                width={20}
                height={20}
                className="mr-2 w-4 h-4 sm:w-5 sm:h-5"
              />
              {item.title}
            </h3>
          </li>
        ))}
      </ul>
    </section>
  )
}
