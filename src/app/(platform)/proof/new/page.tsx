import { PageTitle } from "@/components/shared/page-title";
import { Card } from "@/components/ui/card";
import { ProofForm } from "@/features/proof/proof-form";

export default function SubmitProofPage() {
  return (
    <div className="space-y-6">
      <PageTitle title="Submit proof" subtitle="Attach progress evidence with text, image, or video." />
      <Card>
        <ProofForm />
      </Card>
    </div>
  );
}
