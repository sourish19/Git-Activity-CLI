"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUser = fetchUser;
exports.fetchUserFollowers = fetchUserFollowers;
exports.fetchUserFollowing = fetchUserFollowing;
exports.fetchUserStarred = fetchUserStarred;
exports.fetchUserRepos = fetchUserRepos;
exports.fetchUserRepoCommits = fetchUserRepoCommits;
exports.displayUserProfile = displayUserProfile;
exports.displayUserFollowing = displayUserFollowing;
exports.displayUserFollower = displayUserFollower;
exports.displayUserStarred = displayUserStarred;
exports.displayUserRepos = displayUserRepos;
exports.displayUserRepoCommits = displayUserRepoCommits;
const axios_1 = __importDefault(require("axios"));
const chalk_1 = __importDefault(require("chalk"));
async function fetchUser(username) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}`);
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
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user detaols"));
        return null;
    }
}
async function fetchUserFollowers(username) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}/followers`);
        const data = res.data;
        const curatedData = data.map((user) => {
            return {
                id: user.id,
                name: user.login,
                html_url: user.html_url,
            };
        });
        displayUserFollower(curatedData);
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user followers"));
        return null;
    }
}
async function fetchUserFollowing(username) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}/following`);
        const data = res.data;
        const curatedData = data.map((user) => {
            return {
                id: user.id,
                name: user.login,
                html_url: user.html_url,
            };
        });
        displayUserFollowing(curatedData);
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user following"));
        return null;
    }
}
async function fetchUserStarred(username) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}/starred`);
        const data = res.data;
        const curatedData = data.map((repo) => {
            return {
                id: repo.id,
                name: repo.name,
                desc: repo.description || "No description provided.",
                html_url: repo.html_url,
            };
        });
        displayUserStarred(curatedData);
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user following"));
        return null;
    }
}
async function fetchUserRepos(username) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/users/${username}/repos`);
        const data = res.data;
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
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user following"));
        return null;
    }
}
async function fetchUserRepoCommits(username, repoName) {
    try {
        const res = await axios_1.default.get(`https://api.github.com/repos/${username}/${repoName}/commits`);
        const data = res.data;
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
    }
    catch (error) {
        console.error(chalk_1.default.red.bold("Failed to fetch user following"));
        return null;
    }
}
function displayUserProfile(data) {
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
    const line = chalk_1.default.gray("─".repeat(50));
    console.log("\n" + line);
    console.log(chalk_1.default.bold.cyan("Name:           ") + chalk_1.default.white(curatedData.name));
    console.log(chalk_1.default.bold.cyan("Bio:            ") +
        chalk_1.default.white(curatedData.bio === "NA" ? chalk_1.default.red("NA") : curatedData.bio));
    console.log(chalk_1.default.bold.cyan("Location:       ") +
        chalk_1.default.white(curatedData.location === "NA" ? chalk_1.default.red("NA") : curatedData.location));
    console.log(chalk_1.default.bold.cyan("Email:          ") +
        chalk_1.default.white(curatedData.email === "NA" ? chalk_1.default.red("NA") : curatedData.email));
    console.log(chalk_1.default.bold.cyan("Twitter:        ") +
        chalk_1.default.white(curatedData.twitter_username === "NA"
            ? chalk_1.default.red("NA")
            : curatedData.twitter_username));
    console.log(chalk_1.default.bold.cyan("Public Repos:   ") + chalk_1.default.yellow(curatedData.public_repos));
    console.log(chalk_1.default.bold.cyan("Followers:      ") + chalk_1.default.green(curatedData.followers));
    console.log(chalk_1.default.bold.cyan("Following:      ") + chalk_1.default.green(curatedData.following));
    console.log(line + "\n");
}
// will make this one function  later
function displayUserFollowing(data) {
    const line = chalk_1.default.gray("─".repeat(50));
    console.log("\n" + line);
    console.log(chalk_1.default.white.bold("Following:\n"));
    if (!data || data.length === 0) {
        console.log(chalk_1.default.red("No following users found.\n"));
        console.log(line + "\n");
        return;
    }
    // Map and display each following user
    data.forEach((user, index) => {
        console.log(chalk_1.default.cyan(`${index + 1}. `) +
            chalk_1.default.white(`${user.name}`) +
            chalk_1.default.gray(`   (${user.html_url})`));
    });
    console.log("\n" + chalk_1.default.gray(`Total following: ${data.length}`));
    console.log(line + "\n");
}
function displayUserFollower(data) {
    const line = chalk_1.default.gray("─".repeat(50));
    console.log("\n" + line);
    console.log(chalk_1.default.white.bold("Followers:\n"));
    if (!data || data.length === 0) {
        console.log(chalk_1.default.red("No Followers found.\n"));
        console.log(line + "\n");
        return;
    }
    // Map and display each following user
    data.forEach((user, index) => {
        console.log(chalk_1.default.cyan(`${index + 1}. `) +
            chalk_1.default.white(`${user.name}`) +
            chalk_1.default.gray(`   (${user.html_url})`));
    });
    console.log("\n" + chalk_1.default.gray(`Total Followers: ${data.length}`));
    console.log(line + "\n");
    // console.log(line + "\n");
}
function displayUserStarred(data) {
    const line = chalk_1.default.gray("─".repeat(50));
    console.log("\n" + line);
    console.log(chalk_1.default.white.bold("⭐ Starred Repositories:\n"));
    if (!data || data.length === 0) {
        console.log(chalk_1.default.red("No starred repositories found.\n"));
        console.log(line + "\n");
        return;
    }
    data.forEach((repo, index) => {
        console.log(`${chalk_1.default.cyan(index + 1 + ".")} ${chalk_1.default.white.bold(repo.name)}`);
        console.log(chalk_1.default.gray(repo.desc));
        console.log(chalk_1.default.blue(repo.html_url));
        console.log(line);
    });
    console.log(chalk_1.default.gray(`Total starred repos: ${data.length}\n`));
}
function displayUserRepos(data) {
    const line = chalk_1.default.gray("─".repeat(60));
    console.log("\n" + line);
    console.log(chalk_1.default.white.bold("User Repositories:\n"));
    if (!data || data.length === 0) {
        console.log(chalk_1.default.red("No repositories found.\n"));
        console.log(line + "\n");
        return;
    }
    data.forEach((repo, index) => {
        console.log(`${chalk_1.default.cyan(index + 1 + ".")} ${chalk_1.default.white.bold(repo.name)}`);
        console.log(chalk_1.default.gray(repo.desc));
        console.log(chalk_1.default.yellow(`Language:`), chalk_1.default.white(repo.language), chalk_1.default.magenta(`Stars:`), repo.stargazers_count, chalk_1.default.magenta(`Forks:`), repo.forks_count);
        console.log(chalk_1.default.green(`Created:`), new Date(repo.created_at).toLocaleDateString(), chalk_1.default.green(`Updated:`), new Date(repo.updated_at).toLocaleDateString());
        console.log(chalk_1.default.blue(repo.html_url));
        console.log(line);
    });
    console.log(chalk_1.default.gray(`Total repositories: ${data.length}\n`));
}
function displayUserRepoCommits(data) {
    const line = chalk_1.default.gray("─".repeat(60));
    console.log("\n" + line);
    console.log(chalk_1.default.white.bold("Recent Commits:\n"));
    if (!data || data.length === 0) {
        console.log(chalk_1.default.red("No commits found.\n"));
        console.log(line + "\n");
        return;
    }
    data.forEach((commit, index) => {
        console.log(`${chalk_1.default.cyan(index + 1 + ".")} ${chalk_1.default.white.bold(commit.commit)}`);
        console.log(chalk_1.default.gray(`Committer:`), chalk_1.default.white(commit.committer));
        console.log(chalk_1.default.gray(`Date:`), chalk_1.default.white(new Date(commit.date).toLocaleString()));
        console.log(chalk_1.default.blue(commit.html_url));
        console.log(line);
    });
    console.log(chalk_1.default.gray(`Total commits: ${data.length}\n`));
}
//# sourceMappingURL=utility.js.map