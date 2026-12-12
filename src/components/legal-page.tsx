import { PageIntro } from "@/components/page-intro";
import { EMAIL } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

type LegalPageKind = "privacy" | "cookies";

const privacyCopy = {
  ar: {
    eyebrow: "الخصوصية",
    title: "كيف نتعامل مع بياناتك.",
    copy: "توضح هذه الصفحة الفئات الأساسية للبيانات والخدمات التقنية المستخدمة في موقع Pixel & Code.",
    sections: [
      ["المسؤول عن البيانات", `Pixel & Code – FZCO. للأسئلة المتعلقة بالخصوصية تواصل مع ${EMAIL}.`],
      ["البيانات التي ترسلها", "عند استخدام نموذج التواصل تُرسل الاسم والبريد الإلكتروني والشركة ونوع المشروع والميزانية والوصف إلى فريقنا لمراجعة الطلب والرد عليه. لا تخزن صفحات الموقع هذه الرسائل في قاعدة بيانات خاصة بها."],
      ["مقدمو الخدمة", "تتم معالجة النموذج عبر Cloudflare وTurnstile، وتتم إرسال الرسائل عبر Resend إلى بريد Zoho الخاص بالشركة. قد تستخدم هذه الخدمات سجلات تقنية وأمنية وفق سياساتها."],
      ["التحليلات", "لا يتم تفعيل GA4 أو Microsoft Clarity قبل موافقتك على فئة التحليلات. قد تشمل البيانات مسارات الزيارات ومصدر الحملة ونوع الجهاز والتفاعل مع الصفحات، دون إرسال محتوى نموذج التواصل إلى التحليلات."],
      ["التسويق", "لا يتم تفعيل قياس إعلانات Google قبل موافقتك على فئة التسويق. تُستخدم أحداث القياس لفهم نتائج الحملات وليس لرفع بيانات الاتصال أو نص الرسائل."],
      ["حقوقك", "يمكنك سحب أو تعديل موافقة ملفات تعريف الارتباط في أي وقت من رابط إعدادات ملفات تعريف الارتباط في التذييل. يمكنك أيضاً طلب الوصول إلى بياناتك أو تصحيحها أو حذفها بالتواصل معنا."],
    ],
    review: "تنبيه: هذا إفصاح تقني وليس نصاً قانونياً نهائياً. يجب مراجعة الصياغة مع مستشار قانوني مختص قبل الاعتماد النهائي.",
  },
  en: {
    eyebrow: "Privacy",
    title: "How we handle your data.",
    copy: "This page explains the main data categories and technical services used by the Pixel & Code website.",
    sections: [
      ["Data controller", `Pixel & Code – FZCO. For privacy questions, contact ${EMAIL}.`],
      ["Information you submit", "When you use the contact form, your name, business email, company, project type, budget or timeline and project description are sent to our team to review and respond. The website does not store these messages in its own database."],
      ["Service providers", "The form is protected by Cloudflare Turnstile and processed through a Cloudflare Worker. Messages are delivered through Resend to the company's Zoho Mail account. These providers may process technical and security logs under their own policies."],
      ["Analytics", "GA4 and Microsoft Clarity are not activated until you consent to analytics. Analytics may include visited paths, campaign source, device category and page interaction. Contact-form content is never sent to analytics platforms."],
      ["Marketing", "Google Ads measurement is not activated until you consent to marketing. Conversion events are used to measure campaign outcomes and do not include contact details or message content."],
      ["Your choices", "You can withdraw or change cookie consent at any time using the Cookie settings link in the footer. You may also request access, correction or deletion of your information by contacting us."],
    ],
    review: "Notice: this is a technical disclosure, not final legal wording. The policy should be reviewed by qualified legal counsel before final adoption.",
  },
} as const;

const cookieCopy = {
  ar: {
    eyebrow: "ملفات تعريف الارتباط",
    title: "أنت تتحكم في التحليلات والتسويق.",
    copy: "يستخدم الموقع فئات منفصلة للتخزين الضروري والتحليلات والتسويق، مع إمكانية الرفض أو التخصيص.",
    sections: [
      ["ضروري", "مطلوب لتشغيل الموقع وتخزين قرار الموافقة وتفضيل اللغة وحماية نموذج التواصل. لا يمكن تعطيله."],
      ["التحليلات", "يسمح بتشغيل Google Analytics 4 وMicrosoft Clarity بعد الموافقة. نضبط Clarity لإخفاء الحقول النصية والبيانات الحساسة، ولا نرسل بيانات النموذج إلى التحليلات."],
      ["التسويق", "يسمح بتشغيل وسوم Google Ads وقياس التحويلات. يُستخدم حدث generate_lead بعد تأكيد نجاح نموذج التواصل فقط."],
      ["Consent Mode", "عند عدم الموافقة تكون قيم analytics_storage وad_storage وad_user_data وad_personalization مرفوضة. يتم تحديثها فقط وفق اختياراتك."],
      ["سحب الموافقة", "استخدم زر إعدادات ملفات تعريف الارتباط في تذييل الموقع لتعديل أو سحب الموافقة. يمكنك أيضاً حذف ملفات تعريف الارتباط من إعدادات المتصفح."],
    ],
    review: "تنبيه: يجب مراجعة تفاصيل المدة ومزودي الخدمة مع مستشار قانوني وباستخدام إعدادات GTM وGA4 وClarity الفعلية قبل النشر النهائي.",
  },
  en: {
    eyebrow: "Cookies",
    title: "You control analytics and marketing.",
    copy: "The website uses separate categories for necessary storage, analytics and marketing, with reject and customise options.",
    sections: [
      ["Necessary", "Required to run the site, remember your consent decision, retain language preference and protect the contact form. This category cannot be disabled."],
      ["Analytics", "Allows Google Analytics 4 and Microsoft Clarity after consent. Clarity is configured to mask text fields and sensitive content, and form data is not sent to analytics platforms."],
      ["Marketing", "Allows Google Ads tags and conversion measurement. The generate_lead event is emitted only after the contact Worker confirms a successful form submission."],
      ["Consent Mode", "When consent is denied, analytics_storage, ad_storage, ad_user_data and ad_personalization remain denied. They are updated only according to your selected preferences."],
      ["Withdrawing consent", "Use Cookie settings in the website footer to change or withdraw consent at any time. You can also remove cookies through your browser settings."],
    ],
    review: "Notice: retention periods and provider details should be reviewed by qualified legal counsel and against the live GTM, GA4 and Clarity settings before final publication.",
  },
} as const;

export function LegalPage({
  locale,
  kind,
}: {
  locale: Locale;
  kind: LegalPageKind;
}) {
  const content = kind === "privacy" ? privacyCopy[locale] : cookieCopy[locale];

  return (
    <>
      <PageIntro
        eyebrow={content.eyebrow}
        title={content.title}
        copy={content.copy}
      />
      <section className="page-section bg-surface">
        <div className="shell grid gap-10 lg:grid-cols-[.45fr_1.55fr]">
          <p className="text-xs text-muted">
            {locale === "ar"
              ? "آخر تحديث: ديسمبر 2026"
              : "Last updated: December 2026"}
          </p>
          <div className="grid gap-8">
            {content.sections.map(([title, copy], index) => (
              <article key={title} className="border-b border-line pb-8">
                <span className="text-[10px] text-accent">0{index + 1}</span>
                <h2 className="mt-3 text-2xl font-semibold text-ink">{title}</h2>
                <p className="mt-4 max-w-3xl text-[15px] leading-8 text-muted">{copy}</p>
              </article>
            ))}
            <p className="border-s-2 border-accent ps-4 text-sm leading-7 text-muted">
              {content.review}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
