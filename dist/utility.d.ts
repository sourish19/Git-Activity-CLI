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
export declare function getInput(input: string): void;
export declare function fetchUser(username: string, type: string): Promise<null | undefined>;
export declare function displayUserProfile(data: UserProfile): void;
export declare function displayUserFollowing(data: number): void;
export declare function displayUserFollower(data: number): void;
export declare function availCommands(): void;
export {};
//# sourceMappingURL=utility.d.ts.map