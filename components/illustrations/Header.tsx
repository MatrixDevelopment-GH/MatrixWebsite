import type { NextComponent } from "../../types/main";
import { Image } from "../../lib/next/components";

type HeaderProps = {
    className?: string;
    height: string | number;
    width: string | number;
}

export const Header: NextComponent<HeaderProps> = ({ className, height, width }: HeaderProps): JSX.Element => {
    return (
        <Image src="/assets/img/oV968dZaoiN3vlNx0n7DyVbPqJSBlWSr.svg" alt="" className={className} height={height} width={width}  />
    );
};