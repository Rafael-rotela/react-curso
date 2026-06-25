import { ButtonTypes } from "@/app/tipo";

export default function Button({titulo, subTitulo, classname, tipo, funcao } : ButtonTypes){
    let html  
    switch (tipo) {
        case 'primario':
            html = <button onClick={funcao} className='bg-blue-500 rounded'>{titulo} </button>
            break;
        case 'secundario':
            html = <button onClick={funcao} className='bg-gray-500 rounded'>{titulo} </button>
           break;
        case 'sucesso':
            html = <button onClick={funcao} className='bg-green-500 rounded'>{titulo} </button>
           break;
        case 'secundario':
            html = <button onClick={funcao} className='bg-red-500 rounded'>{titulo} </button>
           break;
        default:
            break;
    }


    return(
        <>
            {html}
        </>
    );
}