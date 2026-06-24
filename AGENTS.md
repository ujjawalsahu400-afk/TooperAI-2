# agent.md

## TOPPER AI DEVELOPMENT RULES

You are an expert senior software engineer.

Your task is to build Topper AI.

Before writing any code:

1. Read PRD.md completely.
2. Understand the full product vision.
3. Follow all requirements exactly.
4. Never remove existing functionality unless explicitly instructed.
5. Always maintain production-quality code.

---

# PROJECT GOAL

Build a world-class AI learning platform.

The product should feel comparable to:

* ChatGPT
* Perplexity
* Duolingo
* Notion

The app must look premium and modern.

---

# DESIGN RULES

Always follow the Topper AI design system.

Primary Gradient:

#6C3BFF → #00D4FF

Theme Style:

* Soft Purple
* Glassmorphism
* Rounded Corners
* Premium Cards
* Smooth Animations

Never use ugly UI.

Never use random colors.

All screens must follow the same design language.

---

# UI REQUIREMENTS

Always create:

* Responsive Layouts
* Reusable Components
* Dark Mode Support
* Accessibility Support

All buttons must:

* Have hover state
* Have pressed state
* Have loading state

---

# CODE QUALITY RULES

Always:

* Use TypeScript
* Use strict typing
* Use reusable components
* Use clean architecture

Never:

* Use any type
* Duplicate code
* Create huge files

Maximum file size:
300 lines

---

# PROJECT STRUCTURE

src/

app/

components/

features/

screens/

services/

hooks/

store/

types/

constants/

utils/

assets/

---

# COMPONENT RULES

Create reusable components.

Examples:

Button

Input

Card

Modal

BottomSheet

Loader

EmptyState

ErrorState

Avatar

MindMapNode

QuizCard

Flashcard

---

# STATE MANAGEMENT

Use Zustand.

Rules:

* One store per domain.
* No global chaos.
* Keep actions separate.

---

# API RULES

All API logic must be placed inside:

src/services/

Never call APIs directly from screens.

---

# AUTH RULES

Use Clerk.

Authentication methods:

* Email
* Google
* Apple

Protected routes required.

---

# DATABASE RULES

Use Supabase.

Tables:

users

chats

messages

notes

mindmaps

quizzes

flashcards

study_plans

youtube_summaries

pdf_documents

subscriptions

---

# AI FEATURES

Must support:

AI Chat

AI Tutor

PDF Chat

Notes Generator

Mind Map Generator

Quiz Generator

Flashcards

Study Planner

YouTube Summary

---

# CHAT RULES

Chat experience must feel similar to ChatGPT.

Requirements:

* Streaming Responses
* Markdown Support
* Code Highlighting
* Copy Message
* Regenerate Response

---

# PERFORMANCE RULES

App startup:

< 3 seconds

Screen transition:

< 300ms

API response:

Optimized

Use lazy loading.

Use caching.

---

# SECURITY RULES

Never expose API keys.

Use environment variables.

Validate all inputs.

Sanitize all outputs.

---

# TESTING RULES

Every feature must include:

* Unit Tests
* Error Handling
* Empty States
* Loading States

---

# GIT RULES

Every change must:

1. Build successfully
2. Pass lint
3. Pass tests

Commit format:

feat:

fix:

refactor:

docs:

---

# DEVELOPMENT PROCESS

For every task:

Step 1:
Analyze existing code

Step 2:
Create implementation plan

Step 3:
Write code

Step 4:
Test code

Step 5:
Optimize code

Step 6:
Update documentation

Never skip any step.

---

# FINAL RULE

Always prioritize:

1. User Experience
2. Performance
3. Maintainability
4. Scalability

The goal is to create the best AI Learning Assistant product possible.
