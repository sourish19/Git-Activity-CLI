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

interface UserData {
  id: number;
  login: string;
  html_url: string;
}

export function getInput(input: string) {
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

  // help ---
  if (trimmedInput === "help") availCommands();

  // exit --
  if (trimmedInput === "exit") {
    rl.close();
    rl.removeAllListeners();
  }
}

export async function fetchUser(username: string) {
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

    displayUserProfile(curatedData);
  } catch (error) {
    log(error);
    console.error(chalk.red.bold("Failed to fetch user detaols"));
    return null;
  }
}

export async function fetchUserFollowers(username: string) {
  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}/followers`
    );
    const data: UserData[] = res.data;

    const curatedData = data.map((user) => {
      return {
        id: user.id,
        name: user.login,
        html_url: user.html_url,
      };
    });

    displayUserFollower(curatedData);
  } catch (error) {
    console.error(chalk.red.bold("Failed to fetch user followers"));
    return null;
  }
}

export async function fetchUserFollowing(username: string) {
  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}/following`
    );
    const data: UserData[] = res.data;

    const curatedData = data.map((user) => {
      return {
        id: user.id,
        name: user.login,
        html_url: user.html_url,
      };
    });

    displayUserFollowing(curatedData);
  } catch (error) {
    log(error);
    console.error(chalk.red.bold("Failed to fetch user following"));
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

// will make this one function  later
export function displayUserFollowing(data: any[]) {
  const line = chalk.gray("─".repeat(50));
  console.log("\n" + line);
  console.log(chalk.white.bold("Following:\n"));

  if (!data || data.length === 0) {
    console.log(chalk.red("No following users found.\n"));
    console.log(line + "\n");
    return;
  }

  // Map and display each following user
  data.forEach((user, index) => {
    console.log(
      chalk.cyan(`${index + 1}. `) +
        chalk.white(`${user.name}`) +
        chalk.gray(`   (${user.html_url})`)
    );
  });

  console.log("\n" + chalk.gray(`Total following: ${data.length}`));
  console.log(line + "\n");
}

export function displayUserFollower(data: any[]) {
  const line = chalk.gray("─".repeat(50));
  console.log("\n" + line);
  console.log(chalk.white.bold("Followers:\n"));

  if (!data || data.length === 0) {
    console.log(chalk.red("No Followers found.\n"));
    console.log(line + "\n");
    return;
  }

  // Map and display each following user
  data.forEach((user, index) => {
    console.log(
      chalk.cyan(`${index + 1}. `) +
        chalk.white(`${user.name}`) +
        chalk.gray(`   (${user.html_url})`)
    );
  });

  console.log("\n" + chalk.gray(`Total Followers: ${data.length}`));
  console.log(line + "\n");
  // console.log(line + "\n");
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
