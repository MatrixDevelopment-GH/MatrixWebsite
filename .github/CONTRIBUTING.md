# Welcome to the Matrix Website/Bot contributing guide
Thank you for investing your time in contributing to our project! Any contribution you make will be reflected on our [website](https://matrixdev.xyz) and our Discord bot, Matrix Bot✨.

Read our  [Code of Conduct](https://github.com/Ascendus/MatrixWebsite/tree/main/.github/CODE_OF_CONDUCT.md)  to keep our community approachable and respectable.

In this guide you will get an overview of the contribution workflow from opening an issue, creating a PR, reviewing, and merging the PR.

Use the table of contents icon on the top left corner of this document to get to a specific section of this guide quickly.

The website and Matrix Bot source code are all in this repository and are both individual NodeJS projects. The `client` folder contains the website's NextJS project code while the `server` folder contains Matrix Bot's code. Inside the `server` folder you will find two folders: `dist` and `src`. The `dist` folder contains compiled JavaScript code and should not be edited unless files/folder deleted in the `src` folder are deleted. The `src` folder contains the original TypeScript code and is the folder where code should be edited.

To start the bot, open up the terminal and run `cd server`, then run `npm run dev`. To run the website on the development server, run `cd client` and run `npm run dev` (hosted on localhost:80). To build, run `npm run build` (in the `client` folder).

## New contributor guide
To get an overview of the project, read the [README](https://github.com/Ascendus/MatrixWebsite/blob/main/README.md). Here are some resources to help you get started with open source contributions:

-   [Finding ways to contribute to open source on GitHub](https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github)
-   [Set up Git](https://docs.github.com/en/get-started/quickstart/set-up-git)
-   [GitHub flow](https://docs.github.com/en/get-started/quickstart/github-flow)
-   [Collaborating with pull requests](https://docs.github.com/en/github/collaborating-with-pull-requests)

## Getting started
To navigate our codebase with confidence, see  [the introduction to working in the docs repository](https://github.com/github/docs/blob/main/contributing/working-in-docs-repository.md)  🎊. For more information on how we write our markdown files, see  [the GitHub Markdown reference](https://github.com/github/docs/blob/main/contributing/content-markup-reference.md).

Check to see what  [types of contributions](https://github.com/github/docs/blob/main/contributing/types-of-contributions.md)  we accept before making changes. Some of them don't even require writing a single line of code  ✨.
### Issues

#### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#create-a-new-issue)Create a new issue

If you spot a problem with the docs,  [search if an issue already exists](https://docs.github.com/en/github/searching-for-information-on-github/searching-on-github/searching-issues-and-pull-requests#search-by-the-title-body-or-comments). If a related issue doesn't exist, you can open a new issue using a relevant  [issue form](https://github.com/Ascendus/MatrixWebsite/issues/new).

#### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#solve-an-issue)Solve an issue

Scan through our  [existing issues](https://github.com/Ascendus/MatrixWebsite/issues)  to find one that interests you. You can narrow down the search using  `labels`  as filters. See  [Labels](https://github.com/github/docs/blob/main/contributing/how-to-use-labels.md)  for more information. As a general rule, we don’t assign issues to anyone. If you find an issue to work on, you are welcome to open a PR with a fix.
### Make Changes

#### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#make-changes-in-the-ui)Make changes in the UI

Click  **Make a contribution**  at the bottom of any docs page to make small changes such as a typo, sentence fix, or a broken link. This takes you to the  `.md`  file where you can make your changes and  [create a pull request](https://github.com/github/docs/blob/main/CONTRIBUTING.md#pull-request)  for a review.

[![](https://github.com/github/docs/raw/main/assets/images/contribution_cta.png)](https://github.com/github/docs/blob/main/assets/images/contribution_cta.png)

#### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#make-changes-locally)Make changes locally

1.  [Install Git LFS](https://docs.github.com/en/github/managing-large-files/versioning-large-files/installing-git-large-file-storage).
    
2.  Fork the repository.
    

-   Using GitHub Desktop:
    
    -   [Getting started with GitHub Desktop](https://docs.github.com/en/desktop/installing-and-configuring-github-desktop/getting-started-with-github-desktop)  will guide you through setting up Desktop.
    -   Once Desktop is set up, you can use it to  [fork the repo](https://docs.github.com/en/desktop/contributing-and-collaborating-using-github-desktop/cloning-and-forking-repositories-from-github-desktop)!
-   Using the command line:
    
    -   [Fork the repo](https://docs.github.com/en/github/getting-started-with-github/fork-a-repo#fork-an-example-repository)  so that you can make your changes without affecting the original project until you're ready to merge them.
-   GitHub Codespaces:
    
    -   [Fork, edit, and preview](https://docs.github.com/en/free-pro-team@latest/github/developing-online-with-codespaces/creating-a-codespace)  using  [GitHub Codespaces](https://github.com/features/codespaces)  without having to install and run the project locally.

3.  Install or update to  **Node.js v16**. 
    
4.  Create a working branch and start with your changes!
    

### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#commit-your-update)Commit your update

Commit the changes once you are happy with them. See  [Atom's contributing guide](https://github.com/atom/atom/blob/master/CONTRIBUTING.md#git-commit-messages)  to know how to use emoji for commit messages.

Once your changes are ready, don't forget to  [self-review](https://github.com/github/docs/blob/main/contributing/self-review.md)  to speed up the review process⚡.

### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#pull-request)Pull Request

When you're finished with the changes, create a pull request, also known as a PR.

-   Fill the "Ready for review" template so that we can review your PR. This template helps reviewers understand your changes as well as the purpose of your pull request.
-   Don't forget to  [link PR to issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/linking-a-pull-request-to-an-issue)  if you are solving one.
-   Enable the checkbox to  [allow maintainer edits](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/allowing-changes-to-a-pull-request-branch-created-from-a-fork)  so the branch can be updated for a merge. Once you submit your PR, a Docs team member will review your proposal. We may ask questions or request for additional information.
-   We may ask for changes to be made before a PR can be merged, either using  [suggested changes](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/incorporating-feedback-in-your-pull-request)  or pull request comments. You can apply suggested changes directly through the UI. You can make any other changes in your fork, then commit them to your branch.
-   As you update your PR and apply changes, mark each conversation as  [resolved](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/commenting-on-a-pull-request#resolving-conversations).
-   If you run into any merge issues, checkout this  [git tutorial](https://lab.github.com/githubtraining/managing-merge-conflicts)  to help you resolve merge conflicts and other issues.

### [](https://github.com/github/docs/blob/main/CONTRIBUTING.md#your-pr-is-merged)Your PR is merged!

Congratulations  🎉🎉  The Matrix Development team thanks you  ✨.

Once your PR is merged, your contributions will be publicly visible on the  [Matrix Development website](https://matrixdev.xyz) and our Discord bot, Matrix Bot.

## Creating bot commands/event listeners/API routes
To get started, navigate to `server/src`. All command will be located under the `commands` folder, while all event listeners will be located under the `listeners` folder. If you want to create a new API router, they will be located in `API/routers`. Don't forget to register the routers in `API/API.ts` by importing the default router class and creating a new instance and passing the correct arguments to the constructor. Be sure to create a new instance in the `start()` function. When creating files, please remember to ensure they are TypeScript files and the first letter of each word is capitalized, and no file name must have spaces in them.

### API router structure
```ts
import { Application, Router, Request, Response } from  "express";
import  MatrixClient  from  "../../client/Client";
// You can import anything else you need

export  default  class  MemberRouter {
	protected  app: Application;
	protected  client: MatrixClient;
	protected  router: Router;
	// You can add other properties here too
	
	public  constructor(app: Application, client: MatrixClient) { // Add any other parameteres if you need
		this.app = app;
		this.client = client;
		this.router = Router();
		// You can define the extra properties you added

		this.app.use("/api/v1", this.router);
		this.router.get("API route (must start with /)", async (req: Request, res: Response) => {
			// Code here
		});

		// You can add other endpoints here too (POST or GET methods)
	});
};
```

### Command structure
When creating commands, they must be place under a sub-folder in the `command` folder representing the command's category. For example, a command that sends the user's avatar will be under the `images`  category, so therefore the command file must be place under the `images` folder. If a command category doesn't exist, you can create a sub folder. Ensure that the name is lowercase.
```ts
import { Message } from "discord.js";

import Command from "../../structures/Command";
import MatrixClient from "../../client/Client";

import { configOptions } from "../../client/Config";

// You can import anything else if you need
    
export default class CommandNameCommand extends Command {
	constructor() {
		super("Command name (use camel case naming convention)", {
			categoryID: "", // Folder command is under (must be capitalized
            channel: "all", // Type of channel command can be used in (guild, dm or all)
            cooldown: 0, // Cooldown down amount in seconds (must be a number, not a string)
            description: "", // Command description
            disabled: false, // Ignore this, leave this as false
            examples: [""], // Example usages of the command, for example: ["kick", "kick @Ascendus", "kick @Ascendus Because why not"]
            exceptions: { 
                ignoreCooldown: configOptions.owners, // Leave this
                ignorePermissions: configOptions.owners // And this alone
            }, 
            permissions: {
                clientPermissions: ["SEND_MESSAGES"], // The permissions required for the bot to run the command
                userPermissions: ["SEND_MESSAGES"] // The permissions required for the user to run the command
            },
            ownerOnly: false, // Whether the command can only be used by owners
            usage: "" // The command usage, for example for a kick command, it would be "kick <user> [reason]" (remember, <> for required arguments, [] for option arguments, | to divide several arguments)
        });
    };

    public async exec(client: MatrixClient, message: Message, args: string[], Discord: typeof import("discord.js")): Promise<void> { 
        // Leave the parameters
        try {
              // Execute your code inside here.
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ MatrixClient ] ${error.stack}`);
        };
    };
};
```

### Listener structure
Event listener files go directly under the `listeners` folder, but the same naming conventions apply.
```ts
import Listener from "../structures/Listener";
import MatrixClient from "../client/Client";

export default class EventNameListener extends Listener {
    public constructor() {
        super("Event name", {
            categoryID: "client", // Leave this
            emitter: "client", // And this alone
            name: "ready" // Event name
        });
    };

    public async exec(client: MatrixClient): Promise<void> {
        try {
            // Execute your code inside here.
        } catch (error) {
            return console.log(`${client.util.getTime()} | [ Matrix Client ]: ${error.stack}`);
        };
    };
};
```

## Creating website pages/components
All pages will be located under the `pages` folder in the `client` folder. You can create a new JavaScript file with the name of the page to begin coding a new page. Components will be located under the `components` folder, and you can crate new JavaScript files with the name of the component to begin creating components. If you think the component being created suits one of the sub folders that already exist in the `components` folder, feel free to move the component file there.

### Page structure
```ts
import React, { Component, Fragment } from "react";
import  Bacgkround1  from  "../components/svg/backgrounds/background1";
import  Footer  from  "../components/footer";
import  Header  from  "../components/header";
import  Meta  from  "../components/meta";
import  Nav  from  "../components/nav";

export default class PageName extends Component {
	state = {
		hasMounted: false,
		pending: true,
		user: null
		// You can add others here too
	};
	
	componentDidMount() {
		fetch("https://matrixwebsite.cssudii.tk/api/v1/oauth/details", {
			credentials: "include"
		})
			.then(res => res.json())
			.then(res => {
				if (!res) return this.setState({ pending: false });
				this.setState({
					pending: false,
					user: res.user
				});
			})
			.catch(() => this.setState({ pending: false }));
		
		this.setState(() => {
			return {
				hasMounted: true
			};
		});
		
		// You can add other things to do here
	};

	render() {
		return (
			<Fragment>
				<Meta page="Page name (must be capitalized)" description="Page description" imageSource="URL or path to image representing the page"/> // The SEO data for the website
				<main>
					<Bacgkround1 />
					<Nav page="Page name (must be lowercase)"  user={this.state.user} />
					<Header page="Header title"  startOfDescription="Start of header description "  highlightedText="highlighted text"  endOfDescription="End of starter description" />
					// You can add the rest of the website content here
				</main>
			</Fragment>
		);
	};
};
```

### Component structure
```ts
import  React, { Component, Fragment } from  "react";

export default class ComponentName extends Component {
	render() {
		return (
			<Fragment>
				// Component code here
			</Fragment>
		);
	};
};
```


## Resources
* [discord.js documentation](https://discord.js.org/#/docs/main/stable/general/welcome)
* [discord.js guide](https://discordjs.guide/)
* [express.js guide (for API routes)](https://expressjs.com/en/guide/routing.html)
* [TypeScript documentation](https://www.typescriptlang.org/docs/)
* [JavaScript documentation (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
* [NodeJS documentation](https://nodejs.org/en/docs/)
* [React documentation](https://reactjs.org/docs/getting-started.html)
* [NextJS documentation](https://nextjs.org/docs)
* [node-fetch](https://www.npmjs.com/package/node-fetch)
* [Matrix Development website](https://matrixdev.xyz)

If you need any help, free to contact the head developer, Ascendus#6316.