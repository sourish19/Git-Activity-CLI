import { UserProfile } from "./types";
export declare function fetchUser(username: string): Promise<null | undefined>;
export declare function fetchUserFollowers(username: string): Promise<null | undefined>;
export declare function fetchUserFollowing(username: string): Promise<null | undefined>;
export declare function fetchUserStarred(username: string): Promise<null | undefined>;
export declare function fetchUserRepos(username: string): Promise<null | undefined>;
export declare function fetchUserRepoCommits(username: string, repoName: string): Promise<null | undefined>;
export declare function displayUserProfile(data: UserProfile): void;
export declare function displayUserFollowing(data: any[]): void;
export declare function displayUserFollower(data: any[]): void;
export declare function displayUserStarred(data: any[]): void;
export declare function displayUserRepos(data: any[]): void;
export declare function displayUserRepoCommits(data: any[]): void;
//# sourceMappingURL=utility.d.ts.map