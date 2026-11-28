import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, FileSearch, MessagesSquare, Ticket } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Skeleton } from "@/components/Skeleton";
import { AskForm } from "@/components/questions/AskForm";
import { QUESTIONS_HREF, ASK_HREF, TRACK_HREF, askCopy, questionsCopy } from "@/content/questions";
import { lawyer } from "@/content/lawyer";
import { toPersianDigits } from "@/lib/format";
import { breadcrumbSchema } from "@/lib/schema";
import { freshFormToken } from "@/lib/questions/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: askCopy.metaTitle,
  description: askCopy.metaDescription,
  path: ASK_HREF,
});

/** The form with a timestamp signed now, for this visitor (see lib/questions/secure.ts). */
async function FreshAskForm() {
  await connection();
  return <AskForm token={freshFormToken()} />;
}

const trail = [
  { label: "خانه", href: "/" },
  { label: questionsCopy.heading, href: QUESTIONS_HREF },
  { label: "ثبت سؤال" },
];

function QuestionGuide() {
  return (
    <aside aria-label="راهنمای ثبت و پیگیری سؤال" className="overflow-hidden rounded-lg border border-line bg-surface lg:sticky lg:top-24">
      <div className="flex items-end justify-between gap-2 border-b border-line ps-5 sm:ps-6">
        <div className="py-5">
          <p className="text-sm text-muted">پاسخ‌گوی پرسش‌ها</p>
          <p className="mt-1 text-xl font-bold">{lawyer.name}</p>
          <p className="mt-1 text-sm text-muted">{lawyer.grade}</p>
          {lawyer.licenseLookupUrl && (
            <a href={lawyer.licenseLookupUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-ink hover:underline">
              پروانه {toPersianDigits(lawyer.licenseNumber)}
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
        <Image src={lawyer.photo.src} width={lawyer.photo.width} height={lawyer.photo.height} alt="" sizes="120px" className="h-40 w-28 shrink-0 object-cover object-top sm:w-32" />
      </div>
      <div className="bg-primary-soft p-5 sm:p-6">
        <h2 className="text-lg font-bold">بعد از ثبت سؤال چه می‌شود؟</h2>
        <ol className="mt-5">
          {[
            { icon: Ticket, title: "دریافت کد پیگیری", text: "کد را نگه دارید تا وضعیت سؤال را ببینید." },
            { icon: FileSearch, title: "بررسی توسط وکیل", text: "وکیل متن سؤال را برای پاسخ و انتشار بررسی می‌کند." },
            { icon: MessagesSquare, title: "مشاهده پاسخ", text: "پس از انتشار، از صفحه پیگیری به پاسخ دسترسی دارید." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="group flex gap-3">
              <div aria-hidden="true" className="flex shrink-0 flex-col items-center">
                <span className="grid size-9 place-items-center rounded-full border border-primary-line bg-surface text-primary-ink"><Icon className="size-4" /></span>
                <span className="w-px flex-1 bg-primary-line group-last:hidden" />
              </div>
              <div className="pb-5 group-last:pb-0">
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Link href={QUESTIONS_HREF} className="flex min-h-14 items-center gap-2 border-t border-line px-5 text-sm font-semibold text-primary-ink hover:bg-primary-soft sm:px-6">
        <BookOpen aria-hidden="true" className="size-5" />
        خواندن پرسش‌های پاسخ‌داده‌شده
        <ArrowLeft aria-hidden="true" className="ms-auto size-4" />
      </Link>
    </aside>
  );
}

export default function AskPage() {
  return (
    <Container className="pt-3 pb-12 md:pb-16">
      <JsonLd data={breadcrumbSchema(trail.map(({ label, href }) => ({ name: label, href })))} />
      <Breadcrumbs items={trail} />
      <header className="mt-3 mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-1 md:mt-6 md:mb-8">
        <div>
          <h1 className="text-3xl font-extrabold">{askCopy.heading}</h1>
          <p className="mt-2 max-w-reading text-base text-muted">{askCopy.lead}</p>
        </div>
        <Link href={TRACK_HREF} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-ink hover:underline">
          <Ticket aria-hidden="true" className="size-5" /> پیگیری سؤال قبلی
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-7">
        <div className="min-w-0 rounded-lg border border-line bg-surface p-4 sm:p-8">
          <Suspense
            fallback={
              <div aria-busy="true" className="flex flex-col gap-6">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-56 w-full" />
              </div>
            }
          >
            <FreshAskForm />
          </Suspense>
        </div>
        <QuestionGuide />
      </div>
    </Container>
  );
}
