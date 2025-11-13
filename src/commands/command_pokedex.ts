import { State } from "../states/state.js";

export async function commandPokedex(state: State) {
    if (Object.keys(state.pokedex).length == 0) {
        console.log("You have not caught any pokemon")
        return
    }

    console.log("Your Pokedex:")
    for (const pokemon of Object.values(state.pokedex)) {
        console.log(` - ${pokemon.name}`)
    }
}