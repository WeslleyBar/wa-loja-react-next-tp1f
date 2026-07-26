export interface ProductPhoto {
  titulo: string;
  src: string;
}

export interface Product {
  id: string;
  nome: string;
  preco: number;
  descricao: string;
  vendido?: boolean;
  usuario_id?: string;
  fotos: ProductPhoto[];
}