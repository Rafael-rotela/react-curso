import { FooterTypes } from "@/app/tipo";

export default function Footer(Values : FooterTypes){
    return(
        <footer className={Values.classname}><p>&copy; minhaEmpresa - Todos os direitos reservados</p></footer>
    );   
}