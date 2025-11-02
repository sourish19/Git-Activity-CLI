"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInput = getInput;
exports.availCommands = availCommands;
const promises_1 = require("node:readline/promises");
const node_process_1 = require("node:process");
const figlet_1 = __importDefault(require("figlet"));
const chalk_1 = __importDefault(require("chalk"));
const node_console_1 = require("node:console");
const utility_1 = require("./utility");
const rl = (0, promises_1.createInterface)({
    input: node_process_1.stdin,
    output: node_process_1.stdout,
});
function getInput(input) {
    const trimmedInput = input.trim();
    // user details -----
    if (trimmedInput.startsWith("profile")) {
        const username = trimmedInput.slice(8);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} details...`));
        (0, utility_1.fetchUser)(username);
    }
    // user followers
    if (trimmedInput.startsWith("followers")) {
        const username = trimmedInput.slice(10);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} followers...`));
        (0, utility_1.fetchUserFollowers)(username);
    }
    // user following
    if (trimmedInput.startsWith("following")) {
        const username = trimmedInput.slice(10);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} following...`));
        (0, utility_1.fetchUserFollowing)(username);
    }
    // user starred
    if (trimmedInput.startsWith("starred")) {
        const username = trimmedInput.slice(8);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} starred repo...`));
        (0, utility_1.fetchUserStarred)(username);
    }
    // user repos
    if (trimmedInput.startsWith("repos")) {
        const username = trimmedInput.slice(6);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} repository...`));
        (0, utility_1.fetchUserRepos)(username);
    }
    // user repos-commits
    if (trimmedInput.startsWith("repo-commit")) {
        const str = trimmedInput.slice(12).replace(/\s/g, "");
        const val = str.trim().split("/");
        if (!val || val.length === 0 || val.length > 2)
            console.log(chalk_1.default.red("Please Provide a Valid Username or Repo name  !!!"));
        console.log(chalk_1.default.green(`Fetching ${val[0]} ${val[1]} repo commits...`));
        (0, utility_1.fetchUserRepoCommits)(val[0], val[1]);
    }
    // user repos-info
    if (trimmedInput.startsWith("repo-info")) {
        const str = trimmedInput.slice(9).replace(/\s/g, "");
        const val = str.trim().split("/");
        if (!val || val.length === 0 || val.length > 2)
            console.log(chalk_1.default.red("Please Provide a Valid Username or Repo name  !!!"));
        console.log(chalk_1.default.green(`Fetching ${val[0]} ${val[1]} repo commits...`));
        (0, utility_1.fetchUserRepos)(val[0], val[1]);
    }
    // user top-repos
    if (trimmedInput.startsWith("top-repos")) {
        const username = trimmedInput.slice(10);
        if (!username)
            console.log(chalk_1.default.red("Please Provide a Valid Username  !!!"));
        console.log(chalk_1.default.green(`Fetching ${username} top repos...`));
        (0, utility_1.fetchUserTopRepos)(username);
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
function availCommands() {
    (0, node_console_1.log)(chalk_1.default.white.bold("\nAvailable Commands:\n"));
    (0, node_console_1.log)(chalk_1.default.cyan.bold("Repository Commands"));
    (0, node_console_1.log)(chalk_1.default.gray("\t repos <username>              → List all public repositories"));
    (0, node_console_1.log)(chalk_1.default.gray("\t top-repos <username>          → Show top repositories by stars"));
    (0, node_console_1.log)(chalk_1.default.gray("\t repo-info <user>/<repo>       → Display info about a specific repository"));
    (0, node_console_1.log)(chalk_1.default.gray("\t repo-commits <user>/<repo>    → Show recent commits of a repository\n"));
    (0, node_console_1.log)(chalk_1.default.cyan.bold("User Commands"));
    (0, node_console_1.log)(chalk_1.default.gray("\t profile <username>            → Display user profile"));
    (0, node_console_1.log)(chalk_1.default.gray("\t followers <username>          → List followers of the user"));
    (0, node_console_1.log)(chalk_1.default.gray("\t following <username>          → List users followed by the user"));
    (0, node_console_1.log)(chalk_1.default.gray("\t starred <username>            → List repositories starred by the user\n"));
    (0, node_console_1.log)(chalk_1.default.cyan.bold("Utility Commands"));
    (0, node_console_1.log)(chalk_1.default.gray("\t help                          → Show this list again"));
    (0, node_console_1.log)(chalk_1.default.gray("\t exit                          → Quit the CLI\n"));
}
async function startCL() {
    figlet_1.default.text("Git-Activity-CLI", {
        font: "ANSI Shadow",
        horizontalLayout: "default",
        verticalLayout: "default",
        width: 150,
        whitespaceBreak: true,
    }, function (err, data) {
        if (err) {
            (0, node_console_1.log)(chalk_1.default.redBright("Something went wrong..."));
            (0, node_console_1.dir)(err);
            return;
        }
        (0, node_console_1.log)(`\n ${data} \n`);
        (0, node_console_1.log)(chalk_1.default.red.bold("Welcome to" + " " + chalk_1.default.underline("GitHub Activity CLI") + " !!!"));
        (0, node_console_1.log)("\n");
        availCommands();
    });
}
(async function startTerminal() {
    await startCL();
    rl.on("line", getInput);
})();
//# sourceMappingURL=index.js.map