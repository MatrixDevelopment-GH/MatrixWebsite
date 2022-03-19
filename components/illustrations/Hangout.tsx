import { Image } from "../../lib/next/components";
import type { NextComponent } from "../../types/main";

type HangoutProps = {
    className?: string;
};

export const Hangout: NextComponent<HangoutProps> = ({ className }: HangoutProps): JSX.Element => {
    return (    
        <div className={className}>
            <Image src="/assets/img/3mc0rfu8uf20fe9ruqfg240.svg" alt="Engage in our community environment with giveaways, events, self roles and much more." height={400} width={500} className="w-full" />
        </div>
    );
};