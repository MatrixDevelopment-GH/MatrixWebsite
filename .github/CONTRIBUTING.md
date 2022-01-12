# Welcome to the Matrix Website contributing guide
Thank you for investing your time in contributing to our project! Any contribution you make will be reflected on our [website](https://matrixdev.xyz) and in [#website-changelogs](https://discord.com/channels/755687537753718815/896253256626483211).

Read our [Code of Conduct](https://github.com/MatrixDevelopment-GH/MatrixWebsite/tree/main/.github/CODE_OF_CONDUCT.md) to keep our community approachable and respectable.

In this guide you will get an overview of the contribution workflow from opening an issue, creating a PR, reviewing, and merging the PR.

Use the table of contents icon on the top left corner of this document to get to a specific section of this guide quickly.

To run the website on the development server, run `npm run dev` (hosted on localhost:80). To build, run `npm run build`.

Please ensure you have also read the [README file](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/README.md), as imporant information is also listed there.

## New contributor guide
To get an overview of the project, read the [README](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/README.md). Here are some resources to help you get started with open source contributions:

-   [Finding ways to contribute to open source on GitHub](https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github)
-   [Set up Git](https://docs.github.com/en/get-started/quickstart/set-up-git)
-   [GitHub flow](https://docs.github.com/en/get-started/quickstart/github-flow)
-   [Collaborating with pull requests](https://docs.github.com/en/github/collaborating-with-pull-requests)

## Getting started
To navigate our codebase with confidence, see [the introduction to working in the docs repository](https://github.com/github/docs/blob/main/contributing/working-in-docs-repository.md) 🎊. For more information on how we write our markdown files, see [the GitHub Markdown reference](https://github.com/github/docs/blob/main/contributing/content-markup-reference.md).

Check to see what [types of contributions](https://github.com/github/docs/blob/main/contributing/types-of-contributions.md) we accept before making changes. Some of them don't even require writing a single line of code ✨.

### Issues
#### [Create a new issue](https://github.com/github/docs/blob/main/CONTRIBUTING.md#create-a-new-issue)
If you find any issues, security vulnerabilities or have a feature request, you can open a new issue using a relevant [issue form](https://github.com/MatrixDevelopment-GH/MatrixWebsite/issues/new).

#### [Solve an issue](https://github.com/github/docs/blob/main/CONTRIBUTING.md#solve-an-issue)
Scan through our [existing issues](https://github.com/MatrixDevelopment-GH/MatrixWebsite/issues) to find one that interests you. You can narrow down the search using  `labels` as filters. See  Labels](https://github.com/github/docs/blob/main/contributing/how-to-use-labels.md) for more information. Issues will normally be assigned to Ascendus or Lucaslah, the main maintainers. If you find an issue to work on, you are welcome to open a PR with a fix.

### Creating pages/components
You can find the page files under the `pages` directory. We use class components instead of function components. Please remember to use tab indentations, semi-colons at the end of single lines and use single line imports.

You can find the component files under the `components` directory. These also use class components instead of function components, and the same syntax conventions as above apply. 

Any assets (images, fonts, audio files) can be placed under the `public` directory. You can access the files via `/images/my-image`, `/fonts/my-font` and `/audio/my-audio`. Note that you do not need to include `public` and the paths must start with `/`. You can add/remmove partnerships in `data/partners`, but otherwise pelase leave any other files alone.

### Make Changes
#### [Make changes in the UI](https://github.com/github/docs/blob/main/CONTRIBUTING.md#make-changes-in-the-ui)
Click the edit icon at the top right of any file to edit the file. This takes you to the file where you can make your changes and [create a pull request](https://github.com/github/docs/blob/main/CONTRIBUTING.md#pull-request) for a review.

[![](https://github.com/github/docs/raw/main/assets/images/contribution_cta.png)](https://github.com/github/docs/blob/main/assets/images/contribution_cta.png)

#### [Make changes locally](https://github.com/github/docs/blob/main/CONTRIBUTING.md#make-changes-locally)

1.  [Install Git LFS](https://docs.github.com/en/github/managing-large-files/versioning-large-files/installing-git-large-file-storage).
    
2.  Fork the repository.
    

-   Using GitHub Desktop:
    
    -   [Getting started with GitHub Desktop](https://docs.github.com/en/desktop/installing-and-configuring-github-desktop/getting-started-with-github-desktop)  will guide you through setting up Desktop.
    -   Once Desktop is set up, you can use it to  [fork the repo](https://docs.github.com/en/desktop/contributing-and-collaborating-using-github-desktop/cloning-and-forking-repositories-from-github-desktop)!
-   Using the command line:
    
    -   [Fork the repo](https://docs.github.com/en/github/getting-started-with-github/fork-a-repo#fork-an-example-repository)  so that you can make your changes without affecting the original project until you're ready to merge them.
-   GitHub Codespaces:
    
    -   [Fork, edit, and preview](https://docs.github.com/en/free-pro-team@latest/github/developing-online-with-codespaces/creating-a-codespace)  using  [GitHub Codespaces](https://github.com/features/codespaces)  without having to install and run the project locally.

3.  Install or update to  **Node.js v17** if you haven't already.  
    
4.  Create a working branch and start with your changes!
    

### [Commit your update](https://github.com/github/docs/blob/main/CONTRIBUTING.md#commit-your-update)
Commit the changes once you are happy with them. See [Atom's contributing guide](https://github.com/atom/atom/blob/master/CONTRIBUTING.md#git-commit-messages) to know how to use emoji for commit messages.

Once your changes are ready, don't forget to [self-review](https://github.com/github/docs/blob/main/contributing/self-review.md) to speed up the review process⚡.

### [Pull Request](https://github.com/github/docs/blob/main/CONTRIBUTING.md#pull-request)
When you're finished with the changes, create a pull request, also known as a PR.

-   Fill the "Ready for review" template so that we can review your PR. This template helps reviewers understand your changes as well as the purpose of your pull request.
-   Don't forget to  [link PR to issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/linking-a-pull-request-to-an-issue)  if you are solving one.
-   Enable the checkbox to  [allow maintainer edits](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/allowing-changes-to-a-pull-request-branch-created-from-a-fork)  so the branch can be updated for a merge. Once you submit your PR, a Docs team member will review your proposal. We may ask questions or request for additional information.
-   We may ask for changes to be made before a PR can be merged, either using  [suggested changes](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/incorporating-feedback-in-your-pull-request)  or pull request comments. You can apply suggested changes directly through the UI. You can make any other changes in your fork, then commit them to your branch.
-   As you update your PR and apply changes, mark each conversation as  [resolved](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/commenting-on-a-pull-request#resolving-conversations).
-   If you run into any merge issues, checkout this  [git tutorial](https://lab.github.com/githubtraining/managing-merge-conflicts)  to help you resolve merge conflicts and other issues.

### [Your PR is merged!](https://github.com/github/docs/blob/main/CONTRIBUTING.md#your-pr-is-merged)

Congratulations 🎉🎉 The Matrix Development team thanks you ✨.

Once your PR is merged, your contributions will be publicly visible on the  [Matrix Development website](https://matrixdev.xyz) and our Discord bot, Matrix Bot.

## Creating bot commands/event listeners/API routes
To get started, navigate to `server/src`. All command will be located under the `commands` folder, while all event listeners will be located under the `listeners` folder. If you want to create a new API router, they will be located in `API/routers`. Don't forget to register the routers in `API/API.ts` by importing the default router class and creating a new instance and passing the correct arguments to the constructor. Be sure to create a new instance in the `start()` function. When creating files, please remember to ensure they are TypeScript files and the first letter of each word is capitalized, and no file name must have spaces in them.


## Resources
* [JavaScript documentation (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
* [NodeJS documentation](https://nodejs.org/en/docs/)
* [Tailwind CSS documentation](https://tailwindcss.com/docs)
* [Tailwind CSS with Next.js](https://tailwindcss.com/docs/guides/nextjs)
* [React documentation](https://reactjs.org/docs/getting-started.html)
* [NextJS documentation](https://nextjs.org/docs)
* [Matrix Development website](https://matrixdev.xyz)
* [Matrix Development Vercel page](https://vercel.com/matrix-development/matrix-website)
* [Website changelogs channel](https://discord.com/channels/755687537753718815/896253256626483211)