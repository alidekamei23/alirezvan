import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card } from "@/components/Card";
import { ContactCta } from "@/components/ContactCta";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Ltr } from "@/components/Ltr";
import { PracticeIndex } from "@/components/PracticeIndex";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { lawyer } from "@/content/lawyer";
import { aboutCopy, consultationTypes } from "@/content/pages";
import { practiceAreas } from "@/content/practice-areas";
import { toPersianDigits } from "@/lib/format";
import { breadcrumbSchema, profilePageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const breadcrumbs = [{ label: "خانه", href: "/" }, { label: "درباره وکیل" }];

export const metadata = pageMetadata({
  title: "درباره وکیل",
  description: aboutCopy.metaDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <div className="border-b border-primary-line bg-primary-soft pt-2 pb-10 md:pb-12">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-3 grid items-start gap-y-6 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:grid-rows-[auto_1fr] md:gap-x-7 md:gap-y-5 lg:gap-x-9">
            <header className="md:col-start-2 md:row-start-1">
              <h1 className="text-3xl leading-tight font-extrabold text-ink">{aboutCopy.heading}</h1>
              <p className="mt-3 text-base leading-relaxed text-ink md:mt-4">{aboutCopy.intro}</p>
            </header>

            <section
              id="license"
              aria-labelledby="license-title"
              className="min-w-0 md:col-start-1 md:row-span-2 md:row-start-1"
            >
              <Card padding="none" className="p-2">
                <div className="flex items-center gap-4 rounded-sm bg-primary-soft-strong px-4 py-3 md:flex-col md:gap-2 md:py-5 md:text-center">
                  <Image
                    src={lawyer.avatar.src}
                    alt={`تصویر ${lawyer.name}`}
                    width={lawyer.avatar.width}
                    height={lawyer.avatar.height}
                    sizes="(min-width: 48rem) 7rem, 5rem"
                    loading="eager"
                    className="size-20 shrink-0 rounded-md border border-line object-cover md:h-29 md:w-28"
                  />
                  <h2 id="license-title" className="text-xl font-bold text-ink">{lawyer.name}</h2>
                </div>
                <div className="px-2 pt-2 sm:px-3">
                  <dl className="divide-y divide-line">
                    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-3">
                      <dt className="text-sm text-muted">شماره پروانه</dt>
                      <dd className="text-end font-semibold text-ink">
                        <Ltr>{toPersianDigits(lawyer.licenseNumber)}</Ltr>
                      </dd>
                    </div>
                    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-3">
                      <dt className="text-sm text-muted">مرجع صدور</dt>
                      <dd className="text-end text-sm font-semibold text-ink">{lawyer.licensingBody}</dd>
                    </div>
                    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-3">
                      <dt className="text-sm text-muted">شهر فعالیت</dt>
                      <dd className="text-end font-semibold text-ink">{lawyer.city}</dd>
                    </div>
                  </dl>
                  {lawyer.licenseLookupUrl && (
                    <div className="flex justify-end border-t border-line py-1">
                      <a
                        href={lawyer.licenseLookupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary-ink underline decoration-primary-line underline-offset-4 hover:text-primary-hover hover:decoration-current"
                      >
                        استعلام پروانه از کانون
                        <ExternalLink aria-hidden="true" className="size-4" />
                      </a>
                    </div>
                  )}
                </div>
              </Card>
            </section>

            <section
              id="process"
              aria-labelledby="process-title"
              className="min-w-0 border-t border-primary-line pt-4 md:col-start-2 md:row-start-2"
            >
              <h2 id="process-title" className="mb-4 text-xl font-bold text-ink lg:text-2xl">
                {aboutCopy.processHeading}
              </h2>
              <Steps items={aboutCopy.process} variant="timeline" />
            </section>
          </div>
        </Container>
      </div>

      {/* TODO(lawyer): bio and education. The section is hidden until they arrive. */}
      {(lawyer.bio || lawyer.education.length > 0) && (
        <Section id="bio" tone="surface" title="سوابق و تحصیلات">
          <div className="max-w-reading">
            {lawyer.bio && <p>{lawyer.bio}</p>}
            {lawyer.education.length > 0 && (
              <ul className="mt-4 list-disc ps-6">
                {lawyer.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      )}

      <Section id="consultation" tone="surface" title="انواع مشاوره">
        <dl className="grid gap-3 sm:grid-cols-3">
          {consultationTypes.map((type) => (
            <div
              key={type.value}
              className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border border-line px-4 py-3"
            >
              <dt className="font-semibold text-ink">{type.title}</dt>
              <dd className="text-sm text-muted">{type.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="practice" title="حوزه‌های کاری">
        <PracticeIndex areas={practiceAreas} />
      </Section>

      <ContactCta />

      <JsonLd data={breadcrumbSchema(breadcrumbs.map(({ label, href }) => ({ name: label, href })))} />
      <JsonLd data={profilePageSchema()} />
    </>
  );
}
