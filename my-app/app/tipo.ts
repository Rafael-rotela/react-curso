export type ButtonTypes = {
  titulo: string;
  subTitulo?: string;
  classname?: string;
  tipo: "primario" | "secundario" | "sucesso" | "perigo";
  funcao: () => void;
};

export type HeaderTypes = {
  titulo: string;
  cor: "primaria" | "secundaria";
};

export type CardTypes = {
  classname: string;
  titulo: string;
  texto: string;
};

export type FooterTypes = {
  classname: string;
};

export type usuario = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type Produto = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};
