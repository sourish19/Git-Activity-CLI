import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import figlet from "figlet";
import chalk from "chalk";
import { log, dir, error } from "node:console";
import { getInput, availCommands } from "./utility.js";
export const rl = createInterface({
    input: stdin,
    output: stdout,
});
async function startCL() {
    figlet.text("Git-Activity-CLI", {
        font: "ANSI Shadow",
        horizontalLayout: "default",
        verticalLayout: "default",
        width: 150,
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
async function startTerminal() {
    await startCL();
    rl.on("line", getInput);
}
startTerminal();
//# sourceMappingURL=index.js.map