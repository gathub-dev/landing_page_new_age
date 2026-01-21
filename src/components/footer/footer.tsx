import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"

const MENU_ITEMS = [
  { id: 1, name: "Integrações", href: "#integracoes" },
  { id: 2, name: "Benefícios", href: "#beneficios" },
  { id: 3, name: "Dúvidas", href: "#faq" },
  { id: 4, name: "Condições e Taxas", href: "#taxas" },
  { id: 5, name: "Premiações", href: "#premiacoes" },
]

const TERMS_ITEMS = [
  { id: 1, name: "Política de Conteúdo", href: "/" },
  { id: 2, name: "Política de Cookies", href: "/" },
  { id: 3, name: "Política de prevenção à lavagem de dinheiro", href: "/" },
  { id: 4, name: "Política de Privacidade", href: "/" },
  { id: 5, name: "Política de segurança cibernética e da informação", href: "/" },
  { id: 6, name: "Termos de Uso da plataforma", href: "/" },
]

const HELP_ITEMS = [{ id: 1, name: "Central de ajuda", href: "/" }]

const APP_STORES = [
  { id: 1, name: "App Store", image: "/images/apple.png" },
  { id: 2, name: "Google Play", image: "/images/google.png" },
]

export default function Footer() {
  return (
    <footer className="bg-brand-gradient-purple">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-10">
          <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start">
            <Image
              src="/images/logowhite.png"
              alt="Logo NewAge"
              width={80}
              height={32}
              className="w-16 sm:w-20 h-auto"
            />
            <p className="text-white text-[10px] sm:text-xs font-medium mt-2 max-w-[120px] text-center md:text-left">
              O combustível que o seu negócio precisa para crescer.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2 sm:gap-3">
            <h3 className="text-white text-xs sm:text-sm font-bold mb-2">Menu</h3>
            {MENU_ITEMS.map((item) => (
              <Link
                href={item.href}
                key={item.id}
                className="text-white/80 hover:text-white text-[10px] sm:text-xs transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-start gap-2 sm:gap-3">
            <h3 className="text-white text-xs sm:text-sm font-bold mb-2">Políticas e Termos</h3>
            {TERMS_ITEMS.map((item) => (
              <Link
                href={item.href}
                key={item.id}
                className="text-white/80 hover:text-white text-[10px] sm:text-xs transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-start gap-2 sm:gap-3">
            <h3 className="text-white text-xs sm:text-sm font-bold mb-2">Fale conosco</h3>
            {HELP_ITEMS.map((item) => (
              <Link
                href={item.href}
                key={item.id}
                className="text-white/80 hover:text-white text-[10px] sm:text-xs transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-center md:items-start gap-2 sm:gap-3">
            <h3 className="text-white text-xs sm:text-sm font-bold mb-2">Baixe o app</h3>
            {APP_STORES.map((store) => (
              <a
                key={store.id}
                href="#"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src={store.image}
                  alt={`Baixar na ${store.name}`}
                  width={120}
                  height={36}
                  className="w-24 sm:w-28 h-auto"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="w-full h-px bg-white/30 mt-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 sm:py-8">
          <p className="text-white text-[10px] sm:text-xs font-medium">
            &copy; 2025 - Todos os direitos reservados
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-white/80 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
