# Your App Starter Kit 🚀
### Set up once. Build forever.

Hey James — your buddy Randy set this up for you. This is everything you need to go from zero to building your app. Follow each step in order and don't skip anything. If something doesn't work, copy the error message and paste it into Claude Code — it'll help you fix it.

---

## Before You Start — What You're Setting Up

Here's plain English for what each tool does:

| Tool | What it does |
|---|---|
| **Node.js** | The engine that runs your app on your computer |
| **Git** | Saves your code and syncs it to GitHub |
| **GitHub** | Where your code lives online (like Google Drive, but for code) |
| **Claude Code** | Your AI coding partner — you describe what you want, it builds it |
| **Expo Go** | An app on your phone that lets you see your app while you build it |
| **Supabase** | Your app's database and login system — already set up for you |

---

## Step 1 — Install Node.js

Node.js is required for everything else to work.

1. Go to **https://nodejs.org**
2. Click the big green button that says **"LTS"** (not the other one)
3. Open the file that downloads and click through the installer (just keep clicking Next, accept the defaults)
4. When it finishes, open your **Start Menu**, search for **"Command Prompt"**, and open it
5. Type this exactly and press Enter:
   ```
   node --version
   ```
6. You should see something like `v20.11.0` — any number is fine, just means it worked

---

## Step 2 — Install Git

Git is how your code gets saved and synced to GitHub.

1. Go to **https://git-scm.com/download/win**
2. The download should start automatically — if not, click the first link on the page
3. Open the installer and click through it — **accept all the defaults**, don't change anything
4. When done, close and reopen your Command Prompt
5. Type this and press Enter:
   ```
   git --version
   ```
6. You should see something like `git version 2.43.0`

---

## Step 3 — Create a GitHub Account

GitHub is where your code lives online. It's free.

1. Go to **https://github.com** and click **Sign Up**
2. Create your account — remember your username and password
3. Verify your email when they send you the confirmation

---

## Step 4 — Install Claude Code

Claude Code is your AI coding partner. It lives in your terminal (Command Prompt) and helps you build the app.

1. Open **Command Prompt**
2. Type this and press Enter:
   ```
   npm install -g @anthropic-ai/claude-code
   ```
3. Wait for it to finish (may take a minute)
4. When done, type this and press Enter:
   ```
   claude --version
   ```
5. You should see a version number — means it worked

---

## Step 5 — Make Your Own Copy of the Starter Kit

Randy set up a starter kit on GitHub. First you'll make your *own* copy of it under your GitHub account (so the app belongs to you), then download that copy onto your computer.

**Part A — Create your copy on GitHub**

1. Make sure you're logged into GitHub (the account you made in Step 3)
2. In your web browser, go to: **https://github.com/RandyVisser/app-starter-kit**
3. Click the green **"Use this template"** button near the top right, then click **"Create a new repository"**
4. In the **Repository name** box, type a simple name for your app, like `my-app`
5. Leave it set to **Public**, then click **"Create repository"**
6. GitHub builds your copy and lands you on its page. Look at the web address at the very top — it'll look like `https://github.com/YOUR-USERNAME/my-app`. You'll need that link in Part B.

**Part B — Download your copy onto your computer**

1. Open **Command Prompt**
2. Type this and press Enter to go to your Desktop:
   ```
   cd Desktop
   ```
3. Type this to download your app — but swap in YOUR link from Part A, and add `.git` on the end:
   ```
   git clone https://github.com/YOUR-USERNAME/my-app.git
   ```
4. When it finishes, move into your new project folder (use your app's name if you picked something other than `my-app`):
   ```
   cd my-app
   ```

---

## Step 6 — Install App Dependencies

Your project needs some software packages to run. This installs them.

1. In Command Prompt, make sure you're still in your project folder
2. Type this and press Enter:
   ```
   npm install
   ```
3. Wait — this might take 2-3 minutes. You'll see a lot of text scrolling. That's normal.
4. When it stops and you see a blinking cursor, it's done.

---

## Step 7 — Create a Free Supabase Account

Supabase handles your app's database and user logins. It's free.

1. Go to **https://supabase.com** and click **Start for Free**
2. Sign up with your GitHub account (click "Continue with GitHub")
3. Once you're in, click **New Project**
4. Give it a name (something like "my-app")
5. Choose a password — **write this down somewhere safe**
6. Click **Create new project** and wait about 2 minutes for it to set up
7. When it's ready, click **Project Settings** → **API**
8. You'll see two values — **Project URL** and **anon public key** — you'll need these in the next step

---

## Step 8 — Connect Supabase to Your App

Your app needs a small settings file called **`.env`** that holds your Supabase values. On Windows it's tricky to create a file that starts with a dot using File Explorer, so we'll do it in Command Prompt instead — it's actually easier.

1. In Command Prompt, make sure you're still in your project folder (the same one from Step 6)
2. Type this and press Enter to create your `.env` file from the example:
   ```
   copy .env.example .env
   ```
3. Now open that new file in Notepad by typing this and pressing Enter:
   ```
   notepad .env
   ```
4. Replace the placeholder text with your Supabase values from Step 7:
   ```
   EXPO_PUBLIC_SUPABASE_URL=paste-your-project-url-here
   EXPO_PUBLIC_SUPABASE_ANON_KEY=paste-your-anon-key-here
   ```
5. Save the file (in Notepad, press **Ctrl+S**) and close it

---

## Step 9 — Install Expo Go on Your Phone

This lets you see your app on your actual phone while you build it.

1. On your phone, open the **App Store** (iPhone) or **Google Play** (Android)
2. Search for **"Expo Go"** and install it
3. Create a free Expo account at **https://expo.dev** — remember your login

---

## Step 10 — Start Your App

1. In Command Prompt, type this and press Enter:
   ```
   npx expo start
   ```
2. A QR code will appear in Command Prompt
3. On your phone:
   - **iPhone:** Open your Camera app and point it at the QR code
   - **Android:** Open the Expo Go app and tap "Scan QR code"
4. Your app will load on your phone in about 30 seconds

**You're live. 🎉**

---

## Step 11 — Start Building With Claude Code

Now the fun part. Open a new Command Prompt window, navigate to your project folder, and type:

```
claude
```

Claude Code will start up. It already knows who you are, your skill level, your tech stack, and how to talk to you — Randy set all of that up in the `CLAUDE.md` file.

Just tell it what you want to build in plain English. For example:
- *"I want a home screen with a welcome message and a button that takes me to a login page"*
- *"Add a way for users to sign up with their email and password"*
- *"Create a screen where I can log what I ate today"*

Claude Code will write the code, explain what it did, and tell you if it needs you to do anything manually.

---

## How Building Works Day-To-Day

1. Open Command Prompt → navigate to your project folder → run `npx expo start`
2. Open a second Command Prompt → navigate to your project folder → run `claude`
3. Tell Claude Code what you want
4. Watch it appear on your phone in real time
5. When you're happy with a feature, tell Claude Code: *"Save my progress to GitHub"*

That's it. Repeat until you have an app.

---

## When You're Ready to Publish to the App Store

This comes way later — build the app first. When you're ready, let Claude Code know and it will walk you through the Expo EAS Build process step by step.

---

## Something Broke?

1. Copy the exact error message (all of it)
2. Paste it into Claude Code and say *"I got this error, help me fix it"*
3. Follow the steps it gives you

You've got everything you need. Go build something.
