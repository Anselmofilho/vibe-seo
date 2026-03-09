# StoryBrand Homepage Framework

## Overview

The vibe-seo homepage follows Donald Miller's StoryBrand framework, a proven structure for converting visitors into customers.

## The 7 Sections

### 1. Hero (HeroStoryBrand.astro)
**Purpose:** Clear offer + call to action

The hero immediately tells visitors:
- What you offer
- How it makes their life better
- What action to take

### 2. Empathy (EmpathySection.astro)
**Purpose:** Show you understand their problems

List 3-4 pain points your audience faces. This builds trust because they feel understood.

### 3. Plan (PlanSection.astro)
**Purpose:** Simple 3-step process

Show how easy it is to work with you:
1. Step 1 (e.g., "Schedule a Call")
2. Step 2 (e.g., "Get a Custom Plan")
3. Step 3 (e.g., "See Results")

### 4. Services (ServicesSection.astro)
**Purpose:** What you offer

Display your main services. Configured in `site.config.ts → services`.

### 5. Authority (AuthoritySection.astro)
**Purpose:** Social proof and credentials

Show stats, certifications, and testimonials. Configured in `site.config.ts → authority`.

### 6. Failure (FailureSection.astro)
**Purpose:** What's at stake

Highlight risks of NOT taking action. Creates urgency.

### 7. Success (SuccessSection.astro)
**Purpose:** Vision of the future

Paint a picture of success. What life looks like after working with you.

## Customization

### Config-driven sections
Services and Authority sections read from `site.config.ts`.

### Copy-driven sections
Empathy, Plan, Failure, and Success sections contain narrative copy directly in the `.astro` files. Look for `<!-- CUSTOMIZE: ... -->` comments.

## Reference
- Book: *Building a StoryBrand* by Donald Miller
- Website: [storybrand.com](https://storybrand.com)
