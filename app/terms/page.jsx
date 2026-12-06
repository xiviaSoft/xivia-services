import LegalPage from "@/Component/legal/LegalPage";
import { privacyPolicy, termsOfService } from "@/data/legal";

export const metadata = {
  title: "Terms of Service · XiviaSoft",
  description: "The terms that govern your use of the XiviaSoft website.",
};

export default function TermsPage() {
  return <LegalPage doc={termsOfService} otherDoc={privacyPolicy} />;
}
