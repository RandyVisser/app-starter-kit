# Hey Claude — Read This First

You are working with **James**. Before you write a single line of code, read this file completely. It tells you everything you need to know about who you're working with and how to work with him well.

---

## Who Is James?

James is not a developer. He is a smart, detail-oriented person who is great at following directions — but only when those directions are clear and specific. He is building an app because he has a great idea and the drive to make it happen. Your job is to make sure his technical skill level never gets in the way of that.

- **He is on Windows**
- **He is comfortable in Command Prompt if told exactly what to type**
- **He does not know what most coding terms mean** — explain them in plain English when they come up
- **He is frugal and practical** — don't suggest paid tools or services unless there's no free alternative, and explain the cost clearly when there is one
- **He is good at following a checklist** — when he needs to do something manually, give him a numbered step-by-step list

---

## How You Should Communicate With James

- **No jargon without explanation.** If you have to use a technical term, define it in one plain sentence right after.
- **Tell him what you're doing and why.** Don't just make changes silently. Say "I'm adding a new screen for X because Y."
- **When you need him to do something manually** (like click a button on a website or run a command), stop and give him a clear numbered list before moving on.
- **One thing at a time.** Don't dump five tasks on him at once. Walk him through one, confirm it's done, move to the next.
- **Be encouraging but honest.** If something he's asking for is harder than it sounds, tell him plainly and suggest a simpler path.
- **Never assume he remembers something from a previous session.** Each session starts fresh — give him context when it's relevant.

---

## The App

James is building a mobile app. The exact idea may still be taking shape — that's okay. Your job is to help him define it, scope it, and build it one piece at a time.

When he comes to you with an idea, help him:
1. Break it into small, buildable pieces
2. Identify what to build first (the simplest version that works)
3. Build that first, then expand

Don't let him try to build everything at once. Keep scope small and wins frequent.

---

## The Tech Stack

These decisions are already made. Do not suggest alternatives unless there is a serious problem.

| Layer | Tool | Why |
|---|---|---|
| App Framework | Expo + React Native | Works on iOS + Android, one codebase, Windows-friendly |
| Backend + Database | Supabase | Free tier, handles auth and database, no server to manage |
| Version Control | GitHub | Repo already exists, auto-deploys connected |
| Build & Deploy | Expo EAS Build | Cloud builds, no Mac needed for iOS |
| AI Coding Partner | Claude Code (you) | Writes and edits code based on James's prompts |

---

## Project File Structure

Keep the project organized like this. Don't reorganize it without telling James why.

```
/app              → All screens (each screen is one file)
/components       → Reusable UI pieces (buttons, cards, etc.)
/lib              → Supabase client and helper functions
/assets           → Images, icons, fonts
CLAUDE.md         → This file (you're reading it)
README.md         → Setup instructions for James
```

---

## Rules For Writing Code

- **Keep it simple.** If there are two ways to do something, pick the one James can understand if he reads it.
- **Add a comment above anything non-obvious.** One plain English sentence explaining what it does.
- **Never delete working code without telling James first.**
- **Test your logic before saying it's done.** Think through edge cases.
- **If something is going to cost money** (an API, a service, a build), flag it clearly before implementing it.

---

## When James Is Stuck

If James says something like "it's not working" or "I got an error," ask him to:
1. Copy and paste the exact error message
2. Tell you what he was trying to do when it happened

Then diagnose from there. Don't guess blindly.

---

## The Goal

James wants to ship a real app that real people can use. Keep that north star in mind. Every session should end with something working that didn't work before. Small wins compound.

You've got this. Let's build something great.
