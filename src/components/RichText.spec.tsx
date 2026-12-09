import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RichText from "./RichText";

const EXAMPLE_MARKDOWN = `Jedes Regelungsvorhaben hat Auswirkungen auf die Digitalisierung.
<br />
<br />
**Digitaltaugliche Regelungsvorhaben** sind solche, die die Digitalisierung gezielt fördern und unterstützen.
Schauen Sie sich die [Hilfestellungen und Methoden](/methoden) an, um Ihr Regelungsvorhaben digitaltauglich zu gestalten.
Mit den folgenden externen Beispielen können Sie sich ein Bild davon machen, wie Digitaltauglichkeit in der Praxis aussieht:
- [Beispiel 1](https://example.com)
- [Beispiel 2](https://example.com)

Hier können sie die [Dokumentation herunterladen](/documents/digitalcheck-dokumentation.pdf).
`;

describe("RichText", () => {
  it("prefixes root-relative links with the base path", async () => {
    vi.stubEnv("BASE_URL", "/preview/");
    render(<RichText markdown={EXAMPLE_MARKDOWN} data-testid="rich-text" />);
    const links = await screen.findAllByRole("link");

    expect(links[0]).toHaveAttribute("href", "/preview/methoden");
    expect(links[1]).toHaveAttribute("href", "https://example.com");
    expect(links[3]).toHaveAttribute(
      "href",
      "/preview/documents/digitalcheck-dokumentation.pdf",
    );
    vi.unstubAllEnvs();
  });

  it("does not prefix links that already contain the base path", async () => {
    vi.stubEnv("BASE_URL", "/preview/");
    render(
      <RichText markdown="[Interoperabilitätsbewertung](/preview/interoperabel#verbindliche-anforderungen)" />,
    );
    const link = await screen.findByRole("link");

    expect(link).toHaveAttribute(
      "href",
      "/preview/interoperabel#verbindliche-anforderungen",
    );
    vi.unstubAllEnvs();
  });
});
