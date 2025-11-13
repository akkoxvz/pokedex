import { State } from "../states/state.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("you must provide a location name")
    }

    const response = await state.pokeAPI.fetchLocation(args[0]);

    const { pokemon_encounters } = response;
    console.log(`Exploring ${response.name}`)
    console.log(`Found Pokemon:`)
    for (const encounter of pokemon_encounters) {
        console.log(` - ${encounter.pokemon.name}`);
    }
}