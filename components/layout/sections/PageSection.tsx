import Format from "lib/format";
import type { NextComponent, PropsWithChildren } from "typings";

type PageSectionProps = PropsWithChildren<{
	color: "light" | "dark";
	id?: string;
	padding?: boolean;
	type: "row" | "col";
}>;

export const PageSection: NextComponent<PageSectionProps> = ({
	children,
	className,
	color,
	style,
	id,
	padding,
	type
}: PageSectionProps): JSX.Element => {
	const paddingClass: string = padding
		? `py-20 lg:py-10 ${
				type === "row" ? "px-10" : "px-10 md:px-20"
		  } gap-y-16`
		: "";

	return (
		<div
			className={Format.classname(
				`min-h-screen w-full flex flex-${type} flex-wrap justify-center items-center content-center ${
					color === "dark" ? "bg-gray-100 dark:bg-mtxDarkGray" : ""
				} ${paddingClass}`,
				className
			)}
			style={style}
			id={id}
		>
			{children}
		</div>
	);
};
