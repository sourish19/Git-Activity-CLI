import axios from "axios";
import chalk from "chalk";
import {
  UserData,
  UserProfile,
  UserRepos,
  UserStarred,
  UserRepoCommits,
} from "./types";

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
    console.error(chalk.red.bold("Failed to fetch user following"));
    return null;
  }
}

export async function fetchUserStarred(username: string) {
  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}/starred`
    );
    const data: UserStarred[] = res.data;

    const curatedData = data.map((repo) => {
      return {
        id: repo.id,
        name: repo.name,
        desc: repo.description || "No description provided.",
        html_url: repo.html_url,
      };
    });

    displayUserStarred(curatedData);
  } catch (error) {
    console.error(chalk.red.bold("Failed to fetch user following"));
    return null;
  }
}

export async function fetchUserRepos(username: string) {
  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}/repos`
    );
    const data: UserRepos[] = res.data;

    const curatedData = data.map((repo) => {
      return {
        id: repo.id,
        name: repo.name,
        desc: repo.description || "No description provided.",
        html_url: repo.html_url,
        language: repo.language,
        created_at: repo.created_at,
        updated_at: repo.updated_at,
        forks_count: repo.forks_count,
        stargazers_count: repo.stargazers_count,
      };
    });

    displayUserRepos(curatedData);
  } catch (error) {
    console.error(chalk.red.bold("Failed to fetch user following"));
    return null;
  }
}

export async function fetchUserRepoCommits(username: string, repoName: string) {
  try {
    const res = await axios.get(
      `https://api.github.com/repos/${username}/${repoName}/commits`
    );
    const data: UserRepoCommits[] = res.data;

    const curatedData = data.map((repo) => {
      return {
        sha: repo.sha,
        commiter: repo.commit.committer.name,
        commit: repo.commit.message,
        date: repo.commit.committer.date,
        html_url: repo.html_url,
      };
    });

    displayUserRepoCommits(curatedData);
  } catch (error) {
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

export function displayUserStarred(data: any[]) {
  const line = chalk.gray("─".repeat(50));
  console.log("\n" + line);
  console.log(chalk.white.bold("⭐ Starred Repositories:\n"));

  if (!data || data.length === 0) {
    console.log(chalk.red("No starred repositories found.\n"));
    console.log(line + "\n");
    return;
  }

  data.forEach((repo, index) => {
    console.log(
      `${chalk.cyan(index + 1 + ".")} ${chalk.white.bold(repo.name)}`
    );
    console.log(chalk.gray(repo.desc));
    console.log(chalk.blue(repo.html_url));
    console.log(line);
  });

  console.log(chalk.gray(`Total starred repos: ${data.length}\n`));
}

export function displayUserRepos(data: any[]) {
const line = chalk.gray("─".repeat(60));
  console.log("\n" + line);
  console.log(chalk.white.bold("User Repositories:\n"));

  if (!data || data.length === 0) {
    console.log(chalk.red("No repositories found.\n"));
    console.log(line + "\n");
    return;
  }

  data.forEach((repo, index) => {
    console.log(`${chalk.cyan(index + 1 + ".")} ${chalk.white.bold(repo.name)}`);
    console.log(chalk.gray(repo.desc));
    console.log(
      chalk.yellow(`Language:`),
      chalk.white(repo.language),
      chalk.magenta(`Stars:`),
      repo.stargazers_count,
      chalk.magenta(`Forks:`),
      repo.forks_count
    );
    console.log(
      chalk.green(`Created:`),
      new Date(repo.created_at).toLocaleDateString(),
      chalk.green(`Updated:`),
      new Date(repo.updated_at).toLocaleDateString()
    );
    console.log(chalk.blue(repo.html_url));
    console.log(line);
  });

  console.log(chalk.gray(`Total repositories: ${data.length}\n`));
}

export function displayUserRepoCommits(data: any[]) {
  const line = chalk.gray("─".repeat(60));
  console.log("\n" + line);
  console.log(chalk.white.bold("Recent Commits:\n"));

  if (!data || data.length === 0) {
    console.log(chalk.red("No commits found.\n"));
    console.log(line + "\n");
    return;
  }

  data.forEach((commit, index) => {
    console.log(
      `${chalk.cyan(index + 1 + ".")} ${chalk.white.bold(commit.commit)}`
    );
    console.log(chalk.gray(`Committer:`), chalk.white(commit.committer));
    console.log(
      chalk.gray(`Date:`),
      chalk.white(new Date(commit.date).toLocaleString())
    );
    console.log(chalk.blue(commit.html_url));
    console.log(line);
  });

  console.log(chalk.gray(`Total commits: ${data.length}\n`));
}
