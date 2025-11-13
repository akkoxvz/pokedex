import { createInterface } from "readline"
import { stdin, stdout } from "process"
import { State } from "./state.js"

export function cleanInput(input: string): string[] {
    return input
        .toLowerCase()
        .trim()
        .split(" ")
        .filter(word => word !== "")
}

export async function startREPL(state: State) {
    const { readline, commands } = state
    readline.prompt()

    readline.on('line', async (line) => {
        const input = cleanInput(line)
        if (input.length === 0) {
            readline.prompt()
            return 
        }
        const  [commandName, ...args]  = input
        const cmd = commands[commandName]

        if (!cmd) {
            console.log(`Unknown command: ${commandName}. Type "help" for a list of commands.`)
            readline.prompt()
            return 
        }

        try {
            await cmd.callback(state, ...args);
        } catch (err) {
            console.log((err as Error).message)
        }
        readline.prompt()
    })
}