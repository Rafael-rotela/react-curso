import {  usuario } from "@/app/tipo";

export default function Usuario(usuario : usuario){
    return(
        <>
            <h1>{usuario.userId}</h1>
            <h1>{usuario.id}</h1>
            <h1>{usuario.title}</h1>
            <h1>{usuario.completed ? "Completo":"Incompleto"}</h1>
        </>
    );
}