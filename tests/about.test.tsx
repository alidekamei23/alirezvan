import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AboutPage from "@/app/(site)/about/page";
import { lawyer } from "@/content/lawyer";
import { aboutCopy } from "@/content/pages";
import { toPersianDigits } from "@/lib/format";

describe("About page", () => {
  const html = renderToStaticMarkup(<AboutPage />);

  it("shows the license particulars together with the official lookup", () => {
    const license = html.match(/<section id="license"[^>]*>(.*?)<\/section>/)?.[1];
    expect(license).toContain(lawyer.name);
    expect(license).toContain(encodeURIComponent(lawyer.avatar.src));
    expect(license).toContain(toPersianDigits(lawyer.licenseNumber));
    expect(license).toContain(lawyer.licensingBody);
    expect(license).toContain(lawyer.city);
    expect(license).toContain(`href="${lawyer.licenseLookupUrl}" target="_blank" rel="noopener noreferrer"`);
  });

  it("keeps the consultation steps in order and preserves page structured data", () => {
    const process = html.match(/<section id="process"[^>]*>(.*?)<\/section>/)?.[1];
    expect(process).toMatch(/<ol[^>]*>/);
    const titles = [...(process ?? "").matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((match) => match[1]);
    expect(titles).toEqual(aboutCopy.process.map(({ title }) => title));
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"ProfilePage"');
  });
});
