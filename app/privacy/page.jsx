import LegalPage from "@/Component/legal/LegalPage";
import { privacyPolicy, termsOfService } from "@/data/legal";

export const metadata = {
  title: "Privacy Policy · XiviaSoft",
  description: "How XiviaSoft collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} otherDoc={termsOfService} />;
}
