# Remix of Klario: Your Document Navigator

Klario — AI Document Assistant for International Students in Germany

Build a polished, production-quality frontend for a web application called Klario.

Product

Klario is an AI-powered document assistant designed for international students living in Germany.

Users can:

Upload or scan German documents

Translate German documents into English

Understand what the document means in simple language

Automatically identify important dates, deadlines, amounts, and required actions

Automatically categorize documents

Securely store documents

Search their document history

Ask AI questions about individual documents

Track documents that require action

The product should feel like a combination of a premium document-management application, a personal assistant, and a modern European banking application.

Design direction

Use a classic, elegant, trustworthy visual language.

Do NOT make it look like a generic AI startup.

Avoid:

excessive gradients

neon colors

futuristic graphics

excessive glassmorphism

huge AI robot illustrations

childish icons

overly rounded cards

excessive animations

Prefer:

warm white / ivory backgrounds

dark charcoal typography

muted deep green / teal accents

subtle borders

restrained shadows

elegant serif headings combined with a clean sans-serif body font

generous whitespace

editorial European aesthetic

high information density without feeling cluttered

The visual feeling should be:
German bureaucracy made simple.

Think:

premium European fintech

modern document archive

sophisticated university administration platform

classic editorial design

Brand

Name: Klario

Tagline:

"Understand your documents. Know what to do next."

Primary navigation:

Dashboard
Documents
Action Center
Calendar
Categories
AI Assistant
Settings

Main dashboard

Create a beautiful dashboard with:

Header:

Klario logo

Search

Notifications

User avatar

Hero section:

"Good afternoon."

"Understand your documents. Know what to do next."

Primary button:

"+ Add document"

Secondary actions:

Scan document

Upload PDF

Upload image

Below this, create an "Needs your attention" section.

Example cards:

Residence Permit
Category: Immigration
Status: Action required
Deadline: 21 August
Priority: High

Health Insurance
Category: Insurance
Status: Waiting for response
Deadline: 27 August
Priority: Medium

University
Category: Education
Status: Completed

Then create:

"Recent documents"

Show documents with:

category icon

sender

document title

date

status

deadline if applicable

Document detail page

Create a sophisticated document viewer.

Top:

Back to Documents

Sender:
"Ausländerbehörde München"

Title:
"Residence Permit — Additional Documents"

Metadata:
12 August 2026
Immigration
Action required

Prominent status panel:

"Action required"

"Deadline: 21 August 2026"

Then create tabs:

Original
Translation
AI Insights

AI Insights tab

Show:

"What is this?"

"This letter concerns your residence permit application."

"Important information"

Appointment date

Deadline

Required documents

Reference number

"Your next steps"

Prepare your enrollment certificate

Bring your passport

Attend the appointment

Include a small disclaimer:

"AI-generated explanation. Always verify important information against the original document."

Privacy panel

Show:

"Privacy protection"

"Sensitive information was protected before AI processing."

Display examples:

Name: •••••••••
ID number: ••••••472
Address: •••••••••

Button:
"View protected information"

Do not reveal sensitive mock information directly.

Document upload flow

Create a beautiful multi-step upload experience.

Step 1:
"Add your document"

Options:

Take photo

Upload image

Upload PDF

Step 2:
"Processing document"

Show a progress timeline:

✓ Document uploaded
✓ Text extracted
✓ Sensitive information protected
● AI analysis
○ Translation
○ Finalizing

Step 3:
"Document ready"

Show:

detected category

sender

deadline

urgency

short explanation

Button:
"View document"

Action Center

Create a dedicated page called:

"Action Center"

Group tasks into:

Overdue
Due soon
Upcoming
Completed

Each action should show:

document

action

deadline

priority

checkbox

open document button

Example:

"Submit enrollment certificate"
Residence Permit
Due 21 August

Categories page

Create elegant category cards:

Government
Immigration
Education
Housing
Insurance
Banking
Employment
Tax
Telecommunications
Other

Each category should show document count.

Calendar

Create a clean calendar showing automatically extracted deadlines.

Example:

21 AUG
Residence Permit
Submit enrollment certificate

27 AUG
Health Insurance
Send requested document

AI Assistant

Create an AI assistant page with a calm, professional interface.

Header:

"Klario Assistant"

Subtitle:

"Ask questions about your documents."

Example prompts:

"What does my latest letter from the Ausländerbehörde mean?"

"What documents do I need for my residence permit?"

"Which documents require action this week?"

"Explain this German legal term in simple English."

The assistant should be able to reference the user's stored documents.

Use a restrained AI interface — no futuristic chatbot styling.

Search

Create global document search.

Search examples:

"residence permit"
"TK"
"deadline"
"documents from university"
"letters from landlord"

Show search results grouped by:

Documents

Actions

Categories

Settings

Include:

Account
Language
Notifications
Privacy
Security
AI preferences
Data retention
Export data
Delete account

Privacy page should prominently communicate:

"Your documents belong to you."

"Sensitive information is protected before AI processing."

"Manage what Klario is allowed to process."

Include toggles for:

Protect names
Protect addresses
Protect identification numbers
Protect financial information
Protect contact information

Responsive design

The application must work beautifully on:

Desktop
Tablet
Mobile

On mobile:

use bottom navigation

make document scanning a prominent action

simplify dashboard cards

use full-screen document viewer

Components

Build reusable components:

DocumentCard
DocumentStatusBadge
DeadlineCard
ActionCard
CategoryCard
PrivacyBadge
ProcessingTimeline
DocumentViewer
TranslationPanel
AIInsightPanel
UploadDropzone
SearchBar
NotificationPanel
EmptyState
ConfirmationDialog

Technical requirements

Use:

React

TypeScript

Tailwind CSS

shadcn/ui where appropriate

clean reusable components

realistic mock data

accessible UI

responsive layouts

loading states

empty states

error states

skeleton loaders

toast notifications

Do not implement fake AI logic.

Create clean service interfaces so the frontend can later connect to a FastAPI backend.

Example service structure:

documentsApi
analysisApi
translationApi
actionsApi
categoriesApi
searchApi
authApi

The final result should look like a serious startup product that could eventually be shown to investors or real international students.

The central design principle is:

Klario should make complicated German paperwork feel understandable, organized, and manageable.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c40e37f7-69aa-4c26-8610-e5509b90ae7a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
