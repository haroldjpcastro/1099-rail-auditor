/**
 * 1099-NEC 2026 Threshold & Payment-Rail Auditor
 * Google Apps Script Web App
 *
 * Serves the 100% browser-local Zero-Upload audit UI via HtmlService.
 * All threshold logic, payment-rail classification, PII/TIN stripping,
 * CSV parsing, and exports run strictly client-side.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('1099-NEC 2026 Threshold & Payment-Rail Auditor')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
