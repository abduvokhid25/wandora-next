 Ventura Design System
> AI-Powered Travel Platform — Design Rules & Guidelines

---

## 1. COLORS

### Primary Palette
```
--color-primary:        #c9922a   /* Gold — asosiy accent */
--color-primary-dark:   #a67420   /* Gold dark — hover */
--color-primary-light:  #fff4e0   /* Gold light — background */
--color-primary-border: #e8c97a   /* Gold border */

--color-dark:           #1a1f36   /* Navy — asosiy qora */
--color-dark-light:     #2d3561   /* Navy light — hover */
```

### Background
```
/* Light mode */
--color-bg-primary:     #ffffff   /* Asosiy sahifa fon */
--color-bg-secondary:   #faf9f6   /* Section fon */
--color-bg-tertiary:    #f5f3ee   /* Card hover fon */
--color-bg-gold:        #fff4e0   /* Gold accent fon */

/* Dark mode */
--color-bg-dark:        #0d1117   /* Asosiy dark fon */
--color-bg-dark-surface:#161b22   /* Card, panel */
--color-bg-dark-hover:  #21262d   /* Hover holat */
```

### Text
```
/* Light mode */
--color-text-primary:   #1a1f36   /* Asosiy matn */
--color-text-secondary: #6b7280   /* Ikkinchi darajali */
--color-text-tertiary:  #9ca3af   /* Hint, placeholder */
--color-text-gold:      #c9922a   /* Gold matn */
--color-text-inverse:   #ffffff   /* Qora fon ustida */

/* Dark mode */
--color-text-dark-primary:   #e8e0d0  /* Asosiy — issiq oq */
--color-text-dark-secondary: #9ca3af  /* Ikkinchi darajali */
--color-text-dark-gold:      #d4a843  /* Gold — biroz yorqin */
```

### Status
```
--color-success:        #10b981   /* Yashil */
--color-warning:        #f59e0b   /* Sariq */
--color-danger:         #ef4444   /* Qizil */
--color-info:           #3b82f6   /* Ko'k */
```

### Border
```
--color-border-light:   rgba(0,0,0,0.08)     /* Eng yengil */
--color-border-default: rgba(0,0,0,0.12)     /* Default */
--color-border-strong:  rgba(0,0,0,0.20)     /* Kuchli */
--color-border-gold:    #c9922a              /* Gold border */
--color-border-dark:    rgba(255,255,255,0.08) /* Dark mode */
```

### Badge Colors (Tour rank)
```
TREND:   background: #c9922a  color: #fff
TOP:     background: #1a1f36  color: #fff
POPULAR: background: #10b981  color: #fff
NEW:     background: #3b82f6  color: #fff
```

---

## 2. TYPOGRAPHY

### Font Family
```
--font-heading: 'Playfair Display', serif    /* Sarlavhalar */
--font-body:    'Inter', sans-serif          /* Matn, UI */
```

### Font Scale
```
/* Display — Hero sarlavha */
font-family: 'Playfair Display', serif;
font-size:   56px;
font-weight: 900;
line-height: 1.0;
usage:       Hero section, landing page

/* H1 — Sahifa sarlavhasi */
font-family: 'Playfair Display', serif;
font-size:   42px;
font-weight: 700;
line-height: 1.1;
usage:       Page title (AI Planner, About Us)

/* H2 — Section sarlavhasi */
font-family: 'Playfair Display', serif;
font-size:   32px;
font-weight: 700;
line-height: 1.2;
usage:       Homepage sections (Top Destinations, Trend Tours)

/* H3 — Card sarlavhasi */
font-family: 'Inter', sans-serif;
font-size:   22px;
font-weight: 600;
line-height: 1.3;
usage:       Tour card title, section subtitle

/* H4 — Panel sarlavhasi */
font-family: 'Inter', sans-serif;
font-size:   18px;
font-weight: 600;
line-height: 1.4;
usage:       Dashboard panel, modal title

/* Body Large */
font-family: 'Inter', sans-serif;
font-size:   16px;
font-weight: 400;
line-height: 1.7;
usage:       Hero subtitle, about us matn

/* Body (Default) */
font-family: 'Inter', sans-serif;
font-size:   14px;
font-weight: 400;
line-height: 1.6;
usage:       Asosiy matn, card description

/* Body Small */
font-family: 'Inter', sans-serif;
font-size:   13px;
font-weight: 400;
line-height: 1.6;
usage:       Secondary info, meta data

/* Caption */
font-family: 'Inter', sans-serif;
font-size:   12px;
font-weight: 400;
line-height: 1.5;
usage:       Footer, timestamp, hint

/* Label */
font-family: 'Inter', sans-serif;
font-size:   11px;
font-weight: 600;
letter-spacing: 1.5px;
text-transform: uppercase;
color:       #c9922a;
usage:       Section label, badge, tag
```

### Typography Rules
```
✅ Heading → Playfair Display (serif)
✅ Body, UI → Inter (sans-serif)
✅ Label, badge → Inter 600 + uppercase + letter-spacing
❌ Heading da Inter ishlatma
❌ Body da Playfair ishlatma
❌ Font-weight 700+ ni body da ishlatma
```

---

## 3. SPACING

```
--space-xs:   4px    /* Icon gap, chip ichida */
--space-sm:   8px    /* Button gap, badge */
--space-md-sm:12px   /* Card ichki gap */
--space-md:   16px   /* Card padding, grid gap */
--space-lg:   24px   /* Section gap, panel padding */
--space-xl:   32px   /* Section padding */
--space-2xl:  48px   /* Page padding, hero */
--space-3xl:  64px   /* Section vertikal padding */
--space-4xl:  80px   /* Sahifa top padding */
```

### Spacing Rules
```
✅ Card padding:         16px (md)
✅ Section gap:          24px (lg)
✅ Page horizontal:      48px (2xl)
✅ Section vertikal:     64px (3xl)
✅ Grid gap (cards):     16px (md)
✅ Grid gap (sections):  24px (lg)
❌ Random pixel qiymat ishlatma
❌ Spacing tokenlardan tashqariga chiqma
```

---

## 4. BORDER RADIUS

```
--radius-xs:     4px      /* Badge, tag, chip */
--radius-sm:     8px      /* Button sm, input */
--radius-md:     12px     /* Button default, stat card */
--radius-lg:     16px     /* Tour card, panel */
--radius-xl:     20px     /* Modal, form panel */
--radius-2xl:    24px     /* Hero section card */
--radius-full:   9999px   /* Pill button, search bar */
--radius-circle: 50%      /* Avatar, icon button */
```

### Radius Rules
```
✅ Tour card:      16px (lg)
✅ Input:           10px (md-sm)
✅ Button default:  10px (md-sm)
✅ Button pill:     9999px (full)
✅ Avatar:          50% (circle)
✅ Badge:           20px (full)
✅ Modal:           20px (xl)
✅ Stat card:       12px (md)
❌ Hamma joyda bir xil radius ishlatma
❌ Random radius qiymat ishlatma
```

---

## 5. SHADOWS

```
--shadow-none:  none
--shadow-sm:    0 2px 8px rgba(0,0,0,0.06)    /* Stat card, chip */
--shadow-md:    0 4px 24px rgba(0,0,0,0.08)   /* Panel, dropdown */
--shadow-lg:    0 8px 40px rgba(0,0,0,0.12)   /* Modal, popup */
--shadow-gold:  0 8px 32px rgba(201,146,42,0.2) /* Card hover */
```

### Shadow Rules
```
✅ Default card:    shadow-none + border
✅ Card hover:      shadow-gold + gold border
✅ Dropdown:        shadow-md
✅ Modal:           shadow-lg
✅ Stat card:       shadow-sm
❌ Hamma elementda shadow ishlatma
❌ Dark mode da kuchli shadow ishlatma
```

---

## 6. BUTTONS

### Variants
```scss
/* Primary Gold — asosiy action */
background: #c9922a;
color: #fff;
border: none;
border-radius: 10px;
padding: 12px 24px;
font-size: 14px;
font-weight: 500;
hover: background: #a67420;

/* Primary Dark — ikkinchi darajali */
background: #1a1f36;
color: #fff;
border: none;
border-radius: 10px;
padding: 12px 24px;
hover: background: #2d3561;

/* Outline Gold — tertiary */
background: transparent;
color: #c9922a;
border: 1.5px solid #c9922a;
border-radius: 10px;
padding: 12px 24px;
hover: background: #fff4e0;

/* Outline Default — neutral */
background: transparent;
color: #1a1f36;
border: 1.5px solid rgba(0,0,0,0.12);
border-radius: 10px;
padding: 12px 24px;
hover: border-color: #c9922a; color: #c9922a;

/* Ghost — link style */
background: transparent;
color: #c9922a;
border: none;
padding: 12px 24px;
hover: opacity: 0.8;

/* Pill — filter, AI action */
border-radius: 9999px;
```

### Sizes
```scss
/* Large — Hero CTA */
padding: 16px 32px;
font-size: 16px;
font-weight: 600;
border-radius: 12px;

/* Medium — Default */
padding: 12px 24px;
font-size: 14px;
font-weight: 500;
border-radius: 10px;

/* Small — Card ichida */
padding: 8px 16px;
font-size: 13px;
border-radius: 8px;

/* XS — Badge, tag */
padding: 5px 12px;
font-size: 11px;
font-weight: 600;
border-radius: 6px;
```

### Icon Buttons
```scss
/* Neutral */
width: 40px; height: 40px;
border-radius: 10px;
background: var(--color-bg-secondary);
border: 0.5px solid var(--color-border-default);

/* Gold */
width: 40px; height: 40px;
border-radius: 10px;
background: #fff4e0;
border: 0.5px solid #c9922a;
color: #c9922a;

/* Round */
width: 40px; height: 40px;
border-radius: 50%;
background: #c9922a;
color: #fff;
```

### Button Rules
```
✅ Asosiy CTA → Primary Gold
✅ Ikkinchi darajali → Primary Dark
✅ Saqlash, bekor qilish → Outline
✅ "See all", "View more" → Ghost
✅ Filter, interest chip → Pill
✅ Har bir button da icon bo'lishi shart emas
✅ Loading holat → disabled + opacity 0.7
❌ Bir sahifada 3 ta Primary Gold button ishlatma
❌ Button matn ALL CAPS bo'lmasin (faqat label da)
```

---

## 7. CARDS

### Tour Card
```scss
background: #ffffff;
border: 0.5px solid rgba(0,0,0,0.08);
border-radius: 16px;
overflow: hidden;
cursor: pointer;
transition: all 0.25s;

/* Image — 55% */
height: 185px;
position: relative;

/* Content — 45% */
padding: 14px;
height: ~152px;
display: flex;
flex-direction: column;
justify-content: space-between;

/* Hover */
border-color: #c9922a;
box-shadow: 0 8px 32px rgba(201,146,42,0.12);
transform: translateY(-3px);

/* Badge — top right */
top: 10px; right: 10px;
font-size: 10px; font-weight: 600;
padding: 3px 10px; border-radius: 20px;

/* Like button — top left */
top: 10px; left: 10px;
width: 32px; height: 32px; border-radius: 50%;
background: rgba(255,255,255,0.92);
color: #c9922a;

/* Footer (price + stats) */
display: flex;
justify-content: space-between;
align-items: center;
padding-top: 10px;
border-top: 0.5px solid rgba(0,0,0,0.08);

/* Price */
font-size: 17px; font-weight: 600; color: #c9922a;

/* Stats (views + rating) */
display: flex; gap: 10px; align-items: center;

/* Views */
font-size: 12px; color: #9ca3af;
icon: ti-eye;

/* Rating */
font-size: 12px; color: #6b7280;
icon: ti-star; color: #c9922a;
```

### Destination Card
```scss
border-radius: 16px;
overflow: hidden;
height: 200px;
cursor: pointer;
transition: transform 0.2s;

/* Overlay */
background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);

/* Hover */
transform: scale(1.02);

/* Info (bottom) */
padding: 16px;
display: flex;
justify-content: space-between;
align-items: flex-end;
```

### Guide Card
```scss
background: #ffffff;
border: 0.5px solid rgba(0,0,0,0.08);
border-radius: 16px;
padding: 20px;
text-align: center;

/* Avatar */
width: 64px; height: 64px;
border-radius: 50%;
background: linear-gradient(135deg, #c9922a, #a67420);

/* Hover */
border-color: #c9922a;
box-shadow: 0 4px 20px rgba(201,146,42,0.1);
```

### Events Card
```scss
background: #ffffff;
border: 0.5px solid rgba(0,0,0,0.08);
border-radius: 16px;
overflow: hidden;
cursor: pointer;
transition: all 0.25s;

/* Image */
height: 160px;
position: relative;

/* Date badge — top left */
position: absolute; top: 12px; left: 12px;
background: #fff; border-radius: 10px; padding: 6px 10px;
day: font-size 18px, font-weight 700, color #c9922a;
month: font-size 10px, font-weight 600, uppercase;

/* Category badge — top right */
position: absolute; top: 12px; right: 12px;
font-size: 10px; font-weight: 600;
padding: 3px 10px; border-radius: 20px;
Festival → #c9922a
Culture  → #1a1f36
Food     → #10b981
Music    → #7c3aed
Sport    → #ef4444

/* Body */
padding: 14px;

/* Footer */
display: flex; justify-content: space-between;
border-top: 0.5px solid rgba(0,0,0,0.08);

/* Learn more button */
background: #fff4e0; color: #c9922a;
border: 0.5px solid #c9922a; border-radius: 20px;
padding: 4px 12px; font-size: 12px;
hover: background #c9922a; color #fff;

/* Hover */
border-color: #c9922a;
box-shadow: 0 8px 32px rgba(201,146,42,0.12);
transform: translateY(-3px);
```

### Stat Card (Admin/Dashboard)
```scss
background: var(--color-bg-secondary);
border-radius: 12px;
padding: 16px;
/* Shadow yo'q */

/* Icon */
width: 36px; height: 36px;
border-radius: 8px;
background: #fff4e0;
color: #c9922a;

/* Value */
font-size: 24px;
font-weight: 600;

/* Change */
color: #10b981;
font-size: 11px;
```

---

## 8. INPUTS & FORMS

### Input Default
```scss
padding: 11px 14px;
border: 1.5px solid rgba(0,0,0,0.12);
border-radius: 10px;
font-size: 14px;
font-family: 'Inter', sans-serif;
background: #ffffff;
transition: border-color 0.2s;

/* Focus */
border-color: #c9922a;
outline: none;

/* Placeholder */
color: #9ca3af;
```

### Input States
```scss
/* Success */
border-color: #10b981;
hint-color: #10b981;

/* Error */
border-color: #ef4444;
hint-color: #ef4444;

/* Disabled */
opacity: 0.6;
cursor: not-allowed;
background: var(--color-bg-secondary);
```

### Select
```scss
/* Input bilan bir xil stil */
appearance: none;
background-image: chevron-down svg;
background-position: right 12px center;
padding-right: 36px;
```

### Search Bar
```scss
background: #ffffff;
border: 1.5px solid rgba(0,0,0,0.12);
border-radius: 9999px;
padding: 8px 8px 8px 16px;
display: flex;
align-items: center;

/* Focus */
border-color: #c9922a;

/* Button */
background: #c9922a;
border-radius: 9999px;
padding: 8px 20px;
color: #fff;
```

### Form Rules
```
✅ Har bir input da label bo'lsin
✅ Icon li input da icon rangi gold bo'lsin
✅ Focus holat → gold border
✅ Error holat → red border + hint matn
✅ Success holat → green border + hint matn
✅ Placeholder → #9ca3af rangi
❌ Placeholder matn label o'rnini bosmasin
❌ Required maydon belgilashni unutma (*)
```

---

## 9. NAVIGATION

### Navbar (Top.tsx)
```scss
position: fixed;
top: 0; left: 0; right: 0;
z-index: 1000;
height: 80px;
padding: 0 48px;

/* Default (Hero ustida) */
background: transparent;

/* Scroll qilganda */
background: rgba(0,0,0,0.6);
backdrop-filter: blur(10px);

/* Logo */
font-size: 18px;
font-weight: 700;
color: #fff;
letter-spacing: 3px;

/* Links */
font-size: 14px;
font-weight: 500;
color: rgba(255,255,255,0.75);
text-transform: uppercase;
letter-spacing: 0.5px;

/* Active link */
color: #fff;
background: rgba(255,255,255,0.1);
border-radius: 4px;
```

---

## 10. SECTIONS LAYOUT

### Homepage Section
```scss
/* Section wrapper */
padding: 80px 0;

/* Container */
max-width: 1300px;
margin: 0 auto;
padding: 0 48px;

/* Section header */
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 40px;

/* Grid — Tour cards */
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 24px;

/* Grid — Destination cards */
display: grid;
grid-template-columns: 1fr 1fr 1.5fr;
gap: 16px;
```

---

## 11. DARK MODE

```scss
/* Background */
background: #0d1117;
surface: #161b22;
hover: #21262d;

/* Text */
primary: #e8e0d0;
secondary: #9ca3af;

/* Gold accent */
color: #d4a843;  /* biroz yorqinroq */

/* Border */
rgba(255,255,255,0.08);

/* Card */
background: #161b22;
border: 0.5px solid rgba(255,255,255,0.08);
```

---

## 12. AI ELEMENTS

### AI Badge
```scss
display: inline-flex;
align-items: center;
gap: 6px;
color: #c9922a;
font-size: 13px;
font-weight: 500;
/* Icon: ✦ yoki sparkles */
```

### AI Button
```scss
/* Pill shape */
background: #1a1f36;
color: #fff;
border-radius: 9999px;
padding: 14px 32px;
font-size: 15px;
font-weight: 600;

/* Icon (gold) */
color: #c9922a;
```

---

## 13. QOIDALAR (DO / DON'T)

### ✅ DO
```
1. Rang sxemasida faqat belgilangan tokenlarni ishlatish
2. Heading → Playfair Display
3. Body/UI → Inter
4. Hover effekt → gold border + translateY(-3px)
5. Border → 0.5px (ingichka)
6. Transition → 0.2s ease
7. Icon → gold rang (#c9922a)
8. Active/selected holat → gold accent
9. Card → border + border-radius + hover
10. Button label → Sentence case
```

### ❌ DON'T
```
1. Random rang ishlatma — token tizimidan foydalanish
2. Font-size 11px dan kichik ishlatma
3. ALL CAPS matn (faqat label va navbar links)
4. 3 dan ortiq font-weight (400, 500, 600, 700 yetarli)
5. Kuchli box-shadow default holatda
6. Border-radius inconsistency (card 16px, boshqasi 20px)
7. Inline style — scss classdan foydalanish
8. Placeholder matnni label sifatida ishlatma
9. Juda ko'p animation — subtle bo'lsin
10. Rang kontrast past bo'lmasin (accessibility)
```

---

## 14. COMPONENT CHECKLIST

AI agent loyihani tekshirganda shu ro'yxatni ko'zdan kechirsin:

```
COLORS:
  [ ] Primary gold: #c9922a ishlatilganmi?
  [ ] Dark: #1a1f36 ishlatilganmi?
  [ ] Random rang yo'qmi?
  [ ] Status ranglar to'g'rimi?

TYPOGRAPHY:
  [ ] Heading → Playfair Display?
  [ ] Body → Inter?
  [ ] Font-size tokenlardan?
  [ ] Font-weight 400/500/600/700 dan biri?

SPACING:
  [ ] Spacing tokenlardan foydalanilganmi?
  [ ] Card padding 16px?
  [ ] Section padding 64px vertikal?

CARDS:
  [ ] Tour card rasm 185px (55%)?
  [ ] Border 0.5px?
  [ ] Border-radius 16px?
  [ ] Hover effekt: gold border + shadow + translateY?

BUTTONS:
  [ ] Asosiy CTA → Primary Gold?
  [ ] Button radius 10px?
  [ ] Hover effekt?
  [ ] Loading holat?

INPUTS:
  [ ] Border 1.5px?
  [ ] Border-radius 10px?
  [ ] Focus → gold border?
  [ ] Placeholder rangi #9ca3af?

NAVBAR:
  [ ] Height 80px?
  [ ] Padding 0 48px?
  [ ] Transparent default?
  [ ] Scroll → blur background?
```

---

*Ventura Design System v1.0 — 2026*
*AI-Powered Travel Platform*
