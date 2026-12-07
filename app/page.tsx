import { BookingDialog, BookingLink } from "@/components/booking-dialog";
import { QueriesButton, QueriesDialog } from "@/components/queries-dialog";
import { SocialLinks } from "@/components/social-links";
import {
  GHL_BOOK_A_CALL_ID,
  GHL_SPEND_A_DAY_ID,
  ghlBookingSrc,
} from "@/lib/ghl";

const BOOK_A_CALL = ghlBookingSrc(GHL_BOOK_A_CALL_ID);
const SPEND_A_DAY = ghlBookingSrc(GHL_SPEND_A_DAY_ID);
const FUND_A_DEAL = "https://paymyloan.ai";

function ArrowIcon() {
  return (
    <span className="go" aria-hidden="true">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <div className="shell">
        <a className="skip" href="#work">
          Skip to links
        </a>
        <div className="hero">
          {/* Native img keeps the design's absolute position and mask. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/spencer-cutout.png"
            alt="Portrait of Spencer Shadrach"
            width={458}
            height={442}
          />
          <div className="namewrap">
            <h1 className="name">
              <span>Spencer</span>
              <span>Shadrach</span>
            </h1>
            <p className="role">
              Founder <i>·</i> Tech <i>·</i> Investor <i>·</i> Real Estate
            </p>
          </div>
        </div>
        <div className="bar">
          <span className="loc">Memphis, TN</span>
          <SocialLinks />
        </div>
        <div className="wrap">
          <main id="work">
            <BookingLink
              className="card book"
              href={BOOK_A_CALL}
              dialogId="book-a-call"
            >
              <span className="ic" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                </svg>
              </span>
              <span className="tx">
                <strong className="h">Book a Call</strong>
                <span className="s">Pick a time on my calendar.</span>
              </span>
              <ArrowIcon />
            </BookingLink>
            <BookingLink
              className="card day"
              href={SPEND_A_DAY}
              dialogId="spend-a-day"
            >
              <span className="ic" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                  <path d="m9 15.5 2 2 4-4" />
                </svg>
              </span>
              <span className="tx">
                <strong className="h">Spend a Day</strong>
                <span className="s">A full day by my side in Memphis.</span>
              </span>
              <ArrowIcon />
            </BookingLink>
            <a
              className="card fund"
              href={FUND_A_DEAL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ic" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M3 10.5 12 4l9 6.5" />
                  <path d="M5 9.5V20h14V9.5" />
                  <path d="M12 11v6M14 12.3c-.4-.6-1.1-.8-2-.8-1.1 0-1.8.5-1.8 1.3 0 1.8 3.8.9 3.8 2.7 0 .8-.8 1.3-2 1.3-.9 0-1.7-.3-2.1-.9" />
                </svg>
              </span>
              <span className="tx">
                <strong className="h">Fund your Real Estate Deal</strong>
                <span className="s">Private money through PayMyLoan.ai.</span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="mascot"
                src="/pml-mascot.png"
                alt="Lendy, the PayMyLoan.ai mascot"
              />
              <span className="go" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
            <QueriesButton>
              <span className="ic" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4.5 3.5h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-5 4v-4h-.5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2z" />
                  <path d="M7.5 9h9M7.5 12.5h6" />
                </svg>
              </span>
              <span className="tx">
                <strong className="h">Queries</strong>
                <span className="s">Send me your question</span>
              </span>
              <ArrowIcon />
            </QueriesButton>
          </main>
        </div>
      </div>
      <QueriesDialog />
      <BookingDialog
        id="book-a-call"
        title="Book a Call"
        subtitle="Pick a time on my calendar."
        calendarId={GHL_BOOK_A_CALL_ID}
      />
      <BookingDialog
        id="spend-a-day"
        title="Spend a Day"
        subtitle="A full day by my side in Memphis."
        calendarId={GHL_SPEND_A_DAY_ID}
      />
    </>
  );
}
