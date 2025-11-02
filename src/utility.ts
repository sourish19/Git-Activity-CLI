import axios from "axios";
import chalk from "chalk";

import { rl } from "./index.js";
import { log } from "node:console";

interface UserProfile {
  name: string;
  bio: string;
  followers: number;
  following: number;
  location: string;
  email: string;
  twitter_username: string;
  public_repos: number;
}

export function getInput(input: string) {
  const trimmedInput = input.trim();

  // user details -----
  if (trimmedInput.startsWith("fetch")) {
    const username = trimmedInput.slice(6);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));
    console.log(chalk.green(`Fetching ${username} details...`));
    fetchUser(username, "profile");
  }

  // user followers
  if (trimmedInput.startsWith("followers")) {
    const username = trimmedInput.slice(10);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));

    console.log(chalk.green(`Fetching ${username} details...`));
    fetchUser(username, "followers");
  }

  // user following
  if (trimmedInput.startsWith("following")) {
    const username = trimmedInput.slice(10);

    if (!username)
      console.log(chalk.red("Please Provide a Valid Username  !!!"));
    console.log(chalk.green(`Fetching ${username} details...`));
    fetchUser(username, "followers");
  }

  // help ---
  if (trimmedInput === "help") availCommands();

  // exit --
  if (trimmedInput === "exit") {
    rl.close();
    rl.removeAllListeners();
  }
}

export async function fetchUser(username: string, type: string) {
  try {
    const res = await axios.get(`https://api.github.com/users/${username}`);
    const data = res.data;

    const curatedData = {
      name: data.name || "NA",
      bio: data.bio || "NA",
      followers: data.followers || "NA",
      following: data.following || "NA",
      location: data.location || "NA",
      email: data.email || "NA",
      twitter_username: data.twitter_username || "NA",
      public_repos: data.public_repos || "NA",
    };

    if (type === "profile") displayUserProfile(curatedData);

    if (type === "followers") displayUserFollower(curatedData.followers);

    if (type === "following") displayUserFollowing(curatedData.following);
  } catch (error) {
    log(error)
    console.error(chalk.red.bold("Failed to fetch user detaols"));
    return null;
  }
}

export function displayUserProfile(data: UserProfile) {
  const curatedData = {
    name: data.name,
    bio: data.bio || "NA",
    followers: data.followers,
    following: data.following,
    location: data.location || "NA",
    email: data.email || "NA",
    twitter_username: data.twitter_username || "NA",
    public_repos: data.public_repos || "NA",
  };

  const line = chalk.gray("─".repeat(50));

  console.log("\n" + line);
  console.log(
    chalk.bold.cyan("Name:           ") + chalk.white(curatedData.name)
  );
  console.log(
    chalk.bold.cyan("Bio:            ") +
      chalk.white(curatedData.bio === "NA" ? chalk.red("NA") : curatedData.bio)
  );
  console.log(
    chalk.bold.cyan("Location:       ") +
      chalk.white(
        curatedData.location === "NA" ? chalk.red("NA") : curatedData.location
      )
  );
  console.log(
    chalk.bold.cyan("Email:          ") +
      chalk.white(
        curatedData.email === "NA" ? chalk.red("NA") : curatedData.email
      )
  );
  console.log(
    chalk.bold.cyan("Twitter:        ") +
      chalk.white(
        curatedData.twitter_username === "NA"
          ? chalk.red("NA")
          : curatedData.twitter_username
      )
  );
  console.log(
    chalk.bold.cyan("Public Repos:   ") + chalk.yellow(curatedData.public_repos)
  );
  console.log(
    chalk.bold.cyan("Followers:      ") + chalk.green(curatedData.followers)
  );
  console.log(
    chalk.bold.cyan("Following:      ") + chalk.green(curatedData.following)
  );
  console.log(line + "\n");
}

export function displayUserFollowing(data: number) {
  const line = chalk.gray("─".repeat(50));
  console.log("\n" + line);
  console.log(chalk.white.bold("Following:\n"));

  if (!data) {
    console.log(chalk.red("No following users found.\n"));
    console.log(line + "\n");
    return;
  }

  console.log("\n" + chalk.gray(`Total following: ${data}`));
  console.log(line + "\n");
}

export function displayUserFollower(data: number) {
  const line = chalk.gray("─".repeat(50));
  console.log("\n" + line);
  console.log(chalk.white.bold("Followers:\n"));

  if (!data) {
    console.log(chalk.red("No Followers found.\n"));
    console.log(line + "\n");
    return;
  }

  console.log("\n" + chalk.gray(`Total Followers: ${data}`));
  console.log(line + "\n");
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
