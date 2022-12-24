import type {
    GenericPropsWithChildren,
    NextComponent,
    TypeUnion
} from "../../../types/main";

type PageSectionProps = TypeUnion<
    GenericPropsWithChildren,
    { id?: string; padding?: boolean }
>;

export const PageSection: NextComponent<PageSectionProps> = ({
    children,
    className,
    style,
    id,
    padding
}: PageSectionProps): JSX.Element => {
    return padding ? (
        <div
            className={
                className +
                " " +
                "min-h-screen w-full flex flex-row justify-center items-center content-center py-20 lg:py-10 px-10 gap-y-16 flex-wrap"
            }
            style={style}
            id={id}>
            {children}
        </div>
    ) : (
        <div
            className={
                className +
                " " +
                "min-h-screen w-full flex flex-row flex-wrap justify-center items-center content-center"
            }
            style={style}
            id={id}>
            {children}
        </div>
    );
};
