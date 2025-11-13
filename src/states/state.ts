import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline"

import { getCommands } from "../commands/commands.js";
import { PokeAPI, Pokemon } from "../apis/pokeapi.js";

export type State = {
    commands: Record<string, CLICommand>;
    readline: Interface;
    pokeAPI: PokeAPI;
    pokedex: Pokedex;
    nextLocationURL: string;
    prevLocationURL: string;
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export type Pokedex = Record<string, Pokemon>

export function initState(cacheInterval: number): State {
    const readline = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > "
    })

    return {
        readline,
        commands: getCommands(),
        pokeAPI: new PokeAPI(cacheInterval),
        pokedex: {},
        nextLocationURL: "",
        prevLocationURL: ""
    }
}
