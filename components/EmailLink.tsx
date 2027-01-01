import { CONTACT_EMAIL } from "@/lib/site";

/**
 * The contact address as a mailto link. The email_off comments stop Cloudflare's address obfuscation, which rewrites
 * the link to /cdn-cgi/l/email-protection: an address that answers 404 to search engines, linked from every page.
 */
export default function EmailLink({ className = "" }: { className?: string }) {
  const html = `<!--email_off--><a${className ? ` class="${className}"` : ""} href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a><!--/email_off-->`;
  // `contents` keeps the wrapper out of the layout, so the link is styled and sized as before.
  return <span className="contents" dangerouslySetInnerHTML={{ __html: html }} />;
}
