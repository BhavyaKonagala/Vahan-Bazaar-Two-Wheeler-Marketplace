# Vahan Bazar Two-Wheeler Marketplace Design Guidelines

## Design Approach Selection

**Reference-Based Approach**: Drawing inspiration from successful automotive marketplaces like AutoTrader, Cars.com, and CarDekho, combined with e-commerce patterns from platforms like Amazon and Flipkart. This approach prioritizes visual appeal and product showcase while maintaining functional clarity.

## Core Design Principles

- **Product-First Visual Hierarchy**: Vehicle images and key specs take center stage
- **Trust and Credibility**: Clean, professional aesthetic that builds confidence in transactions
- **Information Density Balance**: Rich product data presented without overwhelming users
- **Mobile-First Responsive**: Optimized for mobile browsing and quick decisions

## Color Palette

### Primary Brand Colors
- **Primary Blue**: 220 85% 45% (Deep, trustworthy automotive blue)
- **Secondary Blue**: 220 70% 60% (Lighter variant for accents)

### Supporting Colors
- **Success Green**: 140 70% 45% (For positive actions, availability)
- **Warning Orange**: 35 90% 55% (For alerts, limited offers)
- **Error Red**: 0 80% 50% (For warnings, sold out)
- **Neutral Gray**: 220 10% 20% (Text, borders)
- **Light Gray**: 220 15% 95% (Backgrounds, cards)

### Background Treatments
- Clean white backgrounds for product cards
- Subtle light gray (#F8F9FA) for page backgrounds
- Gradient overlays on hero sections using primary blue variants

## Typography

**Primary Font**: Roboto (Google Fonts)
- Headers: Roboto Medium (500) - 24px, 20px, 18px
- Body: Roboto Regular (400) - 16px, 14px
- Captions: Roboto Light (300) - 12px

**Secondary Font**: Roboto Condensed for data-heavy sections
- Specifications tables and comparison views

## Layout System

**Material-UI Spacing Units**: Consistent 8px grid system
- Common spacing: 8px, 16px, 24px, 32px, 48px
- Container max-width: 1200px
- Grid breakpoints: xs(0), sm(600), md(960), lg(1280), xl(1920)

## Component Library

### Navigation
- Top navigation with logo, search bar, and user actions
- Category tabs for Bikes/Scooters/EVs
- Breadcrumb navigation on product pages

### Product Cards
- Large vehicle image (16:9 aspect ratio)
- Brand logo overlay
- Price prominently displayed
- Key specs (mileage, engine) as badges
- Quick action buttons (Compare, Favorite)

### Data Displays
- Specification tables with alternating row colors
- Comparison charts with highlighted differences
- Price trend graphs with blue accent lines

### Forms & Inputs
- Material-UI outlined textfields
- Chip-based filter selections
- Range sliders for price/mileage filters
- Multi-select dropdowns for brands

### CTAs & Actions
- Primary buttons: Blue with white text
- Secondary buttons: Outlined blue
- Floating action buttons for quick actions (Compare, Favorite)

## Page-Specific Guidelines

### Homepage
- Hero banner showcasing featured vehicles
- Category cards with representative vehicle images
- Featured deals section with promotional styling

### Product Listings
- Grid layout (3-4 columns desktop, 2 mobile)
- Sidebar filters with collapsible sections
- Sort dropdown with clear visual hierarchy

### Product Details
- Large image gallery with thumbnail navigation
- Tabbed content for specs, reviews, offers
- Sticky CTA section for test ride booking

### Comparison Tool
- Side-by-side layout with synchronized scrolling
- Highlighted differences in spec rows
- Visual indicators for better/worse values

## Images Section

### Hero Images
- **Homepage Hero**: Wide banner (1920x600px) showcasing multiple vehicle types in a showroom setting
- **Category Heroes**: Smaller banners (1920x300px) for Bikes, Scooters, EVs sections

### Product Images
- **Main Gallery**: High-resolution vehicle photos (800x600px) from multiple angles
- **Thumbnail Grid**: 150x150px preview images
- **Brand Logos**: 120x60px transparent PNGs for consistent sizing

### Supporting Visuals
- **Showroom Photos**: Interior/exterior shots for dealer listings
- **Feature Icons**: Simple line icons for specifications (fuel type, transmission)
- **Placeholder Images**: Consistent gray placeholders for missing vehicle photos

## Responsive Behavior

- **Desktop**: Full feature set with sidebar filters and multi-column grids
- **Tablet**: Collapsible filters, 2-column product grids
- **Mobile**: Bottom sheet filters, single-column layout, thumb-friendly touch targets