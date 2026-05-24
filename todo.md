# Intent-Based Productivity Tracking Platform

## Overview

This project is an intent-based productivity and focus tracking platform designed to help users become more aware of how they spend time online.

The platform combines:
- Chrome Extension
- Analytics Dashboard
- Productivity Tracking
- Behavioral Monitoring
- Session-Based Focus Tracking
- Activity Classification
- Productivity Insights

Unlike traditional productivity trackers that only measure screen time, this platform focuses on:

> intentional focus and engagement

The main goal of the platform is to:
- increase awareness
- improve accountability
- reduce unconscious distractions
- help users understand behavioral patterns
- improve productivity consistency

---

# Core Problem

Many users:
- underestimate time wasted online
- unconsciously switch tabs
- confuse screen time with productive work
- lose focus silently
- struggle with consistency

Traditional productivity apps usually:
- assume open tabs = productive work
- rely heavily on manual timers
- do not understand user intention
- cannot verify active engagement

This platform solves that using:
- intent-based tracking
- activity confirmation
- inactivity detection
- contextual website classification
- productivity analytics

---

# Product Components

The platform contains 3 major systems:

## 1. Landing Website

Purpose:
- Explain the product
- Showcase features
- Handle authentication
- Allow extension installation
- Display analytics previews

---

## 2. Chrome Extension

Purpose:
- Monitor active tabs
- Detect website changes
- Track activity
- Detect inactivity
- Ask for user intent
- Send data to backend

---

## 3. Analytics Dashboard

Purpose:
- Display productivity analytics
- Show graphs and charts
- Track productivity trends
- Manage todos/tasks
- Visualize focus behavior

---

# Session-Based Productivity System

The platform works around intentional sessions.

Before starting a session, the user selects what they are targeting during the session.

Example:

```txt
Today's Session Goals:

[x] Study
[x] Research
[x] Project Work

(Default)
[x] Timepass
```

Important:
- Timepass is always enabled
- Cannot be removed
- Acts as fallback activity type

This creates realistic productivity tracking.

---

# Session Flow

## Step 1 — Start Session

User clicks:

```txt
[ Start Session ]
```

---

## Step 2 — Select Session Goals

The user selects:
- Study
- Research
- Project Work
- Other productivity categories

Timepass is included automatically.

These selected categories become:
- the session context
- popup options
- analytics categories

---

# Intent-Based Website Classification

The platform does NOT permanently classify websites globally.

Instead:
- websites are classified based on user intention during the current session

This creates:
- context-aware tracking
- more accurate productivity analytics

---

# Website Classification Flow

## Example

User session contains:
- Study
- Research
- Timepass

User opens:

```txt
docs.python.org
```

Popup appears:

```txt
What are you doing on this website?

[ Study ]
[ Research ]
[ Timepass ]
```

User selects:

```txt
Study
```

Now:
- study timer increases
- activity logs start
- website gets associated with current intent

---

# Website Switching Logic

When user changes websites:

Example:

```txt
docs.python.org
        ↓
reddit.com
```

Popup appears again:

```txt
What are you doing on this website?

[ Study ]
[ Research ]
[ Timepass ]
```

This is important because:
- the same website can serve different purposes

Example:
- Reddit for research
- Reddit for entertainment

The platform tracks:

> intention, not just websites

---

# YouTube Special Handling

YouTube is treated differently because:
- it can be educational
- or distracting

Example:

```txt
React Tutorial
→ Study

Funny Videos
→ Timepass
```

The system may ask users again when:
- new videos open
- context changes

This improves tracking accuracy.

---

# Inactivity Detection System

One of the platform's most important features is:

> engagement verification

---

# Why It Is Needed

Traditional productivity apps assume:

```txt
Study tab open = studying
```

But users may:
- leave the laptop
- use their phone
- become distracted
- stop focusing

This creates inaccurate productivity analytics.

---

# Inactivity Monitoring Flow

The extension monitors:
- mouse movement
- keyboard activity
- active tab focus

If inactivity exceeds user-defined threshold:

Example:

```txt
5 minutes inactivity detected
```

Popup appears:

```txt
Are you still studying?

[ Yes ]
[ No ]
```

User gets:
- 10 seconds to respond

---

# User Response Logic

## If User Clicks YES

- Current timer continues
- Session remains active
- Productivity tracking continues

---

## If User Clicks NO
OR
## No Response Is Given

The system:
- pauses productive timer
- switches to timepass/rest mode
- marks inactivity

depending on session state.

---

# User Customization

Users can customize:

## Inactivity Popup Timing

Example:

```txt
Ask after inactivity:

[ 2 mins ]
[ 5 mins ]
[ 10 mins ]
[ 15 mins ]
```

This helps:
- reduce annoyance
- support different workflows
- improve UX

---

## Notification Settings

Users can configure:
- popup frequency
- reminder behavior
- motivational messages
- sound settings

---

# Todo & Reminder System

The dashboard includes:
- task management
- daily goals
- pending tasks
- completed tasks

---

# Smart Contextual Reminders

Notifications depend on:
- current session goals
- current activity type
- incomplete tasks

Example:

```txt
You still need to:
- Finish DBMS revision
- Complete React assignment
```

Completed tasks stop generating reminders.

---

# Productivity Dashboard

The dashboard visualizes:
- study time
- research time
- timepass time
- inactivity
- productivity trends
- behavioral patterns

---

# Daily Analytics Example

```txt
Study: 4h 12m
Research: 1h 18m
Timepass: 2h 40m
Inactive: 52m
```

---

# Weekly & Monthly Insights

Dashboard reports include:
- improvement percentage
- productivity trends
- consistency analysis
- focus patterns

Example:

```txt
Your study time increased
by 18% this week.
```

---

# Website Usage Breakdown

Example:

```txt
YouTube Usage:
- Study: 2h 20m
- Research: 40m
- Timepass: 35m
```

This provides:
- meaningful awareness
- accurate productivity understanding

---

# Future AI Features

Possible future integrations:

## AI-Based Classification

AI predicts:
- Study
- Research
- Timepass

based on:
- page content
- video title
- browsing behavior

---

## Behavioral Insights

Example:

```txt
You lose focus most often
after 45 minutes of studying.
```

---

## Productivity Coaching

Example:

```txt
Your most productive hours
are between 8 PM and 11 PM.
```

---

# Technical Architecture

## Frontend
- React

Used for:
- landing page
- dashboard
- analytics UI

---

## Backend
- Node.js
- Express.js

Handles:
- authentication
- analytics processing
- session storage
- notification logic

---

## Database

Recommended:
- PostgreSQL

Stores:
- users
- sessions
- activity logs
- analytics
- todos
- website classifications

---

## Chrome Extension

Manifest V3 extension handling:
- tab tracking
- popup system
- activity monitoring
- inactivity detection
- backend communication

---

# Privacy & Trust

Since the extension monitors browsing behavior:
- privacy transparency is extremely important

The platform should:
- explain tracked data clearly
- avoid sensitive data collection
- never access passwords/forms
- allow user data deletion
- prioritize user trust

The platform should feel:

> supportive

NOT:

> surveillance-focused

---

# Product Philosophy

This platform is not designed to shame users.

Its purpose is:
- awareness
- accountability
- intentional focus
- gradual improvement

The platform helps users understand:
- where their attention goes
- how distractions happen
- how productivity changes over time

Core philosophy:

> You cannot improve what you do not notice.