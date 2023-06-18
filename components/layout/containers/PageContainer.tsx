import { MetaData, MetaDataProps } from "components/layout/MetaData";
import { Footer, Navigation } from "components/layout/navigation";
import type { NextComponent, PropsWithChildren } from "typings";

type PageContainerProps = PropsWithChildren<{
	metadata?: MetaDataProps;
	nav?: boolean;
	footer?: boolean;
}>;

export const PageContainer: NextComponent<PageContainerProps> = ({
	children,
	className,
	style,
	metadata,
	nav,
	footer
}: PageContainerProps): JSX.Element => {
	return (
		<div
			className={
				className +
				" " +
				"flex flex-col flex-wrap gap-x-0 gap-y-0 w-full justify-center items-center"
			}
			style={style}
			id="ctx"
		>
			{metadata && <MetaData {...metadata} />}
			{nav && <Navigation />}
			<main
				className="bg-mtxWhite dark:bg-mtxGray flex flex-col hover:cursor-default w-full"
				id="content"
			>
				{children}
			</main>
			{footer && <Footer />}
		</div>
	);
};
