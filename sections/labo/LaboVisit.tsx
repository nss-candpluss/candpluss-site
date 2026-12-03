import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SiteGrid } from "@/components/ui/SiteGrid";
import { footerContent } from "@/data/footer";
import { laboVisitContent } from "@/data/labo";
import { fullSpanClassName, twoColumnFeatureSpanClassName } from "@/lib/layout";
import { arrowMaskStyle, maskGraphicStyle } from "@/lib/maskStyle";
import {
  isContactLinkVisible,
  isSocialLinkVisible,
} from "@/lib/site-navigation-visibility";
import { bodyText, uiText } from "@/lib/typography";
import {
  LineQrPanel,
  lineQrButtonVisibilityClassName,
  lineQrPanelVisibilityClassName,
} from "@/sections/support/LineInquiryCta";

const contactButtonClassName = `font-body-ja inline-flex w-full items-center justify-center gap-x-[calc(8px*var(--gap-scale-x))] gap-y-[calc(8px*var(--gap-scale-y))] font-semibold text-white ${uiText(16)} bg-[var(--foreground)] px-[calc(32px*var(--gap-scale-x))] py-[calc(32px*var(--layout-scale-y))] min-[1025px]:py-[calc(18px*var(--gap-scale-y))]`;

const lineLink = footerContent.socialLinks.find((link) => link.label === "LINE");

export function LaboVisit() {
  const { id, number, titleWrapSegments, label, body, notes, lineButton, contactButton } =
    laboVisitContent;
  const showLine = Boolean(lineLink) && isSocialLinkVisible("LINE");
  const showForm = isContactLinkVisible();
  const buttonSpanClassName =
    showLine && showForm ? twoColumnFeatureSpanClassName : fullSpanClassName;

  return (
    <section
      id={id}
      data-header-theme="onLight"
      data-labo-visit
      className="bg-[var(--background)] pt-[var(--container-y-top)] pb-[var(--container-y-bottom)] text-[var(--foreground)]"
    >
      <Container>
        <div>
          <h2 className={`font-heading ${uiText(48)}`}>
            <span className="concept-heading-numeral mb-[clamp(16px,calc(20px*var(--gap-scale-y)),20px)] block">
              {number}
            </span>
            <span className="flex flex-wrap gap-x-0 gap-y-[0.2em]">
              {titleWrapSegments.map((segment) => (
                <span key={segment} className="whitespace-nowrap">
                  {segment}
                </span>
              ))}
            </span>
          </h2>
          <p
            className={`mt-[clamp(10px,calc(16px*var(--gap-scale-y)),16px)] font-ui-en font-medium opacity-[0.65] ${uiText(18)}`}
          >
            {label}
          </p>
          <p
            className={`mt-[clamp(38px,calc(72px*var(--gap-scale-y)),72px)] font-body-ja ${bodyText(16)}`}
          >
            {body}
          </p>
        </div>

        <ul className="mt-[calc(20px*var(--gap-scale-y))] flex flex-col gap-0">
          {notes.map((note) => (
            <li
              key={note}
              className={`font-body-ja text-[var(--color-muted)] ${bodyText(14)}`}
            >
              {note}
            </li>
          ))}
        </ul>

        {showLine || showForm ? (
          <div className="mt-[var(--section-title-gap)]">
            {showLine && lineLink ? (
              <LineQrPanel
                label={lineButton.label}
                body={lineButton.body}
                qrSrc={lineButton.qrImage}
                qrAlt={lineButton.qrAlt}
                className={lineQrPanelVisibilityClassName}
              />
            ) : null}

            <SiteGrid className="gap-[calc(32px*var(--gap-scale-x))] min-[1377px]:mt-[clamp(32px,calc(60px*var(--gap-scale)),60px)]">
              {showLine && lineLink ? (
                <a
                  href={lineLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${contactButtonClassName} ${buttonSpanClassName} ${lineQrButtonVisibilityClassName}`}
                >
                  <span
                    aria-hidden="true"
                    className="size-[calc(24px*var(--text-scale))] shrink-0 bg-current"
                    style={maskGraphicStyle(lineLink.icon)}
                  />
                  {lineButton.label}
                </a>
              ) : null}

              {showForm ? (
                <Link
                  href={contactButton.href}
                  className={`${contactButtonClassName} ${buttonSpanClassName} min-[1377px]:max-w-[400px]`}
                >
                  <span
                    aria-hidden="true"
                    className="size-[calc(24px*var(--text-scale))] shrink-0 bg-current"
                    style={arrowMaskStyle}
                  />
                  {contactButton.label}
                </Link>
              ) : null}
            </SiteGrid>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
