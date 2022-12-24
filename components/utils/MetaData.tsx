import { Head } from "../layout/Next";
import type { NextComponent } from "../../types/main";

import { meta } from "../../lib/constants";

export type MetaDataProps = {
    title: string;
    description: string;
    image?: string;
};

export const MetaData: NextComponent<MetaDataProps> = ({
    title,
    description,
    image
}: MetaDataProps): JSX.Element => {
    return (
        <Head>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="robots" content="all" />
            <meta name="DC.title" content={title} />
            <meta name="keywords" content={meta.keywords.join(", ")} />

            <meta name="theme-color" content={meta["theme-color"]} />
            <meta
                name="apple-mobile-web-app-status-bar-style"
                content={meta["theme-color"]}
            />
            <meta
                name="msapplication-navbutton-color"
                content={meta["theme-color"]}
            />

            <meta property="og:type" content="website" />
            <meta property="og:url" content={meta.url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image || meta.image} />
            <meta property="og:site_name" content={meta["site-name"]} />

            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={meta.url} />
            <meta property="twitter:title" content={title} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image || meta.image} />

            <title>{title}</title>
            <link rel="icon" type={meta.iconType} href={meta.icon} />
            <link rel="shortcut icon" type={meta.iconType} href={meta.icon} />
            <link
                rel="apple-touch-icon"
                type={meta.iconType}
                href={meta.icon}
            />
        </Head>
    );
};
