import { Image, Link } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";

import { meta } from "../../lib/constants";

export const Navigation: NextComponent = (): JSX.Element => {
    return (
        <nav className="fixed top-0 w-full px-7 py-5 flex flex-row justify-between items-center font-segoe" style={{ zIndex: 1002 }}>
            <div className="flex flex-row justify-start items-center font-semibold text-mtxGray gap-x-3">
                <Image src={meta.icon} height={30} width={30} className="fill-current h-8 w-8 mr-2 text-black" alt="Matrix Development logo" />
                Matrix Development
            </div>

            <ul className="inline list-none text-mtxGray">
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Home</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">About</li>
                </Link>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Partners</li>
                </Link>
                <li className="inline-block mr-10 cursor-pointer">Applications</li>
                <Link href="/" passHref>
                    <li className="inline-block mr-10 cursor-pointer">Resources</li>
                </Link>
            </ul>

            <Link href="/api/oauth/login">
                <button className="inline-block tracking-wide px-6 py-2 text-xs leading-6 text-center text-mtxGray font-extrabold transition bg-white rounded-full shadow ripple hover:shadow-lg hover:bg-white-800 hover:text-mtxBlue focus:outline-none">
                    Login
                </button>
            </Link>
        </nav>
    );
};