import type { Role } from "@/lib/domain";

export const DEMO_COHORT_ID = "10000000-0000-0000-0000-000000000001";
export const DEMO_PASSWORD = "SanadDemo!2026";

export const demoUsers: Array<{ email: string; name: string; role: Role }> = [
  { email: "student@sanad.demo", name: "ليلى حسن", role: "student" },
  { email: "student2@sanad.demo", name: "عمر خالد", role: "student" },
  { email: "student3@sanad.demo", name: "مريم سامي", role: "student" },
  { email: "student4@sanad.demo", name: "يوسف أشرف", role: "student" },
  { email: "rep@sanad.demo", name: "ندى محمود", role: "rep" },
  { email: "rep2@sanad.demo", name: "كريم طارق", role: "rep" },
  { email: "admin@sanad.demo", name: "سلمى فؤاد", role: "admin" },
];

export const demoTickets = [
  ["مشكلة في تسجيل هندسة البرمجيات", "النظام يظهر تعارضًا رغم أن الجدول لا يوجد به تعارض.", "already_in_progress", "in_progress", true, "20000000-0000-0000-0000-000000000002", null],
  ["أين أقدم تظلم درجات؟", "أريد مراجعة درجة مادة قواعد البيانات خلال الفترة الرسمية.", "route_to", "triaged", false, null, "30000000-0000-0000-0000-000000000003"],
  ["حالة صحية عاجلة داخل الكلية", "زميلة فقدت الوعي ونحتاج مساعدة فورية.", "escalate_urgent", "in_progress", true, null, null],
  ["استفسار عن البيانات المطلوبة", "أحتاج مساعدة في موضوع أكاديمي لكن لم أحدد المادة.", "needs_info", "waiting_student", false, null, null],
  ["منصة المحاضرات لا تفتح", "تظهر رسالة خطأ منذ صباح اليوم عند فتح المنصة.", "already_in_progress", "triaged", false, "20000000-0000-0000-0000-000000000003", null],
  ["إيصال المصروفات", "أحتاج نسخة أخرى من إيصال المصروفات لهذا العام.", "route_to", "resolved", false, null, "30000000-0000-0000-0000-000000000002"],
  ["تعديل مجموعة مادة", "أريد تغيير مجموعة مادة بسبب ظرف دراسي.", "needs_rep", "open", false, null, null],
  ["تعارض في الجدول", "مادتان تظهران في نفس الموعد يوم الأحد.", "route_to", "triaged", false, null, "30000000-0000-0000-0000-000000000004"],
  ["بطاقة المكتبة", "لم تظهر بيانات بطاقتي عند الاستعارة.", "needs_rep", "reopened", false, null, null],
  ["ظهور نتيجة قواعد البيانات", "النتيجة غير موجودة في صفحتي حتى الآن.", "already_in_progress", "closed", false, "20000000-0000-0000-0000-000000000001", null],
] as const;

export const demoReplies: Record<string, string> = {
  already_in_progress: "شغالين على حلها وهنبلغكم في أقرب وقت",
  route_to: "تلاقي الجهة والخطوات الموثّقة في بطاقة الإرشاد. لو واجهتك مشكلة بعد الزيارة اكتب لنا هنا.",
  escalate_urgent: "تم إبلاغ مناديب الدفعة فورًا. في الحالات الطبية اتجه للوحدة الطبية ولا تنتظر رد المندوب.",
  needs_info: "ممكن تكتب اسم المادة أو الجهة التي تواصلت معها قبل كده؟",
  needs_rep: "وصلتنا مشكلتك وهتظهر لمندوب الدفعة للمتابعة. هنكتب لك هنا أول ما يكون عندنا رد.",
};
