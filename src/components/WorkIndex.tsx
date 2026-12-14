import { companyTabsCopy } from "../../content/company-tabs";
import type { CompanyTab } from "../lib/company-tabs";
import { CompanyTabs } from "./work/CompanyTabs";

// /work/: the same company tabs as the home page (same `?company=` param) under the page heading.
export function WorkIndex({ tabs }: { tabs: CompanyTab[] }) {
  return (
    <main id="main" className="container-page flex-1 py-16 md:py-24">
      <header className="mb-4">
        <h1 className="font-display font-black text-h1 text-fg leading-[1.08]">{companyTabsCopy.workHeading}</h1>
      </header>
      <CompanyTabs tabs={tabs} />
    </main>
  );
}
