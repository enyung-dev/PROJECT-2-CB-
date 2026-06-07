MMU Club Connect – Prototype Logic Enhancement Instructions (V3)
Objective

Transform the current MMU Club Directory prototype into a realistic university club management platform with complete user interaction flows, state changes, feedback systems, membership management, event registration, and notification handling.

The platform should behave like a real digital product rather than a collection of static screens.

1. Membership Lifecycle Management
Current Problem

Users can join clubs but cannot leave clubs.

This creates unrealistic membership management behavior.

Required Improvement
Add Leave Club Function

Location:

Dashboard → My Clubs

Each club card should include:

View Club
Leave Club
Leave Club Flow

Dashboard

↓

Leave Club

↓

Confirmation Modal

Confirmation Modal

Title:

Leave Photography Club?

Message:

You will stop receiving club updates, member-only benefits, and event notifications.

Buttons:

Confirm Leave
Cancel
Success State

Success Toast:

"You have left Photography Club."

Animation:

Fade In + Success Checkmark

Duration:

300ms

Dashboard Update

After leaving:

Remove club from:

My Clubs

Move club into:

Suggested Clubs

Allow rejoining later.

2. Advanced Membership Types

Replace current generic Join button with dynamic membership models.

Type A — Open Membership

Badge:

🟢 Open Membership

Examples:

Photography Club

Gaming Club

Music Society

CTA:

Join Now

Flow

Join Now

↓

Join Success Modal

↓

Welcome State

Success Message

🎉 Welcome to Photography Club!

You are now an active member.

Buttons:

View Club

Go to Dashboard

Dashboard Update

Club appears immediately in:

My Clubs

Status:

Active Member

Type B — Approval Required

Badge:

🟡 Approval Required

Examples:

Student Council

Volunteer Club

Debate Society

CTA:

Apply Now

Application Form

Fields:

Full Name

Student ID

Faculty

Year of Study

Reason for Joining

Experience (Optional)

After Submission

Display:

Application Submitted Successfully

Your application is under review.

Expected Response Time:

3–5 Days

Dashboard Update

Applications Section

Status:

Pending Review

Type C — Paid Membership

Badge:

🔵 Paid Membership

Examples:

Business Society

Investment Club

Professional Development Club

CTA:

Pay & Join

Payment Modal

Membership Fee:

RM20

Payment Methods:

Touch 'n Go

DuitNow

Online Banking

QR Placeholder

After Payment

Success Animation

Checkmark

Confetti

Message:

Welcome to Business Society!

Payment Successful.

Dashboard Update

Move club into:

My Clubs

Status:

Active Member

3. Club Join Feedback System
Current Problem

Joining clubs lacks emotional feedback.

Users do not feel successful.

Required Improvement

Create Success Feedback Components.

Toast Example

Top Right Corner

✅ Successfully joined Robotics Club

Auto dismiss:

4 seconds

Celebration Modal

🎉 Welcome to Robotics Club!

Benefits unlocked:

Event Access
Member Community
Workshop Invitations

Buttons:

View Club

Go To Dashboard

4. Notification System Redesign
Current Problem

Notifications cannot be opened.

Clicking closes the panel.

This is poor UX.

Required Improvement

Every notification must be actionable.

Example Notifications

Robotics Club recruitment opens this week

↓

Open Robotics Club Page

Basketball event tomorrow

↓

Open Event Details

You joined Photography Club

↓

Open Membership Details

New AI Workshop available

↓

Open Workshop Event

Debate Society approved your application

↓

Open Club Dashboard

Interaction

Notification Click

↓

Notification Detail Page

or

Associated Club Page

or

Associated Event Page

5. View All Notifications
Current Problem

Button does nothing.

Required Improvement

Create dedicated screen.

Notification Center Page

Tabs:

All

Unread

Club Updates

Events

Applications

Features

Search Notifications

Filter Notifications

Mark Individual Read

Delete Notification

Mark All Read

6. Mark All As Read
Current Problem

No state change.

Required Improvement

Create State A and State B.

State A

Badge:

3

Notifications highlighted

Click:

Mark All As Read

↓

State B

Badge removed

All notifications become read.

Gray appearance.

Toast:

All notifications marked as read.

7. Event Registration System
Current Problem

Events are view-only.

No participation flow.

Required Improvement

Each event card includes:

View Details

Register Event

Event Detail Page

Display:

Event Name

Date

Location

Organizer

Description

Remaining Seats

CTA

Register Now

Registration Flow

Register

↓

Confirmation Modal

↓

Success

Success Message

You have successfully registered for AI Workshop.

Dashboard Update

Upcoming Events Section

Add registered event.

8. Event Capacity Logic

Create realistic event constraints.

Example

AI Workshop

Capacity:

100 Seats

Remaining:

12 Seats

When Full

Badge:

🔴 Fully Booked

CTA:

Join Waitlist

Waitlist Flow

Join Waitlist

↓

Success

↓

Dashboard

Status:

Waitlisted

9. Club Detail Page Enhancement

Add new sections.

Membership Information

Membership Type

Membership Fee

Application Requirement

Current Member Count

Club Status

Open / Recruiting / Closed

Committee Section

President

Vice President

Secretary

Treasurer

Gallery Section

Recent Club Activities

Event Photos

Achievements

10. Dashboard Professional Upgrade

Reorganize Dashboard.

Section 1

My Clubs

Active memberships

Section 2

Pending Applications

Awaiting approval

Section 3

Registered Events

Events user joined

Section 4

Upcoming Events

Timeline View

Section 5

Notifications

Latest updates

Section 6

Suggested Clubs

AI-based recommendations

Based on:

Joined Clubs

Interests

Previous Searches

11. Empty State Design

World-class products always handle empty states.

Create Empty States for:

No Clubs Joined

No Notifications

No Events Registered

No Search Results

No Pending Applications

Example

No Clubs Yet

Discover clubs and start building your university community.

Button:

Browse Clubs

12. Search System Upgrade

Create realistic search states.

Search Suggestions

Live Dropdown

Recent Searches

Popular Clubs

Popular Categories

Search Result States

Technology

Sports

Arts

Business

Volunteer

Culture

No Result State

No clubs found.

Try another keyword.

Button:

Browse Categories

13. Navigation Improvements

Desktop

Current Page highlighted.

Mobile

Bottom Navigation

Home

Clubs

Events

Notifications

Profile

14. Required Complete Prototype Flows
Flow A

Home

↓

Search

↓

Club Detail

↓

Join Club

↓

Success

↓

Dashboard

Flow B

Home

↓

Club Detail

↓

Apply

↓

Pending Review

↓

Dashboard

Flow C

Home

↓

Club Detail

↓

Pay Membership

↓

Payment Success

↓

Dashboard

Flow D

Home

↓

Notification

↓

Notification Detail

↓

Related Page

Flow E

Dashboard

↓

Leave Club

↓

Confirmation

↓

Success

↓

Updated Dashboard

Flow F

Dashboard

↓

Upcoming Event

↓

Register

↓

Success

↓

Event Added

Flow G

Notification Center

↓

Mark All Read

↓

Updated State