 function Contador(){
    const [numero, SetNumero] = useState(0);
    
    return(
      <div className="flex flex-col gap-1.5 items-center">
        <h1>Numero: {numero}</h1>
        <button onClick={() =>{SetNumero(numero + 1)}} className="border-black border-2 rounded p-1 bg-green-700">adicionar</button>
        <button onClick={() =>{SetNumero(numero <= 0? 0 : numero - 1)}} className="border-black border-2 rounded p-1 bg-red-700">subtrair</button>
      </div>
    );
  }

  function MostrarSumir(){
    const[mostra,SetMostra] = useState(true);
    return(
      <>
      <div className="flex flex-col items-center">
        <input type="text" className={mostra == true?"":'hidden'} placeholder="Digite um paragrafo" />
        <button onClick={() =>{SetMostra(!mostra)}}>sumir/aparecer</button>
      </div>
      </>
    );
  };

  function CampoNome()
  {
    const [nome,SetNome] = useState("")
    return(
      <>
        <input type="text" onChange={(e) => SetNome(e.target.value)} placeholder="Digite seu nome"/>
        <p>Olá,{nome}</p>
      </>
    );
  }

  function ListaDeTarefas(){
    const [lista,setLista] = useState<string[]>([]);
    const [nome, setNome] = useState("");  
    
    function addLista(){
      setLista([...lista, nome])
    }


    return(
      <>
      <input type="text" onChange={(e) => useState(e.target.value)} />
      <button onClick={addLista}>Adicionar</button> 
      {lista.map((item, indice) =>(
        <div key={indice}>
          <h1>{item}</h1>
        </div>
      ))} 
      </>
    );
  }