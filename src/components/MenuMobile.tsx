import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { ItemNavegacao } from "@/data/site";

interface Props {
  itens: ItemNavegacao[];
  atual: string;
  email: string;
}

export function MenuMobile({ itens, atual, email }: Props) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>
        Menu
      </SheetTrigger>
      <SheetContent>
        <div className="conteudo">
          <div className="flex min-h-20 items-center justify-between border-b">
            <SheetTitle className="text-apoio font-medium">Menu</SheetTitle>
            <SheetClose render={<Button variant="outline" size="sm" />}>
              Fechar
            </SheetClose>
          </div>
        </div>
        <nav aria-label="Principal" className="conteudo grow py-6">
          <ul>
            {[{ rotulo: "Início", href: "/" }, ...itens].map((item) => (
              <li key={item.href} className="border-b">
                <a
                  href={item.href}
                  aria-current={item.href === atual ? "page" : undefined}
                  className="link-navegacao w-full py-4 text-destaque"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="conteudo pb-8">
          <a href={`mailto:${email}`} className="link-navegacao text-corpo">
            {email}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
