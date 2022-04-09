import type { ReactNode } from "react";
import type { NextComponent } from "../../../types/main";

export const FeatureContainer: NextComponent<{ children: ReactNode }> = ({ children }: { children: ReactNode }): JSX.Element => {
    return <div className="flex flex-row flex-wrap justify-start gap-y-20 w-full px-0 lg:px-20 pb-20">
        {children}
    </div>
}