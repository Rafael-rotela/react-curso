import { HeaderTypes } from "@/app/tipo";

export default function Header( Values : HeaderTypes){
    let html
 
    switch (Values.cor) {
        case 'primaria':
            html = <div className="bg-blue-700 flex items-center justify-center h-10 text-white"><h1>{Values.titulo}</h1></div>
            break;
    
        case 'secundaria':
            html = <div className="bg-yellow-200 flex items-center justify-center h-10 text-white"><h1>{Values.titulo}</h1></div>
            break;
    }
    
    return(
        <>
        {html}
        </>
    );
}