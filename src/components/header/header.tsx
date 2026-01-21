import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function Header() {
  return (
    <header className="flex items-center justify-between w-full h-[72px] sm:h-[92px] px-4 sm:px-5 bg-transparent backdrop-blur-sm border border-white/[0.14] shadow-[0px_4px_13.9px_rgba(255,255,255,0.06)] rounded-full">
      <Image
        src="/images/logowhite.png"
        alt="Logo NewAge"
        width={160}
        height={40}
        className="w-20 sm:w-28 md:w-40 h-auto"
      />

      <div className="flex flex-row items-center gap-2">
        <Button
          asChild
          variant="outline"
          className="bg-transparent border-brand-purple shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-full text-white text-xs sm:text-sm px-3 sm:px-4 hover:bg-brand-purple/20"
        >
          <Link href="https://app.newagepag.com.br/sign-in">Entrar</Link>
        </Button>

        <Button
          asChild
          className="bg-brand-gradient shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-full text-white text-xs sm:text-sm px-3 sm:px-4 hover:opacity-90 transition-opacity hidden sm:flex"
        >
          <Link href="https://app.newagepag.com.br/sign-in" className="flex items-center gap-2">
            Criar conta
            <ChevronRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </header>
  )
}
