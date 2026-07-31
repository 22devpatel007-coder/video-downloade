# DESIGN.md

# MediaFlow - Design System

**Version:** 1.0 (MVP)

**Status:** Draft

---

# 1. Design Philosophy

MediaFlow should feel modern, clean, and trustworthy.

The interface should focus on the content and actions instead of decorative effects.

Every screen should answer three questions immediately:

* What can I do?
* Where do I click?
* What happens next?

The design should avoid unnecessary complexity while remaining visually appealing.

---

# 2. Design Principles

## Simplicity

Every element must have a purpose.

Avoid:

* Complex layouts
* Decorative gradients
* Excessive shadows
* Overloaded pages

---

## Speed

Users should never wait because of unnecessary animations.

Animations should improve usability, not distract from it.

---

## Consistency

Every button, card, form, spacing, and icon should follow the same design language.

---

## Accessibility

The interface must remain usable for everyone.

Support:

* Keyboard navigation
* Visible focus states
* High contrast
* Readable typography
* Proper spacing

---

# 3. Theme

The application supports:

* Light Mode
* Dark Mode
* System Theme

The user's preference should be remembered.

---

# 4. Color Palette

## Primary Green

Purpose

* Primary buttons
* Success states
* Active navigation
* Progress indicators

```
#22C55E
```

---

## Accent Yellow

Purpose

* Highlights
* Warnings
* Selected badges
* Small decorative elements

```
#EAB308
```

Never use yellow as a page background.

---

## White

Light mode background

```
#FFFFFF
```

---

## Black

Dark mode background

```
#0F0F0F
```

---

## Text Colors

Light Mode

Primary

```
#111827
```

Secondary

```
#6B7280
```

Dark Mode

Primary

```
#F9FAFB
```

Secondary

```
#9CA3AF
```

---

## Border Colors

Light

```
#E5E7EB
```

Dark

```
#2A2A2A
```

---

## Success

```
#16A34A
```

---

## Error

```
#DC2626
```

---

## Warning

```
#F59E0B
```

---

# 5. Typography

Font Family

```
Inter
```

Fallback

```
system-ui
```

---

Heading Sizes

H1

48px

H2

36px

H3

30px

H4

24px

H5

20px

Body

16px

Small Text

14px

Caption

12px

---

Font Weight

Regular

400

Medium

500

Semi Bold

600

Bold

700

---

# 6. Border Radius

Buttons

12px

Cards

16px

Input Fields

12px

Modal

20px

---

# 7. Shadow

Very soft only.

Do not use heavy shadows.

Card

```
0 2px 8px rgba(0,0,0,0.08)
```

Dark Mode

```
0 2px 8px rgba(0,0,0,0.35)
```

---

# 8. Spacing System

Use an 8px spacing scale.

Available spacing

```
4

8

16

24

32

40

48

64

80

96
```

Avoid random spacing values.

---

# 9. Responsive Breakpoints

Mobile

```
0 - 639px
```

Tablet

```
640 - 1023px
```

Laptop

```
1024 - 1279px
```

Desktop

```
1280+
```

---

# 10. Page Layout

Maximum Width

```
1280px
```

Centered

Yes

Padding

Desktop

32px

Tablet

24px

Mobile

16px

---

# 11. Navigation

Desktop

```
Logo

Home

History

Settings

About

Dark Mode Toggle
```

Mobile

Hamburger Menu

Dark Mode Toggle

Logo

---

# 12. Home Page Layout

Top Navigation

↓

Hero Section

↓

URL Input

↓

Download Button

↓

Video Preview

↓

Quality Selection

↓

Download Button

↓

Footer

---

# 13. Hero Section

Contains

Application Name

Short Description

Supported Platforms

Paste URL Field

Download Button

No background illustration.

No large banner image.

---

# 14. Input Field

Rounded

12px

Height

52px

Placeholder

```
Paste YouTube or Instagram link...
```

Focus Border

Green

Invalid Border

Red

---

# 15. Buttons

Primary

Green background

White text

Hover

Slightly darker green

Disabled

Gray

---

Secondary

White

Border

Green

Text

Green

---

Danger

Red

White text

---

# 16. Cards

Cards display:

Thumbnail

↓

Video Title

↓

Duration

↓

Platform

↓

Quality List

↓

Download Button

---

Card Style

Rounded

16px

Soft Shadow

Light Border

---

# 17. Thumbnail

Aspect Ratio

16:9

Rounded Corners

12px

Object Fit

Cover

---

# 18. Quality Selector

Each quality displayed as a selectable card.

Example

1080p

120 MB

MP4

Selectable

Selected item:

Green Border

Green Check Icon

---

# 19. Download Button

Width

100%

Desktop

Auto width

Height

52px

States

Normal

Hover

Loading

Disabled

Completed

---

# 20. Loading States

While fetching data

Show Skeleton Loader

Not Spinner

Skeleton includes

Thumbnail

Title

Quality List

Download Button

---

# 21. Empty State

Display

Large Download Icon

Message

```
Paste a YouTube or Instagram URL to begin.
```

---

# 22. Error State

Display

Red icon

Title

```
Something went wrong
```

Description

Human-readable explanation

Retry Button

---

# 23. Success State

Display

Green Check Icon

Message

```
Download started successfully.
```

---

# 24. Icons

Use

Lucide React

Style

Outline

Consistent size

20–24px

---

# 25. Animations

Maximum Duration

200ms

Allowed

Fade

Scale

Slide

Hover

Forbidden

Bounce

Flash

Long transitions

Large movement

---

# 26. Accessibility

Every button

Accessible label

Every image

Alt text

Keyboard navigation

Required

Focus outline

Always visible

Minimum touch target

44×44px

---

# 27. Footer

Contains

Application Name

Version

Supported Platforms

GitHub Link (Future)

Copyright

---

# 28. Dark Mode

Background

```
#0F0F0F
```

Cards

```
#181818
```

Border

```
#2A2A2A
```

Text

```
#F9FAFB
```

Buttons

Remain Green

Accent Yellow

Remain unchanged

---

# 29. Mobile Design Rules

Everything must fit without horizontal scrolling.

Buttons

Full Width

Cards

Stack vertically

Navigation

Collapse into menu

Input

Full Width

Spacing

16px

---

# 30. Tablet Rules

Two-column layout where appropriate.

Maintain comfortable spacing.

---

# 31. Desktop Rules

Centered layout.

Maximum width

1280px

Balanced white space.

---

# 32. Performance Rules

Avoid:

* Large background images
* Heavy gradients
* Video backgrounds
* Large icon packs
* Unused animations

Target:

Fast loading

Minimal layout shift

Smooth interactions

---

# 33. Design Checklist

Every screen must satisfy:

* Responsive
* Accessible
* Fast
* Consistent spacing
* Consistent typography
* Supports Light Mode
* Supports Dark Mode
* No unnecessary decoration
* Clear user actions
* Professional appearance

---

# End of DESIGN.md
