export interface UserProfile {
    name: string;
    bio: string;
    followers: number;
    following: number;
    location: string;
    email: string;
    twitter_username: string;
    public_repos: number;
}
export interface UserData {
    id: number;
    login: string;
    html_url: string;
}
export interface UserStarred {
    id: number;
    name: string;
    description: string;
    html_url: string;
}
export interface UserRepos extends UserStarred {
    language: string;
    created_at: string;
    updated_at: string;
    forks_count: number;
    stargazers_count: number;
}
export interface UserRepoCommits {
    sha: string;
    commiter: string;
    commit: {
        committer: {
            name: string;
            date: string;
        };
        message: string;
    };
    date: string;
    html_url: string;
}
//# sourceMappingURL=types.d.ts.map