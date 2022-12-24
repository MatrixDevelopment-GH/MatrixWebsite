import { Icon, Image } from "../Next";
import type { NextComponent } from "../../../types/main";

import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";

interface ReviewCardProps {
    text: string;
    name: string;
    iconURL: string;
    role: string;
}

export const ReviewCard: NextComponent<ReviewCardProps> = ({
    text,
    name,
    iconURL,
    role
}: ReviewCardProps): JSX.Element => {
    return (
        <div className="flex justify-center items-center w-full md:w-[45%] lg:w-[45%] py-8 px-5 h-max bg-white rounded-md">
            <div className="flex flex-row justify-evenly items-start w-full gap-x-3">
                <Icon
                    icon={faQuoteLeft}
                    className="h-8 text-mtxLightBlue -mt-5"
                />

                <div className="flex flex-col justify-center items-start text-left w-4/5 gap-y-3">
                    <p className="text-xs text-gray-800">{text}</p>
                    <span className="text-xs font-semibold text-black">
                        {name}{" "}
                        <span className="font-normal text-gray-800">
                            {" "}
                            - {role}
                        </span>
                    </span>
                </div>

                <Image
                    src={iconURL}
                    width={64}
                    height={64}
                    className="rounded-full"
                    alt={name}
                />
            </div>
        </div>
    );
};
