import { State } from "../states/state.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("you must provide a pokemon name")
    }

    const name = args[0]

    const pokemon = await state.pokeAPI.fetchPokemon(name)
    console.log(`Throwing a Pokeball at ${name}...`)

    const baseExperience = pokemon.base_experience

    if (Math.random() <  Math.exp(-0.01 * baseExperience)) {
        state.pokedex[name] = pokemon
        console.log(`${name} was caught!`)
        console.log("You may now inspect it with the inspect command.")
    } else {
        console.log(`${name} escaped!`)
    }
}