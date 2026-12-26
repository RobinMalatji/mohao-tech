import { describe, expect, it } from "vitest";
import {
  getRelatedServices,
  getService,
  services,
  servicesHub,
} from "@/lib/content/services";

const banned = [
  /#1/,
  /best tech company/i,
  /number one/i,
  /award-winning/i,
  /first page guaranteed/i,
  /we guarantee/i,
];

function allCopy() {
  return services.flatMap((service) => [
    service.heading,
    service.seoTitle,
    service.seoDescription,
    service.description,
    service.detail,
    service.audience,
    service.outcomesIntro,
    ...service.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]);
}

describe("service SEO content", () => {
  it("covers every listed service with unique titles and H1s", () => {
    const slugs = services.map((service) => service.slug);
    expect(slugs).toEqual([
      "software-development",
      "mobile-apps",
      "digital-marketing",
      "seo",
      "ecommerce",
      "it-support",
    ]);
    expect(new Set(services.map((service) => service.seoTitle)).size).toBe(
      services.length,
    );
    expect(new Set(services.map((service) => service.heading)).size).toBe(
      services.length,
    );
    expect(new Set(services.map((service) => service.seoDescription)).size).toBe(
      services.length,
    );
  });

  it("keeps related services pointing at real pages", () => {
    for (const service of services) {
      expect(service.faqs.length).toBeGreaterThanOrEqual(3);
      const related = getRelatedServices(service.slug);
      expect(related.length).toBe(service.related.length);
      expect(related.some((item) => item.slug === service.slug)).toBe(false);
    }
    expect(getService("missing")).toBeUndefined();
  });

  it("does not invent rankings, awards or guaranteed results", () => {
    const copy = [
      ...allCopy(),
      servicesHub.intro,
      servicesHub.seoTitle,
      servicesHub.seoDescription,
      ...servicesHub.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join("\n");

    for (const pattern of banned) {
      expect(copy).not.toMatch(pattern);
    }
  });

  it("states that SEO does not promise rankings", () => {
    const seo = getService("seo");
    expect(seo?.detail).toMatch(/do not promise specific rankings/i);
    expect(
      seo?.faqs.some((faq) => /guarantee/i.test(faq.question)),
    ).toBe(true);
  });

  it("lists PC builds, laptop repair and related hardware work under IT support", () => {
    const support = getService("it-support");
    const copy = [
      support?.summary,
      support?.heading,
      support?.seoTitle,
      support?.seoDescription,
      support?.description,
      support?.detail,
      ...(support?.capabilities ?? []),
    ].join("\n");

    expect(copy).toMatch(/custom desktop PC builds/i);
    expect(copy).toMatch(/desktop PC repair/i);
    expect(copy).toMatch(/laptop repair/i);
    expect(copy).toMatch(/laptop refurbishment/i);
    expect(copy).toMatch(/screen replacements/i);
    expect(copy).toMatch(/diagnostics/i);
    expect(copy).toMatch(/RAM and SSD upgrades/i);
    expect(copy).toMatch(/battery replacement/i);
    expect(copy).toMatch(/keyboard replacement/i);
    expect(copy).toMatch(/charging port/i);
    expect(copy).toMatch(/fan cleaning/i);
    expect(copy).toMatch(/operating system reinstall/i);
    expect(copy).toMatch(/virus and malware cleanup/i);
    expect(copy).toMatch(/data backup before repair/i);
    expect(copy).not.toMatch(/R\d/);
    expect(copy).not.toMatch(/\d+\s*(hour|day|week)s?/i);
    expect(servicesHub.intro).toMatch(/laptop repair/i);
  });
});
