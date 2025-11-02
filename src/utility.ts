import axios from "axios";
import chalk from "chalk";

interface UserProfile{
    name: string,
    bio: string,
    followers: number,
    following: number,
    location: string,
    email: string,
    twitter_username: string,
    public_repos: number
}

export function displayUserProfile(data:UserProfile) {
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
  console.log(chalk.bold.cyan("Name:           ") + chalk.white(curatedData.name));
  console.log(chalk.bold.cyan("Bio:            ") + chalk.white(curatedData.bio === "NA" ? chalk.red("NA") : curatedData.bio));
  console.log(chalk.bold.cyan("Location:       ") + chalk.white(curatedData.location === "NA" ? chalk.red("NA") : curatedData.location));
  console.log(chalk.bold.cyan("Email:          ") + chalk.white(curatedData.email === "NA" ? chalk.red("NA") : curatedData.email));
  console.log(chalk.bold.cyan("Twitter:        ") + chalk.white(curatedData.twitter_username === "NA" ? chalk.red("NA") : curatedData.twitter_username));
  console.log(chalk.bold.cyan("Public Repos:   ") + chalk.yellow(curatedData.public_repos));
  console.log(chalk.bold.cyan("Followers:      ") + chalk.green(curatedData.followers));
  console.log(chalk.bold.cyan("Following:      ") + chalk.green(curatedData.following));
  console.log(line + "\n");
}


export async function fetchUser(username: string) {
  try {
    const res = await axios.get(`https://api.github.com/users/${username}`);
    const data = res.data;
    const curatedData = {
      name: data.name || 'NA',
      bio: data.bio || "NA",
      followers: data.followers || 'NA',
      following: data.following || 'NA',
      location: data.location || "NA",
      email: data.email || "NA",
      twitter_username: data.twitter_username || "NA",
      public_repos: data.public_repos || "NA",
    };
    displayUserProfile(curatedData)
    return curatedData
  } catch (error) {
    console.error(chalk.red.bold('Failed to fetch user detaols'))
    return null;
  }
}

export function getInput(input: string) {
    // user details -----
  if (input.startsWith("fetch ")) {
    const username = input.slice(6);
    if (!username) console.log(chalk.red("Username not provided !!!"));
    console.log(chalk.green(`Fetching ${username} details...`));
    fetchUser(username);
  }

  // 

}