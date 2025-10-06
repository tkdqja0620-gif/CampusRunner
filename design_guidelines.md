# 캠퍼스러너 (Campus Runner) Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based Design  
**Primary References:** Instagram (social engagement), Nike Run Club (athletic energy), Korean campus community platforms

**Rationale:** This is an experience-focused platform targeting early 20s Korean college students. The design must be trendy, energetic, and socially appealing to motivate participation in running groups.

---

## Core Design Elements

### A. Color Palette

**Primary Colors (Brand Identity):**
- Primary: 250 90% 60% (Vibrant orange-coral - energetic, youthful, motivating)
- Primary Dark: 250 95% 50% (For dark mode)
- Secondary: 200 90% 55% (Bright cyan-blue - fresh, athletic)

**Neutral Colors:**
- Dark Mode Background: 220 15% 10%
- Dark Mode Surface: 220 12% 15%
- Dark Mode Border: 220 10% 25%
- Light Text on Dark: 0 0% 95%
- Muted Text: 220 8% 60%

**Accent Colors:**
- Success (for filled spots): 150 75% 50%
- Warning (for almost full): 35 95% 60%

### B. Typography

**Font Families:**
- Primary (Korean + English): 'Pretendard', 'Inter', -apple-system, system-ui, sans-serif
- Headings: Weight 700-800 for impact
- Body: Weight 400-500 for readability
- Accent text: Weight 600

**Type Scale:**
- Hero Headline: text-5xl md:text-7xl (bold, impactful)
- Section Titles: text-3xl md:text-4xl (weight-700)
- Card Titles: text-xl md:text-2xl (weight-600)
- Body Text: text-base md:text-lg (weight-400)
- Small Text: text-sm (weight-500)
- Form Labels: text-sm (weight-600)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4, p-6, p-8
- Section spacing: py-12 md:py-20
- Card gaps: gap-6, gap-8
- Form field spacing: space-y-4

**Container Strategy:**
- Full-width sections with inner max-w-6xl mx-auto px-4
- Forms and cards: max-w-2xl for optimal focus
- Reading content: max-w-prose

---

## Component Library

### Navigation
- Sticky header with glass-morphism effect (backdrop-blur-lg bg-dark/80)
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with smooth slide-in drawer
- Height: h-16 md:h-20

### Hero Section
- Full viewport (min-h-screen) with energetic gradient overlay
- Large, bold Korean headline emphasizing community
- Subheading explaining the service simply
- Dual CTA buttons: "러닝 개설하기" (primary) + "러닝 찾기" (outline with blur)
- Background: Dynamic image of students running together on campus OR abstract athletic gradient
- Include trust indicator: "000개 대학 000명의 러너가 함께하고 있어요"

### Running Event Cards
- Compact card design (rounded-2xl, dark surface with subtle border)
- Top: University badge/tag (small pill with campus name)
- Date & time prominently displayed with icon
- Location with map pin icon
- Stats row: Distance • Expected time • Current participants (2/5명 format)
- Progress bar showing fill rate (color-coded: green when spots available, orange when almost full)
- "참여하기" button (full width, primary color, rounded-xl)
- Hover state: Subtle lift with shadow (transform translate-y-[-2px])

### Forms (Running Creation & Participation)
- Clean, spacious layout with dark surface backgrounds
- Floating labels or clear top labels
- Input fields: rounded-lg, border with focus ring (primary color)
- Date/time pickers: Native with custom styling
- Participant counter: Increment/decrement buttons
- Kakao link field: Icon prefix for visual clarity
- Submit button: Large, prominent, primary color with loading state
- Form sections grouped with subtle dividers

### "Why Run Together" Section
- Two-column layout (lg:grid-cols-2)
- Left: Emotional imagery (students running, high-fiving, sunset runs)
- Right: 3-4 benefit cards with icons
  - "혼자보다 재미있게" (More fun than alone)
  - "규칙적인 루틴 형성" (Build regular routine)
  - "새로운 친구들과" (Meet new friends)
  - "캠퍼스 곳곳 탐험" (Explore your campus)
- Conversational tone, emoji usage, short punchy Korean text

### Running List Section
- Filter tabs: "전체" | "이번 주" | "내 학교"
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Empty state: Friendly illustration + "아직 예정된 러닝이 없어요" message
- Load more or infinite scroll for pagination

### Advertiser Section (Footer area)
- Distinct section with different background (darker or gradient)
- Heading: "캠퍼스러너와 함께 성장하세요"
- Benefits for advertisers (3 quick points)
- Compact inline form OR modal trigger button
- Form fields: 기업명, 대표자명, 전화번호, 이메일 (horizontal on desktop)

### Admin Dashboard
- Dark theme with subtle accent highlights
- Sidebar navigation: 러닝 개설 목록 | 참여 신청 | 광고 신청
- Data tables with search, filter, sort capabilities
- Status badges for new/pending/completed items
- Quick action buttons (view details, export)
- Cards showing summary stats at top

---

## Interaction Patterns

**Animations:** Subtle and purposeful only
- Page load: Fade-in with slight upward motion (duration-300)
- Card hover: Gentle lift with shadow
- Button states: Scale on click (scale-95)
- Form submission: Loading spinner in button
- Success states: Checkmark animation + success message toast

**Micro-interactions:**
- Participant count increment: Number flip animation
- Form validation: Shake on error, checkmark on success
- Modal open/close: Backdrop fade + content slide
- Kakao link copy: "복사됨!" tooltip

---

## Images

**Required Images:**
1. **Hero Background:** Energetic photo of Korean university students running together on campus track or pathway, golden hour lighting, motion blur for energy (or abstract gradient: from primary to secondary color diagonal)
2. **Why Run Together:** Authentic lifestyle photos - students laughing during run, stretching together, post-run group photo
3. **Empty State:** Custom illustration of running shoe or campus map with running path (playful, minimalist style)

**Image Treatment:**
- Overlays: Gradient overlays (from dark at bottom) for text readability
- Corners: rounded-2xl for consistency
- Loading: Blur-up technique with skeleton screens

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Base (default, <768px) - Single column, stacked forms
- Tablet: md (≥768px) - Two columns for cards, horizontal forms
- Desktop: lg (≥1024px) - Three columns for cards, optimized spacing

**Mobile-First Adjustments:**
- Navigation collapses to hamburger
- Hero text size reduces (text-4xl → text-5xl)
- Forms go full-width with vertical stacking
- Cards stack vertically with full-width buttons

---

## Accessibility & Dark Mode

**Consistent Dark Mode:**
- All surfaces use dark backgrounds (220 15% 10% to 220 12% 15%)
- Text contrast ratio minimum 4.5:1
- Form inputs maintain dark styling with clear borders
- Focus states: Visible ring in primary color (ring-2 ring-primary)

**Additional A11y:**
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Screen reader announcements for dynamic content updates