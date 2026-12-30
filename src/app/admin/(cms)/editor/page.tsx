import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import EditorForm from "@/components/admin/EditorForm";

export const metadata = {
  title: "Blog Editor | Innovior CMS",
};

/**
 * Editor page — useSearchParams() lives inside EditorForm (client component),
 * so we wrap it in Suspense as required by the Next.js App Router spec.
 */
export default function EditorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      }
    >
      <EditorForm />
    </Suspense>
  );
}
