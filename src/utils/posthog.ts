/**
 * PostHog Analytics Helper Functions
 *
 * Funções para captura consistente de eventos customizados.
 * Documentação completa em /POSTHOG.md
 */

// Tipos
export type CTAType = 'orcamento' | 'whatsapp' | 'diagnostico' | 'checklist';

export type Section =
  | 'header'
  | 'header_mobile'
  | 'hero'
  | 'plano'
  | 'risco'
  | 'sucesso'
  | 'servicos'
  | 'cta_banner'
  | 'footer'
  | 'newsletter_section'
  | 'blog_footer'
  | 'formulario'
  | 'redirect_404';

export type FormType = 'contato' | 'lead_magnet' | 'newsletter';

export type NewsletterSource = 'newsletter_section' | 'blog_footer' | 'post_footer';

// Interface global para PostHog
declare global {
  interface Window {
    posthog?: {
      capture: (event: string, properties?: Record<string, unknown>) => void;
      identify: (distinctId: string, properties?: Record<string, unknown>) => void;
      get_distinct_id: () => string;
    };
  }
}

/**
 * Verifica se PostHog está disponível
 */
function isPostHogAvailable(): boolean {
  return typeof window !== 'undefined' && !!window.posthog;
}

/**
 * Obtém a página atual
 */
function getCurrentPage(): string {
  if (typeof window !== 'undefined') {
    return window.location.pathname;
  }
  return '';
}

/**
 * Captura clique em CTA
 *
 * @param ctaType - Tipo do CTA (orcamento, whatsapp, diagnostico, checklist)
 * @param section - Seção da página onde o CTA está
 * @param extraProps - Propriedades adicionais (opcional)
 *
 * @example
 * trackCTA('orcamento', 'hero');
 * trackCTA('whatsapp', 'footer', { element_text: 'Fale conosco' });
 */
export function trackCTA(
  ctaType: CTAType,
  section: Section,
  extraProps?: Record<string, unknown>
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('cta_clicked', {
    cta_type: ctaType,
    section,
    page: getCurrentPage(),
    ...extraProps
  });
}

/**
 * Captura envio de formulário
 *
 * @param formType - Tipo do formulário (contato, lead_magnet, newsletter)
 * @param success - Se o envio foi bem sucedido
 * @param section - Seção da página onde o form está
 * @param extraProps - Propriedades adicionais (opcional)
 *
 * @example
 * trackForm('contato', true, 'formulario');
 */
export function trackForm(
  formType: FormType,
  success: boolean,
  section: Section,
  extraProps?: Record<string, unknown>
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('form_submitted', {
    form_type: formType,
    success,
    section,
    page: getCurrentPage(),
    ...extraProps
  });
}

/**
 * Captura assinatura de newsletter
 *
 * @param source - Origem do signup
 * @param extraProps - Propriedades adicionais (opcional)
 *
 * @example
 * trackNewsletter('newsletter_section');
 */
export function trackNewsletter(
  source: NewsletterSource,
  extraProps?: Record<string, unknown>
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('newsletter_subscribed', {
    source,
    page: getCurrentPage(),
    ...extraProps
  });
}

/**
 * Captura clique em navegação
 *
 * @param destination - URL de destino
 * @param section - Seção de origem
 *
 * @example
 * trackNavigation('/contato', 'header');
 */
export function trackNavigation(
  destination: string,
  section: Section
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('nav_clicked', {
    destination,
    section,
    page: getCurrentPage()
  });
}

/**
 * Captura clique em botão de compartilhamento
 *
 * @param platform - Plataforma (facebook, twitter, linkedin, whatsapp)
 * @param postSlug - Slug do post (opcional)
 *
 * @example
 * trackShare('linkedin', 'meu-post-slug');
 */
export function trackShare(
  platform: 'facebook' | 'twitter' | 'linkedin' | 'whatsapp',
  postSlug?: string
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('share_clicked', {
    platform,
    post_slug: postSlug,
    page: getCurrentPage()
  });
}

/**
 * Captura clique em post
 *
 * @param postSlug - Slug do post
 * @param section - Seção de origem
 *
 * @example
 * trackPostClick('nr10-guia-completo', 'related_posts');
 */
export function trackPostClick(
  postSlug: string,
  section: string
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('post_clicked', {
    post_slug: postSlug,
    section,
    page: getCurrentPage()
  });
}

/**
 * Captura erro de página não encontrada (404)
 *
 * @param requestedUrl - URL que o usuário tentou acessar
 * @param section - Seção de origem (sempre 'redirect_404')
 * @param extraProps - Propriedades adicionais (opcional)
 *
 * @example
 * trackPageNotFound('/blog/pagina-inexistente');
 */
export function trackPageNotFound(
  requestedUrl: string,
  section: Section = 'redirect_404',
  extraProps?: Record<string, unknown>
): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('page_not_found', {
    requested_url: requestedUrl,
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    section,
    page: getCurrentPage(),
    ...extraProps
  });
}

/**
 * Captura filtro de categoria
 *
 * @param category - Nome da categoria
 *
 * @example
 * trackCategoryFilter('NR-10 e Segurança');
 */
export function trackCategoryFilter(category: string): void {
  if (!isPostHogAvailable()) return;

  window.posthog!.capture('category_filtered', {
    category,
    page: getCurrentPage()
  });
}

// Exportar funções inline para uso em onclick
// Estas são adicionadas ao window para uso direto em atributos HTML
if (typeof window !== 'undefined') {
  (window as any).trackCTA = trackCTA;
  (window as any).trackForm = trackForm;
  (window as any).trackNewsletter = trackNewsletter;
  (window as any).trackNavigation = trackNavigation;
  (window as any).trackShare = trackShare;
  (window as any).trackPostClick = trackPostClick;
  (window as any).trackCategoryFilter = trackCategoryFilter;
  (window as any).trackPageNotFound = trackPageNotFound;
}
