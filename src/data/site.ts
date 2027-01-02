export const site = {
  nome: "Meralto",
  slogan: "Building a secure future.",
  email: "contato@meralto.com.br",
} as const;

export interface ItemNavegacao {
  rotulo: string;
  href: string;
}

// O serviço aparece pelo nome enquanto for o único. Com um segundo, este item
// vira "Serviços" e aponta para /servicos.
export const navegacao: ItemNavegacao[] = [
  {
    rotulo: "Auditoria de Identidade",
    href: "/servicos/auditoria-de-identidade",
  },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Contato", href: "/contato" },
];
