#!/usr/bin/env node
import { Command } from "commander";
import figlet from "figlet";
import chalk from "chalk";
import axios from "axios";
const log = console.log;
async function doStuff() {
    const text = await figlet.text("Git-Track");
    log(chalk.blue(text));
}
const program = new Command();
program
    .name("git-track")
    .description("A CLI to fetch user Github activity and display it in the terminal")
    .version("1.0.0");
program
    .command("username")
    .description("A command to fetch user Github activity")
    .argument("<username>", "Github username")
    .action(async (username, options) => {
    try {
        log(chalk.gray('Fetching user details....'));
        const res = await axios.get(`https://api.github.com/users/${username}`);
        const data = res.data;
        console.log(data.name);
    }
    catch (error) {
        log(chalk.red(`Username ${username} not valid`));
    }
});
// program.parseAsync();
//# sourceMappingURL=index.js.map