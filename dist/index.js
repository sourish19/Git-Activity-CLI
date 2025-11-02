import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import figlet from "figlet";
import chalk from "chalk";
import { log, dir, error } from "node:console";
import axios from "axios";
import { getInput, fetchUser } from "./utility.js";
const rl = createInterface({
    input: stdin,
    output: stdout,
});
async function startCL() {
    figlet.text("Git-Track", {
        font: "ANSI Shadow",
        horizontalLayout: "default",
        verticalLayout: "default",
        width: 80,
        whitespaceBreak: true,
    }, function (err, data) {
        if (err) {
            log(chalk.redBright("Something went wrong..."));
            dir(err);
            return;
        }
        log(`\n ${data} \n`);
        log(chalk.red.bold("Welcome to" + " " + chalk.underline("GitHub Activity CLI") + " !!!"));
        log("\n");
        availCommands();
    });
}
function availCommands() {
    log(chalk.white.bold("Available Commands: \n"));
    log(chalk.gray("\t fetch <username>       → Fetch GitHub activity for a user"));
    log(chalk.gray("\t help                   → Show this list again"));
    log(chalk.gray("\t exit                   → Quit the CLI"));
}
async function startTerminal() {
    await startCL();
    rl.on("line", getInput);
}
startTerminal();
//# sourceMappingURL=index.js.map