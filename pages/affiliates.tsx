import type { NextPage } from "next";

import { PageContainer } from "components/layout/containers";
import { PageSection } from "components/layout/sections";
import metadata from "lib/data/metadata.json";

const Affiliates: NextPage = (): JSX.Element => {
	return (
		<PageContainer nav footer metadata={metadata["affiliates"]}>
			<PageSection color="light" padding type="row">
				<p className="text-3xl font-black tracking-tighter dark:text-mtxWhite">
					👀 Nothing to see here. Keep an eye out for updates on this
					page!
				</p>
			</PageSection>
		</PageContainer>
	);
};

export default Affiliates;
