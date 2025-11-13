import { State } from "../states/state.js";

export async function commandMapb(state: State) {
    const { pokeAPI, prevLocationURL } = state

    if (!prevLocationURL) {
        throw new Error("you're on the first page")
    }
    const { results, next, previous } = await pokeAPI.fetchLocations(prevLocationURL)
    state.nextLocationURL = next
    state.prevLocationURL = previous

    for (const result of results) {
        console.log(result.name)
    }
}