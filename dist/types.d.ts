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
export interface UserTopRepoInfo {
    id: number;
    name: string;
    full_name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    created_at: string;
    updated_at: string;
    pushed_at: string;
    stargazers_count: number;
    watchers_count: number;
    forks_count: number;
    open_issues_count: number;
    visibility: string;
    default_branch: string;
    size: number;
    owner: {
        login: string;
        html_url: string;
    };
}
//# sourceMappingURL=types.d.ts.map