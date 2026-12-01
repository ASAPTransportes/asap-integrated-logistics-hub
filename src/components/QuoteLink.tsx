import { forwardRef, type AnchorHTMLAttributes } from "react";
import { quoteOpenEvent } from "@/lib/quote-form";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { service?: string };

const QuoteLink = forwardRef<HTMLAnchorElement, Props>(({ service, onClick, children, ...props }, ref) => (
  <a {...props} ref={ref} href="#orcamento" onClick={event => {
    onClick?.(event);
    event.preventDefault();
    window.dispatchEvent(new CustomEvent(quoteOpenEvent, { detail: { service } }));
  }}>{children}</a>
));
QuoteLink.displayName = "QuoteLink";
export default QuoteLink;