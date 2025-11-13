import { State } from "../states/state.js"

export async function commandHelp(state: State) {
    const { commands } = state
    console.log("Welcome to the Pokedex!")
    console.log("Usage:")
    console.log("")

    for (const { name, description } of Object.values(commands)) {
        console.log(`${name}: ${description}`)
    }
}