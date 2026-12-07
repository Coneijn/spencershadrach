/**
 * GoHighLevel form embedded in the Queries modal.
 *
 * Swap this id to point the modal at a different form. The iframe loads
 * https://api.leadconnectorhq.com/widget/form/<GHL_QUERIES_FORM_ID>
 * and is resized by https://api.leadconnectorhq.com/js/form_embed.js.
 */
export const GHL_QUERIES_FORM_ID = "d40GNgEugvlVOPyyc3iz";

export const GHL_FORM_EMBED_SCRIPT =
  "https://api.leadconnectorhq.com/js/form_embed.js";

export function ghlQueriesFormSrc(formId: string = GHL_QUERIES_FORM_ID) {
  return `https://api.leadconnectorhq.com/widget/form/${formId}`;
}
