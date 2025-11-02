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
export declare function displayUserProfile(data: UserProfile): void;
export declare function fetchUser(username: string): Promise<{
    name: any;
    bio: any;
    followers: any;
    following: any;
    location: any;
    email: any;
    twitter_username: any;
    public_repos: any;
} | null>;
export declare function getInput(input: string): void;
export declare function availCommands(): void;
export {};
//# sourceMappingURL=utility.d.ts.map