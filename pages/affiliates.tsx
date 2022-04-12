import type { NextPage } from "next";
import { PageContainer } from "../components/layout/PageContainer";
import { PageSection } from "../components/layout/PageSection";

import metadata from "../lib/data/meta.json";

const Affiliates: NextPage = () => {
    return (
        <PageContainer nav footer metadata={metadata["affiliates"]}>
            <PageSection padding>
                <p className="text-3xl font-black tracking-tighter dark:text-mtxWhite">👀 Nothing to see here. Keep an eye out for updates on this page!</p>
            </PageSection>
        </PageContainer>
    );
};

export default Affiliates;