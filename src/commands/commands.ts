import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "../states/state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    map: {
        name: "map",
        description: "Displays the next 20 locations",
        callback: commandMap
    },
    mapb: {
        name: "mapb",
        description: "Displays the previous 20 locations",
        callback: commandMapb
    },
    explore: {
      name: "explore",
      description: "Explore a location to find Pokemon",
      callback: commandExplore
    },
    inspect: {
      name: "inspect",
      description: "inspect <pokemon_name>",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "Display the names of your pokemons",
      callback: commandPokedex
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon",
      callback: commandCatch
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
  };
}
