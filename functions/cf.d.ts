// Minimal Cloudflare Pages Functions typings (so `tsc` works without @cloudflare/workers-types).
interface Fetcher { fetch(input: Request | string | URL, init?: RequestInit): Promise<Response> }

interface PagesEventContext<Env> {
  request: Request;
  env: Env;
  next(input?: Request | string, init?: RequestInit): Promise<Response>;
  waitUntil(p: Promise<unknown>): void;
  params: Record<string, string | string[]>;
}
type PagesFunction<Env = unknown> = (context: PagesEventContext<Env>) => Response | Promise<Response>;

interface HTMLRewriterElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): HTMLRewriterElement;
  remove(): HTMLRewriterElement;
  removeAndKeepContent(): HTMLRewriterElement;
  setInnerContent(content: string, options?: { html?: boolean }): HTMLRewriterElement;
}
interface HTMLRewriterHandlers { element?(el: HTMLRewriterElement): void | Promise<void> }
declare class HTMLRewriter {
  on(selector: string, handlers: HTMLRewriterHandlers): HTMLRewriter;
  transform(response: Response): Response;
}
