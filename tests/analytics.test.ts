import assert from "node:assert/strict";
import test from "node:test";
import {
  canTrack,
  contactAnalyticsEvents,
  getConsentSignals,
  resolveGtmId,
  sanitizeAnalyticsParams,
  sanitizePagePath,
  type AnalyticsEventParams,
  type ConsentState,
} from "../src/lib/analytics";

const denied: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: "2026-01-01T00:00:00.000Z",
};

test("denied consent disables analytics and advertising signals", () => {
  assert.equal(canTrack(denied), false);
  assert.deepEqual(getConsentSignals(denied), {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
});

test("analytics remains disabled when no GTM identifier exists", () => {
  assert.equal(resolveGtmId(undefined, null), "");
  assert.equal(resolveGtmId("", ""), "");
  assert.equal(resolveGtmId("GTM-OVERRIDE", "GTM-FALLBACK"), "GTM-OVERRIDE");
});

test("analytics consent grants only analytics storage", () => {
  const analyticsOnly = { ...denied, analytics: true };
  assert.equal(canTrack(analyticsOnly), true);
  assert.deepEqual(getConsentSignals(analyticsOnly), {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
});

test("marketing consent grants Google advertising signals", () => {
  const marketingOnly = { ...denied, marketing: true };
  assert.equal(canTrack(marketingOnly), true);
  assert.deepEqual(getConsentSignals(marketingOnly), {
    analytics_storage: "denied",
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
  });
});

test("analytics parameters remove personal and unapproved values", () => {
  const input = {
    name: "Sensitive Name",
    email: "private@example.com",
    description: "Private message",
    form_name: "contact",
    project_type: "AI engineering",
    page_path: "/en/contact/?email=private@example.com#message",
  } as AnalyticsEventParams;

  assert.deepEqual(sanitizeAnalyticsParams(input), {
    form_name: "contact",
    project_type: "AI engineering",
    page_path: "/en/contact/",
  });
});

test("page paths strip query strings and fragments", () => {
  assert.equal(
    sanitizePagePath("https://pixelandcode.ae/en/contact/?email=a@b.com#form"),
    "/en/contact/",
  );
});

test("only confirmed contact success emits generate_lead", () => {
  const success = contactAnalyticsEvents({
    outcome: "success",
    formName: "contact",
    language: "en",
    projectType: "AI engineering",
  });
  assert.deepEqual(
    success.map((item) => item.event),
    ["contact_form_submit", "generate_lead"],
  );
  assert.equal("email" in success[1].params, false);
  assert.equal("description" in success[1].params, false);

  const failure = contactAnalyticsEvents({
    outcome: "error",
    formName: "contact",
    language: "en",
    errorCode: "submission_failed",
  });
  assert.deepEqual(
    failure.map((item) => item.event),
    ["contact_form_error"],
  );
});
