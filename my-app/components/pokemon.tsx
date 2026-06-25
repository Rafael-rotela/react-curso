"use client"

import { useState } from "react";

export default function Pokemon(){
    const [nomePokemon, setNomePokemon] = useState("")
    const [pokemon, setPokemon] = useState(null)

    async function buscarPokemon(){
        const dados = await fetch(`https://pokeapi.co/api/v2/pokemon/${nomePokemon}`)
        const resposta = await dados.json()
        setPokemon(resposta)
    }

    return (
        <>
            <input type="text" onChange={(e) => setNomePokemon(e.target.value)}/>
            <button onClick={buscarPokemon}>Pesquisar</button>

            {pokemon && (
                <>
                    <h1>{pokemon.nome}</h1>
                    <img src={pokemon.sprites.other.showdown.front_default} alt={pokemon.name} />
                </>
            )}
        </>
    );
}