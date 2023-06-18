import type { NextComponent, PropsWithChildren } from "typings";

type CallToActionProps = PropsWithChildren<{ id?: string }>;

export const CallToAction: NextComponent<CallToActionProps> = ({
	children,
	className,
	style,
	id
}: CallToActionProps): JSX.Element => {
	return (
		<div
			className={
				className +
				" " +
				"text-center h-96 w-full flex flex-col gap-y-8 justify-center items-center content-center flex-wrap px-10"
			}
			style={style}
			id={id}
		>
			{children}
		</div>
	);
};
