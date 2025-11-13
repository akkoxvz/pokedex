import { State } from "../states/state.js";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("you need to pass the pokemon name")
    }

    const name = args[0]
    if (!(name in state.pokedex)) {
        console.log("you have not caught this pokemon")
        return
    }

    const pokemon = state.pokedex[name]
    console.log(`Name: ${pokemon.name}`)
    console.log(`Height: ${pokemon.height}`)
    console.log(`Weight: ${pokemon.weight}`)
    console.log(`Stats`)
    for (const stat of pokemon.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`)
    }
    console.log(`Types`)
    for (const type of pokemon.types) {
        console.log(`  -${type.type.name}`)
    }
}