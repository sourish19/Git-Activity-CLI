import { UserData, UserProfile, UserRepos, UserStarred, UserTopRepoInfo } from "./types";
export declare function fetchUser(username: string): Promise<null | undefined>;
export declare function fetchUserFollowers(username: string): Promise<null | undefined>;
export declare function fetchUserFollowing(username: string): Promise<null | undefined>;
export declare function fetchUserStarred(username: string): Promise<null | undefined>;
export declare function fetchUserRepos(username: string, repoName?: string): Promise<null | undefined>;
export declare function fetchUserTopRepos(username: string): Promise<void>;
export declare function fetchUserRepoCommits(username: string, repoName: string): Promise<null | undefined>;
export declare function displayUserProfile(data: UserProfile): void;
export declare function displayUserFollowing(data: UserData[]): void;
export declare function displayUserFollower(data: UserData[]): void;
export declare function displayUserStarred(data: UserStarred[]): void;
export declare function displayUserRepos(data: UserRepos[] | UserRepos): void;
export declare function displayUserRepoCommits(data: any[]): void;
export declare function displayRepoInfo(repo: UserTopRepoInfo): void;
//# sourceMappingURL=utility.d.ts.map