---
name: mobile-frontend
description: Mobile client architecture and implementation guidance when native iOS, Android, React Native, Flutter, or another mobile stack is explicitly chosen or structurally detected.
---

# Mobile frontend

First identify whether the product is native iOS, native Android, React Native/Expo, Flutter, a Mini Program, or merely mobile web. The word “mobile” alone is not a framework decision.

## Choose from constraints

- Native: deepest platform integration, strongest platform-specific UX, separate implementations.
- React Native/Expo: TypeScript product teams, shared client logic, broad ecosystem; budget for native escape hatches.
- Flutter: consistent cross-platform rendering and Dart ownership; validate platform integrations and app size.
- Mobile web/PWA: reach and deployment speed; validate offline, installability, device API, and store requirements.

## Implement

Design navigation, lifecycle, deep links, permissions, offline/error recovery, safe areas, keyboard behavior, accessibility, and state restoration explicitly. Keep business rules outside view components and platform bridges narrow. Profile lists, images, startup, animation, and network behavior on representative physical devices.

## Verify

Test slow network, background/foreground, interrupted authentication, denied permissions, smallest supported screen, text scaling, and a release build. Do not claim mobile readiness from a desktop simulator alone.
