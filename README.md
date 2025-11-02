# Git Activity CLI

![Project Banner](./assets/Image.png)

A powerful command-line interface for exploring GitHub user activity and repository information. Built with TypeScript and designed for developers who want quick access to GitHub data directly from their terminal.

## Features

- **User Profiles** - View detailed user information including bio, location, and social links
- **Repository Management** - Browse user repositories with filtering and sorting options
- **Activity Tracking** - Monitor followers, following, and starred repositories
- **Commit History** - Examine recent commits for any public repository
- **Top Repositories** - Discover the most starred repositories for any user
- **Interactive CLI** - Clean, colorful interface with intuitive commands

## Installation

```bash
# Clone the repository
git clone https://github.com/sourish19/Git-Activity-CLI
cd git-activity-cli

# Install dependencies
npm install

# Build and run
npm start
```

## Usage

Launch the CLI and use these commands:

### Repository Commands

```bash
repos <username>              # List all public repositories
top-repos <username>          # Show top repositories by stars
repo-info <user>/<repo>       # Display info about a specific repository
repo-commits <user>/<repo>    # Show recent commits of a repository
```

### User Commands

```bash
profile <username>            # Display user profile
followers <username>          # List followers of the user
following <username>          # List users followed by the user
starred <username>            # List repositories starred by the user
```

### Utility Commands

```bash
help                          # Show available commands
exit                          # Quit the CLI
```

## Tech Stack

- **TypeScript** - Type-safe development
- **Node.js** - Runtime environment
- **Axios** - HTTP client for GitHub API
- **Chalk** - Terminal styling
- **Figlet** - ASCII art text

## Author

Made by Sourish 