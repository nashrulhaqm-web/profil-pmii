---
name: "PMII Rayon Saintek UIN SGD — Design System"
description: "Modern editorial tech-activism design system for PMII Rayon Fakultas Sains dan Teknologi UIN Sunan Gunung Djati Cabang Kota Bandung, harmonizing Deep Navy, PMII Golden Yellow, and Electric Blue."
---

## Overview

This design system powers the digital presence of **PMII Rayon Fakultas Sains dan Teknologi (Saintek) — Komisariat UIN Sunan Gunung Djati Cabang Kota Bandung**. It embodies a **Modern Editorial Tech-Activism** aesthetic: clean, intellectual, and authoritative.

Designed for university science and technology students, prospective new members (MAPABA), and campus stakeholders, the visual language bridges traditional Islamic student movement values (*Dzikir, Fikir, Amal Sholeh*) with the precision of scientific inquiry and modern software engineering.

## Colors

The palette is extracted directly from the official national PMII shield logo and the PMII Rayon Saintek UIN Bandung emblem:

- **Primary (Deep Navy Blue `#0A192F`):** Anchors the sticky navigation bar, hero section, and footer with institutional authority and intellectual depth.
- **Secondary (PMII Golden Yellow `#F5B800`):** Reserved for primary calls to action (*Daftar MAPABA*, *Gabung MAPABA*), active highlights, and key organizational badges. Paired with `#0A192F` text for high-contrast legibility.
- **Tertiary & Tech Accents (Electric Blue `#006398` & Cyan `#38BDF8`):** Represents the Saintek identity—used for subtle geometric circuit/grid accents, department tags, and category indicators.
- **Neutrals (Crisp White `#FFFFFF` & Light Slate `#F8FAFC`):** Provides clean, breathable editorial surfaces for content sections, trilogy cards, and news articles.

```yaml
colors:
  primary: "#0A192F"
  on-primary: "#FFFFFF"
  primary-container: "#162A4A"
  on-primary-container: "#CBD5E1"
  secondary: "#F5B800"
  on-secondary: "#0A192F"
  secondary-container: "#FEF3C7"
  on-secondary-container: "#402D00"
  tertiary: "#006398"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#E0F2FE"
  on-tertiary-container: "#003351"
  electric-cyan: "#38BDF8"
  on-electric-cyan: "#0A192F"
  surface: "#F8FAFC"
  on-surface: "#0F172A"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface-variant: "#475569"
  outline: "#64748B"
  outline-variant: "#CBD5E1"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A geometric sans-serif pairing balances bold, authoritative display headlines with crisp, highly readable editorial body copy. **Plus Jakarta Sans** drives all headings and navigation labels, **Inter** handles long-form body text and metadata, and **Source Code Pro** provides technical precision for department codes, dates, and stat badges.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

Desktop-first **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px` centered container with `24px`–`32px` horizontal padding) built on an `8px` spacing rhythm. Generous vertical section padding (`64px`–`80px`) separates editorial blocks while keeping the overlapping Trilogy Value Cards anchored cleanly across the Hero-to-Content transition.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface contrast** (Deep Navy `#0A192F` vs. Crisp White `#FFFFFF` vs. Light Slate `#F8FAFC`) and **crisp 1px hairline borders** (`outline-variant` `#CBD5E1`). Elevated floating elements—such as the overlapping Trilogy Value Cards and Hero stat badges—use subtle, diffused navy-tinted ambient shadows (`shadow-lg` / `shadow-xl`) rather than heavy drop shadows.

## Shapes

Cards, photo frames, and primary containers use a consistent **12px (`rounded-md`)** corner radius for a crisp, structured editorial feel. Buttons use **8px (`rounded`)** or **12px (`rounded-md`)** for solidity, while department tags, status badges, and category pills use **full pill (`rounded-full`)** geometry.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and restrained. Interactive controls (buttons, nav links, department pills, and article cards) respond with `150ms` ease-out color and transform transitions. Nothing loops or distracts from reading.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Authoritative, intellectual, and welcoming (*Nalar Sains & Pergerakan*). Copy is written in clear, formal-yet-energetic Indonesian suited to university STEM students and campus stakeholders.
- **Capitalisation:** Title Case for navigation items, section headings, and CTA buttons (*Daftar MAPABA*, *Jelajahi Profil*); Sentence case for descriptions and article summaries.
- **Terminology:** Consistently use *Kader*, *MAPABA*, *PKD*, *Rayon Saintek*, *Komisariat UIN SGD*, and *Cabang Kota Bandung*.
- **Logo Integrity:** Both the official national PMII shield logo and the PMII Rayon Saintek UIN Bandung logo must always appear side-by-side in their exact original aspect ratios and colors without cropping, tinting, or distortion.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
