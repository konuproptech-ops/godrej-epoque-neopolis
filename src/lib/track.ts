declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export type TrackEventName =
  | 'page_view'
  | 'cta_click'
  | 'form_start'
  | 'form_config_select'
  | 'form_validation_error'
  | 'form_submit'
  | 'popup_impression'
  | 'modal_dismiss'
  | 'call_click'
  | 'whatsapp_click'
  | 'visit_click'
  | 'plan_zoom'
  | 'price_tile_view';

export function track(event: TrackEventName, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    timestamp: new Date().toISOString(),
    ...params,
  });
}
