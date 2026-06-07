MMU Clubs Directory Website – Prototype Enhancement & Bug Fix Instructions
Objective

Modify the existing MMU Clubs Directory Website prototype into a fully functioning university club discovery and membership platform suitable for academic demonstration and assignment assessment.

The current UI design is visually complete but lacks realistic interaction and user flows.

Improve the prototype to simulate real-world student club management and membership experiences.

General Design Guidelines

Maintain existing design language:

Modern university platform
Clean and professional
Inspired by Stripe, Notion, Apple Education
Primary Color: #2F6BFF
Secondary: Blue-Purple Gradient
Rounded corners: 12px
Soft shadows
Inter font
Auto Layout enabled
Responsive design retained
1. Fix My Dashboard Button Visual State
Current Problem

The "My Dashboard" button becomes fully white when not hovered.

This makes it appear disabled and causes poor visual hierarchy.

Required Fix

Create proper button states.

Default State
Background: rgba(47,107,255,0.08)
Border: 1px solid #2F6BFF
Text: #2F6BFF
Radius: 12px
Hover State
Background: #2F6BFF
Text: White
Shadow:
0px 8px 24px rgba(47,107,255,0.2)
Active State
Background:
Linear Gradient
(#2F6BFF → #7A5CFF)
Text: White
Interaction

When clicked:

Navigate to Student Dashboard.

Highlight button as active navigation item.

UX Goal

The button must always appear interactive and visible.

2. Fix Search Bar Functionality
Current Problem

The search bar is only decorative.

Typing does nothing.

Searching returns no result.

Required Fix

Convert search bar into a functional club search experience.

Placeholder

Search clubs, interests, or categories

Search Suggestions

While typing:

Show dropdown suggestions.

Examples:

MMU Coding Club
Robotics Club
Basketball Club
Photography Club
Debate Society
Business Society
Volunteer Club
Search Categories

Keywords should match:

Technology
Tech
Coding
Programming
Robotics
AI

Results:

MMU Coding Club
Robotics Club
Sports
Sports
Basketball
Football
Badminton

Results:

Basketball Club
Football Club
Arts
Arts
Photography
Music
Design

Results:

Photography Club
Music Society
Business
Business
Entrepreneurship
Marketing

Results:

Business Society
Search Result Interaction

When user presses Enter:

Display matching club cards
Scroll to results section
Highlight matched cards
No Results State

Display:

No clubs found.

Try another keyword or browse categories.

Include:

Browse Categories button

Prototype Interaction

Create prototype links for:

Search Query → Search Result State

Search Query → No Result State

3. Fix Notification Bell Functionality
Current Problem

Notification icon does nothing.

Required Fix

Create an interactive notification center.

Click Behavior

Clicking notification bell opens dropdown overlay.

Animation:

Smart Animate

Duration:

250ms

Notification Panel

Width:

320px

Background:

White

Radius:

12px

Shadow:

0px 12px 32px rgba(0,0,0,0.12)

Notifications

Display:

🔔 Robotics Club recruitment opens this week

📅 Basketball Club event tomorrow at 7 PM

🎉 You joined Photography Club successfully

📢 New AI Workshop available

🔔 Debate Society approved your application

Notification Actions

Buttons:

View All Notifications

Mark All As Read

Notification Badge

Default:

2 unread notifications

When panel opens:

Unread count changes to:

0

Badge disappears.

Empty State

Icon

"No new notifications"

"We'll notify you when something important happens."

4. Implement Multiple Membership Types

Different clubs should have different joining methods.

Membership Type A
Open Membership

Badge:

🟢 Open Membership

Examples:

Photography Club
Gaming Club
Basketball Club
User Flow

User clicks:

Join Club

Open modal.

Title:

Join Photography Club

Message:

You can join immediately.

Display:

WhatsApp QR Code

or

Telegram QR Code

Buttons:

Join Group

Close

Success State

Display:

Successfully joined Photography Club.

Add club to:

My Clubs

Membership Type B
Application Required

Badge:

🟡 Approval Required

Examples:

Debate Society
Student Council
Volunteer Club
User Flow

Button:

Apply to Join

Open application modal.

Fields:

Full Name
Student ID
Faculty
Why do you want to join?

Buttons:

Submit Application

Cancel

After Submission

Display:

Application Submitted

Your request is being reviewed.

Status:

Pending Approval

Dashboard Update

Move club into:

Applications Section

Display:

Debate Society

Status:

Pending Review

Expected Response Time:

3–5 Days

Membership Type C
Membership Fee Required

Badge:

🔵 Paid Membership

Examples:

Business Society
Investment Club
Professional Development Club
User Flow

Button:

Pay & Join

Open payment modal.

Payment Information

Membership Fee:

RM20 per Semester

Payment Methods:

Touch 'n Go eWallet
DuitNow QR
Online Banking

Display payment QR code placeholder.

Buttons

Pay Now

Cancel

Payment Success

Display:

Payment Successful

Welcome to Business Society.

Add club into:

My Clubs

5. Club Detail Page Improvements

Add new section:

Membership Information

Display

Membership Type

Examples:

🟢 Open Membership

🟡 Approval Required

🔵 Membership Fee Required

Dynamic CTA

Open Membership

Button:

Join Now

Application Required

Button:

Apply Now

Paid Membership

Button:

Pay & Join

6. Dashboard Improvements

Modify dashboard structure.

Section 1

My Clubs

Display:

Photography Club
Basketball Club
Business Society

Status:

Active Member

Section 2

Pending Applications

Display:

Debate Society
Volunteer Club

Status:

Pending Approval

Section 3

Upcoming Events

Display timeline.

Example:

Tomorrow

Basketball Friendly Match

Friday

AI Workshop

Saturday

Photography Walk

Section 4

Notifications

Latest club updates.

Section 5

Suggested Clubs

Based on interests.

Examples:

Interested in Technology:

Robotics Club
Coding Club

Interested in Arts:

Photography Club
Design Club
7. Required Prototype Flows

Create fully connected prototype interactions.

Flow 1

Home

↓

Search Club

↓

Club Detail

↓

Join Club (Open Membership)

↓

QR Modal

↓

Success Message

↓

Dashboard

Flow 2

Home

↓

Club Detail

↓

Apply to Join

↓

Application Form

↓

Submission Success

↓

Pending Approval Dashboard

Flow 3

Home

↓

Club Detail

↓

Pay & Join

↓

Payment Modal

↓

Payment Success

↓

Dashboard

Flow 4

Home

↓

Notification Bell

↓

Notification Panel

↓

Mark As Read

↓

Badge Updated

Flow 5

Home

↓

My Dashboard

↓

Student Dashboard