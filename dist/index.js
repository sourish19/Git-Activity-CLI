import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import figlet from "figlet";
import chalk from "chalk";
import { log, dir, error } from "node:console";
import { availCommands, fetchUserFollowers, fetchUserFollowing, fetchUser, fetchUserStarred } from "./utility.js";
export const rl = createInterface({
    input: stdin,
    output: stdout,
});
export function getInput(input) {
    const trimmedInput = input.trim();
    // user details -----
    if (trimmedInput.startsWith("fetch")) {
        const username = trimmedInput.slice(6);
        if (!username)
            console.log(chalk.red("Please Provide a Valid Username  !!!"));
        console.log(chalk.green(`Fetching ${username} details...`));
        fetchUser(username);
    }
    // user followers
    if (trimmedInput.startsWith("followers")) {
        const username = trimmedInput.slice(10);
        if (!username)
            console.log(chalk.red("Please Provide a Valid Username  !!!"));
        console.log(chalk.green(`Fetching ${username} details...`));
        fetchUserFollowers(username);
    }
    // user following
    if (trimmedInput.startsWith("following")) {
        const username = trimmedInput.slice(10);
        if (!username)
            console.log(chalk.red("Please Provide a Valid Username  !!!"));
        console.log(chalk.green(`Fetching ${username} details...`));
        fetchUserFollowing(username);
    }
    // user starre
    if (trimmedInput.startsWith("starred")) {
        const username = trimmedInput.slice(8);
        if (!username)
            console.log(chalk.red("Please Provide a Valid Username  !!!"));
        console.log(chalk.green(`Fetching ${username} details...`));
        fetchUserStarred(username);
    }
    // help ---
    if (trimmedInput === "help")
        availCommands();
    // exit --
    if (trimmedInput === "exit") {
        rl.close();
        rl.removeAllListeners();
    }
}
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