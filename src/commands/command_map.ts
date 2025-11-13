import { State } from "../states/state.js";

export async function commandMap(state: State) {
    const { pokeAPI, nextLocationURL } = state

    const shallowLocations = await pokeAPI.fetchLocations(nextLocationURL)

    const { results, next, previous } = shallowLocations

    state.nextLocationURL = next || ""
    state.prevLocationURL = previous || ""

    for (const result of results) {
        console.log(result.name)
    }
}