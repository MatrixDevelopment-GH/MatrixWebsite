import type { GenericPropsWithChildren, NextComponent, TypeUnion } from "../../types/main";

type CallToActionProps = TypeUnion<GenericPropsWithChildren, { id?: string; }>;

export const CallToAction: NextComponent<CallToActionProps> = ({ children, className, style, id }: CallToActionProps): JSX.Element => {
    return <div className={"text-center h-96 w-full bg-mtxWhite dark:bg-mtxGray flex flex-col gap-y-8 justify-center items-center content-center flex-wrap px-20" + " " + className} style={style} id={id}  data-aos="fade-up" data-aos-duration="1000">
        {children}
    </div>;
};