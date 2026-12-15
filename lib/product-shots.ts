/**
 * Screenshots of the Ratesboard app in `public/product/`. Each one is a real screen, run with sample data for a fictional lender
 * (Summit Home Lending) and made-up investors. Width and height are the file's pixel size.
 */
export type ProductShotImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const SHOTS = {
  priceALoanTray: {
    src: "/product/price-a-loan-tray.webp",
    width: 2880,
    height: 1520,
    alt: "Price a loan in Ratesboard: the loan scenario and rate ladder for Conventional 30-yr fixed, with the Review pricing tray open on 6.625% at par from HARBOR: price 100.200, credit to borrower, P&I, the rate sheet it came from and the price breakdown from base price through each adjustment to the final price.",
  },
  priceALoanTrayPanel: {
    src: "/product/price-a-loan-tray-panel.webp",
    width: 1024,
    height: 1520,
    alt: "The Review pricing tray: 6.625% at par from HARBOR, price 100.200, credit to borrower $800, P&I, the current rate sheet, and the price breakdown from base price 101.450 through FICO and LTV, loan amount and retail margin adjustments to a final price of 100.200.",
  },
  rateLadder: {
    src: "/product/rate-ladder.webp",
    width: 1600,
    height: 1000,
    alt: "The rate ladder: every rate for Conventional 30-yr fixed with price, points, cost or credit, P&I and the winning investor, best price across 3 investors.",
  },
  reviewAndLock: {
    src: "/product/review-and-lock.webp",
    width: 1600,
    height: 1000,
    alt: "Review before you lock: rate, final price, LO comp and borrower P&I, the loan and the price breakdown, with Save scenario, Assign & Float and Lock.",
  },
  lockConfirmation: {
    src: "/product/lock-confirmation.webp",
    width: 1600,
    height: 722,
    alt: "Lock confirmation: Locked, 6.625% Conventional 30-yr fixed, 30-day lock expiring Jan 1, 2027, with price, credit and P&I.",
  },
  pipeline: {
    src: "/product/pipeline.webp",
    width: 1600,
    height: 622,
    alt: "Pipeline: a saved scenario, a floating loan and two locks, each with product, rate, price, lock term and end date.",
  },
  lockDeskQueue: {
    src: "/product/lock-desk-queue.webp",
    width: 1600,
    height: 1000,
    alt: "Lock desk queue: lock requests by status with margin against the set margin and flags such as concession request and expiring soon.",
  },
  lockDeskDetail: {
    src: "/product/lock-desk-detail.webp",
    width: 1600,
    height: 1000,
    alt: "A lock on the lock desk: the loan officer's view of the price beside the investor's sell side, with +12.5 bps against the set margin and Approve, Hold and Deny.",
  },
  lockPolicyOvernight: {
    src: "/product/lock-policy-overnight.webp",
    width: 1600,
    height: 1000,
    alt: "Lock policy, Overnight: a company default for lock requests made after the desk closes, and a scoped version for Jumbo ARMs.",
  },
  embedDesktop: {
    src: "/product/embed-desktop.webp",
    width: 1600,
    height: 1200,
    alt: "Ratesboard pricing embedded on a lender's website in the lender's own colors: today's mortgage rates with points, cost or credit and monthly payment, and an Apply now button.",
  },
  embedPhone: {
    src: "/product/embed-phone.webp",
    width: 780,
    height: 1688,
    alt: "The same embedded pricing on a phone: the borrower's rates with points, cost or credit and monthly payment, the no-points rate marked, and Apply now.",
  },
} satisfies Record<string, ProductShotImage>;
