import { Footer } from "../navigation/Footer";
import type {
    GenericPropsWithChildren,
    NextComponent,
    TypeUnion
} from "../../../types/main";
import { MetaData, MetaDataProps } from "../../utils/MetaData";
import { Navigation } from "../navigation/Navigation";

interface PageContainerProps {
    metadata?: MetaDataProps;
    nav?: boolean;
    footer?: boolean;
}

export const PageContainer: NextComponent<
    TypeUnion<GenericPropsWithChildren, PageContainerProps>
> = ({
    children,
    className,
    style,
    metadata,
    nav,
    footer
}: TypeUnion<GenericPropsWithChildren, PageContainerProps>): JSX.Element => {
    return (
        <div
            className={
                className +
                " " +
                "flex flex-col flex-wrap gap-x-0 gap-y-0 w-full justify-center items-center"
            }
            style={style}
            id="ctx">
            {metadata && <MetaData {...metadata} />}
            {nav && <Navigation />}
            <main
                className="bg-mtxWhite dark:bg-mtxGray flex flex-col hover:cursor-default w-full"
                id="content">
                {children}
            </main>
            {footer && <Footer />}
        </div>
    );
};
