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
export declare function fetchUser(username: string): Promise<null | undefined>;
export declare function fetchUserFollowers(username: string): Promise<null | undefined>;
export declare function fetchUserFollowing(username: string): Promise<null | undefined>;
export declare function fetchUserStarred(username: string): Promise<null | undefined>;
export declare function displayUserProfile(data: UserProfile): void;
export declare function displayUserFollowing(data: any[]): void;
export declare function displayUserFollower(data: any[]): void;
export declare function displayUserStarred(data: any[]): void;
export declare function availCommands(): void;
export {};
//# sourceMappingURL=utility.d.ts.map