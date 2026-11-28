import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { QuestionArticle } from "@/components/questions/QuestionArticle";
import { questionsCopy } from "@/content/questions";

const question = {
  title: "صاحب‌خانه هزینه رنگ را از ودیعه کم می‌کند؟",
  body: "صاحب‌خانه می‌خواهد هزینه رنگ‌آمیزی را از ودیعه کم کند.",
  displayName: "تحریریه سایت",
  category: "melki-ejare",
  answer: "متن **اجاره‌نامه** را بررسی کنید.",
  publishedAt: "2026-11-23T12:00:00.000Z",
  answeredAt: null,
};

describe("QuestionArticle", () => {
  it("labels each section with a visible heading and a decorative icon", () => {
    const html = renderToStaticMarkup(<QuestionArticle question={question} />);
    for (const [id, text, icon] of [
      ["question-body", questionsCopy.questionHeading, "lucide-message-circle-question"],
      ["question-answer", questionsCopy.answerHeading, "lucide-message-square-text"],
    ]) {
      const heading = html.match(new RegExp(`<h2 id="${id}"[^>]*>.*?</h2>`))?.[0];
      expect(html).toContain(`<section aria-labelledby="${id}"`);
      expect(heading).toContain(text);
      expect(heading).toContain(icon);
      expect(heading).toContain('aria-hidden="true"');
      expect(heading).not.toContain("sr-only");
    }
    expect(html).toContain(question.body);
    expect(html).toContain("<strong>اجاره‌نامه</strong>");
  });

  it("shows the fallback for an unanswered preview and omits unknown dates", () => {
    const html = renderToStaticMarkup(
      <QuestionArticle question={{ ...question, answer: " ", publishedAt: null }} />,
    );
    expect(html).toContain("هنوز پاسخی نوشته نشده است.");
    expect(html).not.toContain("<time");
  });
});
