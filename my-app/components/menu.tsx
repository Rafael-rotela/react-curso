export default function SideBar() {
  return (
    <>
      <aside className="flex flex-col h-screen w-64 bg-blue-700">
        <h1 className="text-white font-bold m-3">Menu</h1>
        <div className="flex flex-col items-center">
            <button className="w-20 h-2 m-4  text-white">Início</button>
            <button className="w-20 h-2 m-4  text-white">Usuário</button>
            <button className="w-20 h-2 m-4  text-white">Sair</button>
        </div>

      </aside>
    </>
  );
}
