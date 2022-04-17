<br />
<br />
<div align="center">
    <a href="https://github.com/MatrixDevelopment-GH/MatrixWebsite">
        <img src="public/assets/img/WBqMzVRDbehc3OgB85SVKC7YlfPJ3Kvf.png" alt="Matrix Website banner" width="80%" style="max-width: 80%">
    </a>
</div>
<br />
<br />
<div align="center">
    <a href="https://github.com/MatrixDevelopment-GH/MatrixWebsite/releases">
        <img src="https://img.shields.io/badge/Release-v3.0.0-blue?style=for-the-badge&logo=github" alt="Version" />
    </a>
    <a href="https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/LICENSE.md">
        <img src="https://img.shields.io/badge/License-GPL--3.0-brightgreen?style=for-the-badge&logo=github" alt="License" />
    </a>
    <a href="https://github.com/MatrixDevelopment-GH/MatrixWebsite/search?l=typescript">
        <img src="https://img.shields.io/badge/Language-TypeScript-blue?style=for-the-badge&logo=typescript" alt="Top Language" />
    </a>
</div>

<br />

## About
Welcome to the GitHub repository for the official website for [**Matrix Development**](https://github.com/MatrixDevelopment-GH) written in TypeScript using [NextJS](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). If contributing to the repository, please ensure you have prior knowledge in TypeScript/CSS and responsive web design (media queries and flexbox) and of React and/or NextJS and Tailwind CSS. This repository is primarily maintained by [unk0wn](https://github.com/unkn0wnF). 

You can view any changes made to the repository in [#website-changelogs](https://discord.com/channels/755687537753718815/896253256626483211).
You can view the website deployments at https://vercel.com/matrix-development/matrix-website.

## Features
* Written in TypeScript/TSX
* Uses NextJS, framework for ReactJS
* Used Tailwind CSS for styling
* Next-Auth for Discord authentication
* Custom built-in API with ratelimiting and authentication

## Workflows
This repository current does not use any workflows.

You can view the full list of worklows [here](https://github.com/MatrixDevelopment-GH/MatrixWebsite/actions).

## Installation
**NodeJS v17 or higher is required. Please use yarn for installing packages, as using NPM will cause conflict warnings.**
If you do accidentally run `npm install`, delete the `package-lock.json` file generated. If you do not have yarn installed, run `npm i yarn --save-dev -g`. You can learn more about yarn [here](https://yarnpkg.com/).
```bash
# Installs depedencies specified in package.json
yarn install --check-files
```
Note: you may get an error about engines while trying to install/uninstall packages. If this occurs, add the `--ignore-engines` flag to the command.

## Getting started
First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing pages (pages folder) and components (componenents folder). The page auto-updates as you edit files within the project ffolder..

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Scripts
* `npm run prisma:generate` - Runs `npx prisma generate` (Ignore, can use if you know what it is)
* `npm run db:push` - Runs `npx prisma db push`, which imposes schema file on other schema files connected to the same data base
* `npm run db:pull` - Runs `npx prisma db pull`, which fetches schema file from other schema files connected to the same data base
* `npm run dev` - Runs `dotenv -e .env.local next dev`, which starts the website on the development server (http://localhost:3000)
* `npm run lint` - Runs ESLInt
* `npm run build` -  Runs `next build`, only for production deployment
* `npm run start` -  Runs `next start`

## Learn More
To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!    

To learn more about Tailwind CSS, take a look at the following resources:

- [Tailwind CSS Website](https://tailwindcss.com/) - the official Tailwind website
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS

Feel free to check out [Traversy Media](https://www.youtube.com/channel/UC29ju8bIPH5as8OGnQzwJyA), a YouTube channel which provides free, interactive web development tutorials.

## Deployment
As you commit changes to the repository, the Vercel integration will automatically detect these changes and attempt to deploy the website on [Vercel](https://vercel.com/matrix-development/matrix-website). In this case that you do not have access, please wait patiently permission is granted for the deployment to occur. Deployment messages will show in [#website-changelogs](https://discord.com/channels/755687537753718815/896253256626483211).

## Contributing
If you have any issues/bus or security vulnerabilites to report, you can head over to the [issues page](https://github.com/MatrixDevelopment-GH/MatrixWebsite/issues).
If you'd like to contribute to the repository, feel free to open a [pull request](https://github.com/MatrixDevelopment-GH/MatrixWebsite/pulls).

To learn more about contributing, you can check out the [contributing guide](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CONTRIBUTING.md). Please ensure all contributions follow the [code of conduct](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CODE_OF_CONDUCT.md). You can view the secruity policy [here](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/SECURITY.md).

## Useful Links
* [Repository Homepage](https://github.com/MatrixDevelopment-GH/MatrixWebsite)
* [Website](https://matrixdev.xyz)
* [Issues Page](https://github.com/MatrixDevelopment-GH/MatrixWebsite/issues)
* [Pull Requests](https://github.com/MatrixDevelopment-GH/MatrixWebsite/pulls)
* [Workflows](https://github.com/MatrixDevelopment-GH/MatrixWebsite/actions)
* [Project Board](https://github.com/MatrixDevelopment-GH/MatrixWebsite/1)
* [License](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/LICENSE)
* [Code of Conduct](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CODE_OF_CONDUCT.md)
* [Contributing Guide](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CONTRIBUTING.md)
* [Security Policy](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/SECURITY.md)
* [Owners](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CODEOWNERS)
* [Next.js](https://nextjs.org)
* [React](https://reactjs.org)
* [Tailwind CSS](https://tailwindcss.com)
* [Next-Auth](https://next-auth.js.org)

## Help
If you need help, feel free to reach out to [unkn0wn](https://github.com/unkn0wnF), in the [server](https://matrixdev.xyz/discord) or in a Matrix group chat. You can always check out the [contributing guide](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/.github/CONTRIBUTING.md) if you're stuck.

## License
Copyright © 2022 [Matrix Development](https://github.com/MatrixDevelopment-GH).
This project is licensed under the [GPL-3.0 License](https://github.com/MatrixDevelopment-GH/MatrixWebsite/blob/main/LICENSE).
