import { Icon } from "../../layout/Next";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

export const Description = () => (
    <div
        className="flex flex-col gap-y-5 dark:text-mtxWhite h-max text-center py-40 px-10 md:px-20 bg-gray-100 dark:bg-mtxDarkGray"
        id="intro"
        data-aos="fade-up"
        data-aos-duration="1000">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter w-full">
            The ultimate workspace experience.
        </h1>
        <p className="w-full">
            Being part of our awesome staff team here at Matrix Development
            doesn&apos;t just mean you gain higher roles. Staff here at Matrix
            also learn essential communications skills with both other staff
            members and server members, while establishing strong relationships
            with others creating memories they will cherish, learn to
            participate in a teamwork environment with other staff members of
            the same department, and much more.
        </p>
        <span
            className="flex flex-row gap-x-1 justify-center items-center mx-auto text-indigo-500 cursor-pointer hover:text-indigo-600"
            onClick={(): void =>
                window.scrollTo({
                    top: document.getElementById("departments")
                        ? (
                              document.getElementById(
                                  "departments"
                              ) as HTMLElement
                          ).offsetTop
                        : 0,
                    behavior: "smooth"
                })
            }>
            View departments <Icon icon={faArrowDown} className="h-4" />
        </span>
    </div>
);
