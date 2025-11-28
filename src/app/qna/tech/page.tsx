// "use client";

// import Container from "@/components/layout/Container";


// export default function Tech() {
//     return (
//         <section>
//             <Container>
//                 <div className="p-[2rem] min-h-[calc(100vh-12rem)]">
//                     <h1 className="mb-6 text-3xl font-bold">Sap Tech  </h1>
//                 </div>
//             </Container>
//         </section>
//     );
// }


"use client";

import { useClientTranslation } from "@/i18n/hooks";
// import TablesExample from "@/app/TablesExample";
import CardExample from "../../CardExample";
import PaginationExample from "../../PaginationExample";
// import LayoutWrapper from "@/components/layout/LayoutWrapper";
import Container from "@/components/layout/Container";

export default function Home() {
    const { t } = useClientTranslation();

    return (
        <section>
            <Container>
                <h1 className="text-3xl font-bold">{t("common.brand.name")} test vu</h1>

                <div className="mt-8">
                    <PaginationExample />
                </div>

                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold">Table Examples</h2>
                    {/* <TablesExample /> */}
                </div>

                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold">Card Examples</h2>
                    <CardExample />
                </div>

                <div className="mt-8 mb-8">
                    <h2 className="mb-4 text-2xl font-bold">API Demo</h2>
                    <div className="rounded-lg border p-4 shadow-sm">
                        <p className="mb-4">
                            Check out our TanStack Query and Zustand store integration demo:
                        </p>
                        <a
                            href="/demo"
                            className="inline-block rounded bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
                        >
                            View API Demo
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    );
}
