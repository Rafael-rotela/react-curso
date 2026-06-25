import { Produto } from "@/app/tipo";

export default function Card(produto: Produto) {
  return (
    <>
      <div className="h-80 w-2xs mt-2 bg-white rounded shadow-xl">
        <div className="p-6  gap-1">
          <img src={produto.image} className="h-30 justify-self-center " />
          <h1 className="font-bold h-12">{produto.title}</h1>
          <span>{produto.category}</span>
          <span>{produto.price}</span>
          <div className="overflow-scroll scrollbar-none h-20 text-xs ">
            <p>{produto.description}</p>
          </div>
          <button className="bg-blue-500 w-full">Ver mais</button>
        </div>
      </div>
    </>
  );
}
