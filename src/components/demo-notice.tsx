import { FlaskConical } from "lucide-react";
import { useLocale } from "@/lib/i18n";

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  const { pick } = useLocale();
  return (
    <div className="flex items-start gap-2 rounded-xl border border-warning/30 bg-warning/10 px-3 py-2 text-xs leading-relaxed text-foreground">
      <FlaskConical className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
      <p>
        <strong>{pick("نسخة تجريبية — ", "Demo — ")}</strong>
        {pick(
          compact ? "لا تدخل بيانات شخصية حقيقية." : "لا تدخل بيانات شخصية حقيقية. البيانات هنا وهمية، وقد تستخدم Google النصوص لتحسين منتجاتها في الباقة المجانية.",
          compact ? "Do not enter real personal data." : "Do not enter real personal data. All records are fake, and Google's free tier may use prompts to improve its products.",
        )}
      </p>
    </div>
  );
}
