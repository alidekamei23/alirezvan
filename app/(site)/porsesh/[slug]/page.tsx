import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { MessageCircleQuestion } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { LinkButton } from "@/components/LinkButton";
import { ToolLinks } from "@/components/ToolLinks";
import { QuestionArticle } from "@/components/questions/QuestionArticle";
import { QuestionIndex } from "@/components/questions/QuestionIndex";
import { ViewCounter } from "@/components/questions/ViewCounter";
import { questionCategoryTitle } from "@/content/question-categories";
import { ASK_HREF, QUESTIONS_HREF, questionsCopy } from "@/content/questions";
import { NO_PARAMS, decodeSlug } from "@/lib/blog";
import { cachedQuestionPage } from "@/lib/questions/cached";
import { areaForQuestionCategory, questionCategoryHref, toolsForQuestionCategory } from "@/lib/links";
import { excerpt, markdownToPlain } from "@/lib/questions/core";
import { displayNameOf, isoDate, questionHref } from "@/lib/questions/view";
import { breadcrumbSchema, questionPageSchema } from "@/lib/schema";
import { NOT_FOUND_METADATA, pageMetadata } from "@/lib/seo";

type Props = PageProps<"/porsesh/[slug]">;

// Questions are rendered on first request and then cached (lib/questions/cached.ts); none
// are built ahead of time. Cache Components needs at least one entry here; it answers 404.
export async function generateStaticParams() {
  return [{ slug: NO_PARAMS }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await cachedQuestionPage(decodeSlug((await params).slug));
  // A redirect answers before anything renders, so it needs no metadata.
  if (page.kind === "redirect") return {};
  if (page.kind !== "question") return NOT_FOUND_METADATA;
  const { question } = page;
  const description =
    question.metaDescription || excerpt(markdownToPlain(question.answer), 155) || excerpt(question.body, 155);
  const base = pageMetadata({
    title: question.metaTitle || question.title,
    description,
    path: questionHref(question.slug),
  });
  return { ...base, openGraph: { ...base.openGraph, type: "article" } };
}

// Fully static: an address that was not prerendered is rendered whole before anything is
// sent, so an unknown one gets a real 404 status. Without this, Next.js first streams the
// prerendered fallback shell with status 200 and the 404 arrives only inside the page.
export const ensureStatic = "navigation";

export default async function QuestionPage({ params }: Props) {
  const slug = decodeSlug((await params).slug);
  const page = await cachedQuestionPage(slug);
  if (page.kind === "redirect") permanentRedirect(encodeURI(questionHref(page.slug)));
  if (page.kind !== "question") notFound();

  const { question, sameCategory, relatedArticles } = page;
  const categoryTitle = questionCategoryTitle(question.category);
  const categoryHref = questionCategoryHref(question.category);
  const area = areaForQuestionCategory(question.category);
  const url = questionHref(question.slug);

  return (
    <>
      <div className="border-b border-line bg-surface pt-3 pb-2">
        <Container>
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: questionsCopy.heading, href: QUESTIONS_HREF },
              { label: categoryTitle, href: categoryHref },
              { label: question.title },
            ]}
          />
        </Container>
      </div>

      <Container className="grid gap-x-16 gap-y-12 py-8 md:py-12 lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)]">
        <QuestionArticle question={question} />

        <aside
          aria-label="مطالب مرتبط با این پرسش"
          className="flex min-w-0 flex-col gap-5 self-start rounded-lg border border-line bg-surface-muted p-4 md:gap-6 md:p-5"
        >
          <div className="rounded-md border border-line bg-surface/75 p-4">
            <p className="font-bold text-ink">سؤال خودتان را بپرسید</p>
            <p className="mt-1 text-sm text-ink">بدون ثبت‌نام؛ پاسخ وکیل در همین بخش منتشر می‌شود.</p>
            <div className="mt-4">
              <LinkButton href={ASK_HREF} variant="secondary" size="sm" icon={<MessageCircleQuestion />}>
                {questionsCopy.askButton}
              </LinkButton>
            </div>
          </div>

          {sameCategory.length > 0 && (
            <section aria-labelledby="same-category">
              <h2 id="same-category" className="mb-3 text-xl font-bold text-ink">
                {questionsCopy.sameCategory}
              </h2>
              <QuestionIndex items={sameCategory} compact headingLevel="h3" />
              <Link
                href={categoryHref}
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary-ink underline underline-offset-4 hover:text-primary-hover"
              >
                همه پرسش‌های {categoryTitle}
              </Link>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section aria-labelledby="related-articles" className="border-t border-line pt-5">
              <h2 id="related-articles" className="mb-3 text-xl font-bold text-ink">
                {questionsCopy.relatedArticles}
              </h2>
              <ul className="flex flex-col">
                {relatedArticles.map((article) => (
                  <li key={article.href}>
                    <Link
                      href={article.href}
                      className="inline-flex min-h-11 items-center font-semibold text-primary-ink underline underline-offset-4 hover:text-primary-hover"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ToolLinks tools={toolsForQuestionCategory(question.category)} />

          {area && (
            <Link
              href={area.href}
              className="inline-flex min-h-11 items-center border-t border-line pt-4 text-sm font-semibold text-primary-ink hover:text-primary-hover hover:underline"
            >
              مسیر حقوقی و پرسش‌های پرتکرار {area.title}
            </Link>
          )}
        </aside>
      </Container>

      <ViewCounter slug={question.slug} />

      <JsonLd
        data={questionPageSchema({
          title: question.title,
          body: question.body,
          href: url,
          askedBy: displayNameOf(question.displayName),
          publishedAt: isoDate(question.publishedAt),
          answer: markdownToPlain(question.answer),
          answeredAt: isoDate(question.answeredAt ?? question.publishedAt),
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "خانه", href: "/" },
          { name: questionsCopy.heading, href: QUESTIONS_HREF },
          { name: categoryTitle, href: categoryHref },
          { name: question.title, href: url },
        ])}
      />
    </>
  );
}
