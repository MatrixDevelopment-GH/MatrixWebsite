import { Footer } from "./Footer";
import type { GenericPropsWithChildren, NextComponent, TypeUnion } from "../../types/main";
import { MetaData, MetaDataProps } from "./MetaData";
import { Navigation } from "./Navigation";

type PageContainerProps = {
    metadata: MetaDataProps;
    nav?: boolean;
    footer?: boolean;
};

export const PageContainer: NextComponent<TypeUnion<GenericPropsWithChildren, PageContainerProps>> = ({ children, className, style, metadata, nav, footer }: TypeUnion<GenericPropsWithChildren, PageContainerProps>): JSX.Element => {
    return (
        <div className={"flex flex-col flex-wrap gap-y-0" + " " + className} style={style} id="ctx">
            <MetaData {...metadata} />
            {nav && <Navigation />}
            <main className="bg-mtxWhite dark:bg-mtxGray flex flex-col hover:cursor-default justify-center" id="content">
                {children}
            </main>
            {footer && <Footer />}
        </div>
    );
};