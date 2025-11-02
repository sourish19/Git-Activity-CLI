import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import figlet from "figlet";
import chalk from "chalk";
import { log, dir } from "node:console";
import {
  fetchUserFollowers,
  fetchUserFollowing,
  fetchUser,
  fetchUserStarred,
  fetchUserRepos,
  fetchUserRepoCommits,
} from "./utility";

export const rl = createInterface({
  input: stdin,
  output: stdout,
});

export function getInput(input: string) {
  const trimmedInput = input.trim();

  // user details -----
  if (trimmedInput.startsWith("profile")) {
    const username = trimmedInput.slice(8);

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

    console.log(chalk.green(`Fetching ${username} followers...`));
    fetchUserFollowers(username);
  }

  // user following
  if (trimmedInput.startsWith("following")) {
    const username = trimmedInput.slice(10);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));
    console.log(chalk.green(`Fetching ${username} following...`));
    fetchUserFollowing(username);
  }

  // user starred
  if (trimmedInput.startsWith("starred")) {
    const username = trimmedInput.slice(8);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));
    console.log(chalk.green(`Fetching ${username} starred repo...`));
    fetchUserStarred(username);
  }

  // user repos
  if (trimmedInput.startsWith("repos")) {
    const username = trimmedInput.slice(6);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));
    console.log(chalk.green(`Fetching ${username} repository...`));
    fetchUserRepos(username);
  }

  // user repos-commits
  if (trimmedInput.startsWith("repo-commit")) {
    const str = trimmedInput.slice(12).replace(/\s/g, "");

    const val = str.trim().split("/");

    if (!val || val.length === 0 || val.length > 2)
      console.log(
        chalk.red("Please Provide a Valid Username or Repo name  !!!")
      );
    console.log(chalk.green(`Fetching ${val[0]} ${val[1]} repo commits...`));
    fetchUserRepoCommits(val[0], val[1]);
  }

  // help ---
  if (trimmedInput === "help") availCommands();

  // exit --
  if (trimmedInput === "exit") {
    rl.close();
    rl.removeAllListeners();
  }
}

export function availCommands() {
  log(chalk.white.bold("\nAvailable Commands:\n"));

  log(chalk.cyan.bold("Activity Commands"));
  log(
    chalk.gray(
      "\t fetch <username>             → Fetch recent activity for a user"
    )
  );
  log(
    chalk.gray(
      "\t filter <username> <eventType>→ Show activity filtered by event type"
    )
  );
  log(
    chalk.gray(
      "\t stats <username>              → Display summary of event counts by type"
    )
  );
  log(
    chalk.gray(
      "\t since <username> <days>       → Show activity from the last N days"
    )
  );
  log(
    chalk.gray(
      "\t view <username> <index>       → View details of a specific event\n"
    )
  );

  log(chalk.cyan.bold("Repository Commands"));
  log(
    chalk.gray(
      "\t repos <username>              → List all public repositories"
    )
  );
  log(
    chalk.gray(
      "\t top-repos <username>          → Show top repositories by stars"
    )
  );
  log(
    chalk.gray(
      "\t repo-info <user>/<repo>       → Display info about a specific repository"
    )
  );
  log(
    chalk.gray(
      "\t repo-commits <user>/<repo>    → Show recent commits of a repository\n"
    )
  );

  log(chalk.cyan.bold("User Commands"));
  log(chalk.gray("\t profile <username>            → Display user profile"));
  log(
    chalk.gray("\t followers <username>          → List followers of the user")
  );
  log(
    chalk.gray(
      "\t following <username>          → List users followed by the user"
    )
  );
  log(
    chalk.gray(
      "\t starred <username>            → List repositories starred by the user\n"
    )
  );

  log(chalk.cyan.bold("Utility Commands"));
  log(chalk.gray("\t help                          → Show this list again"));
  log(chalk.gray("\t exit                          → Quit the CLI\n"));
}

async function startCL() {
  figlet.text(
    "Git-Activity-CLI",
    {
      font: "ANSI Shadow",
      horizontalLayout: "default",
      verticalLayout: "default",
      width: 150,
      whitespaceBreak: true,
    },
    function (err, data) {
      if (err) {
        log(chalk.redBright("Something went wrong..."));
        dir(err);
        return;
      }
      log(`\n ${data} \n`);
      log(
        chalk.red.bold(
          "Welcome to" + " " + chalk.underline("GitHub Activity CLI") + " !!!"
        )
      );
      log("\n");
      availCommands();
    }
  );
}

(async function startTerminal() {
  await startCL();
  rl.on("line", getInput);
})();

// startTerminal();
