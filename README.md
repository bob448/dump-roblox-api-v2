# Dump Roblox Api

# Why?

- This script automates sending requests to the Roblox Studio Web API to dump all classes and enums for the current Studio Version.
- It also includes features such as formatting as `json` or `luau` for easy access to all class information which you normally wouldn't have access to in Luau.
- If you send requests to the server yourself, you will only get a `json` formatted output. You will have to translate everything to `luau` yourself if you want to use it in a script which takes forever. Or, you could use this script to do it automatically.
- This script could be useful for something like a Roblox "reflect" library, as you can access any class's information.

## FAQ:

- Are other formatters planned?
    - Maybe. It depends on what I add to the `formatters` library.

## Usage

- Run `pnpm add -g "https://github.com/bob448/dump-roblox-api-v2.git"` to install it from the git repo globally to your PATH to enable usage in the command line.
- Or compile it into a binary, or download a pre-built binary from github releases.
- Run `dump-roblox-api --help` to see command usage.

## Building

- To build the project, simply run `pnpm build`.
- To compile the project into a binary, run `pnpm compile`.
