---
name: wechat-mini-program-frontend
description: WeChat Mini Program product and frontend guidance for projects or plans with Mini Program structure, APIs, packaging, review, privacy, and performance constraints.
---

# WeChat Mini Program frontend

Treat a Mini Program as its own runtime and distribution channel, not as React Native or a generic website.

## Detect

Strong cues include `app.json`, `project.config.json`, `miniprogramRoot`, page-level WXML/WXSS, `wx.*` APIs, Mini Program cloud functions, or an explicit “微信小程序” requirement. Generic “mobile client” is insufficient.

## Design

- Map the primary task to shallow page navigation and predictable back behavior.
- Separate view state, domain state, and service adapters so WeChat-specific APIs remain replaceable.
- Plan login, phone-number or profile consent, privacy declarations, and rejected/denied paths before implementation.
- Budget package and subpackage size; defer low-frequency features and large assets.
- Minimize `setData` volume and frequency, virtualize or paginate long content, and avoid unnecessary component nesting.
- Define compatibility for base-library versions and target devices.

## Integrate

Keep backend identity and authorization authoritative; do not trust client identifiers without server validation. Treat payment, subscription messages, location, camera, and user data as explicit capability and policy boundaries.

## Verify

Use the WeChat developer tool plus representative real devices. Exercise first launch, update, poor network, authorization denial, background recovery, package limits, and the platform review checklist.
