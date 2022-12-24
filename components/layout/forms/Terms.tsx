import { Link } from "../Next";
import type { NextComponent } from "../../../types/main";

export const Terms: NextComponent = (): JSX.Element => {
    return (
        <>
            <div className="my-2 font-medium dark:text-mtxWhite flex flex-row gap-x-3 items-center justify-start">
                <input type="checkbox" required />
                Do you agree to our{" "}
                <Link href="/legal/terms" passHref>
                    <a className="underline p-0 m-0 -ml-1.5 -mr-2.5">terms</a>
                </Link>
                ?*
            </div>
        </>
    );
};
