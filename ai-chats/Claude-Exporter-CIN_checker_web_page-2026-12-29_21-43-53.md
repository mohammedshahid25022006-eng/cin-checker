# CIN checker web page

> Model: claude-sonnet-5-6 | Created: 2026-12-28 23:33 | Link: https://claude.ai/chat/cf922c56-219d-3a8f-b8ec-49310212a887

## User (2026-12-28 23:33)

What to email like professionals and edit resume accordingly to JD

## Assistant (2026-12-28 23:34)

I'll tailor your resume to this job and draft the application email.

**[Tool: view]** 

**[Tool: mcp__memory__memory_read]** Read memory

**[Tool: mcp__memory__memory_append]** Added to memory

**[Tool: bash_tool]** 

**[Tool: bash_tool]** 

**[Tool: present_files]** 

**[Tool: message_compose_v1]** Drafted a message

I made you a one-page resume PDF for this job and drafted the email. Attach the PDF before sending, and add both email IDs in the "To" field (then delete the "To:" line from the body).

**This is a long shot:** the job asks for 1–3 years of PLC programming and an automation course, and your resume shows neither. I didn't add PLC skills you haven't listed. A short Siemens or Delta PLC course would improve your chances; if you've already done one, tell me and I'll add it.

Before you send:

- **Availability:** you graduate in 2027, so be ready to say when you can join and whether you can work full-time with site travel.
- **What changed:** I replaced the summary with an objective aimed at automation, moved skills up, shortened the projects and removed ChatGPT from tools.
- **Optional addition:** if you've built a working prototype of your glass bottle crack detection project, it's worth adding because it's close to industrial inspection.

## User (2026-12-28 23:56)

The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?



CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.


So my Live page
The working page, open to anyone. Not a file and not localhost

https://your-project.vercel.app
GitHub repository
It must be public. We read your code from here, so push all of it

https://github.com/your-name/your-project
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…

0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch


So i do my video by myself 

My GitHub is https://github.com/mohammedshahid25022006-eng 
Done all th work

## Assistant (2026-12-28 23:57)

I'll check the CIN and LLPIN format against sources first, then build the page, tests and deployment files for you.

**[Tool: view]** 

**[Tool: web_search]** 

**[Tool: web_search]** 

**[Tool: mcp__memory__memory_append]** Added to memory

**[Tool: bash_tool]** 

**[Tool: present_files]** 

I built the CIN checker (in `cin-checker.zip`) and its 5 logic tests pass. It isn't online yet, because I can't sign in to your GitHub, and I haven't checked the layout in a browser.

**Put it online**

1. On GitHub, create a **public** repository named `cin-checker`.
2. Unzip, then use "uploading an existing file" to upload everything, including the `ai-chats` folder.
3. Go to Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.
4. After a few minutes, open `https://mohammedshahid25022006-eng.github.io/cin-checker/`.

**Before you submit**

- **Test it on your phone and laptop.** Try empty input, a long list and wrong numbers. Tell me what looks or behaves wrong, in your own words. They score how you steer the AI, and "do all the work" alone won't show that.
- **Export your chats.** They ask for unedited chats, and this one also contains your resume and ParyAI email. Check that you're comfortable sharing that.
- **Understand the flow for your video:** text box → `run()` in `app.js` → `decode()` in `cin.js` → result cards.
- **Know the main limit:** "Valid" means the format is right, not that the company exists.

**Choices to explain:** there's no server, so pasted numbers stay in the browser. Each error names the wrong position, and the decoding rules are kept separate from the page so they can be tested.

For "what the AI got wrong", use a real problem you find while testing. The code lists and format rules came from public guides, not an official MCA document, so spot-check a few real companies against MCA records.

## User (2026-12-29 17:35)

Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…

0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

https://www.loom.com/share/…


I have done the GitHub and Vercel project. These two steps are being remaining. So what to do and what are the steps I need to do?

## Assistant (2026-12-29 17:35)

Record the video first, then export your chats last, so the export includes everything.

**Video**

1. Open your Vercel link in an incognito window to confirm it loads without sign-in.
2. Record your screen, camera and voice with Loom, or with OBS or a Google Meet recording. As far as I know, free Loom stops at 5 minutes.
3. Cover these from a few notes, not a script: a demo (valid, wrong, empty and long input), one example from input to result, your decisions, how you steered the AI, one real mistake it made and how you fixed it.
4. Set the link so anyone can watch (YouTube: Unlisted; Drive: "Anyone with the link"), and test it in incognito.

**AI chats (on a laptop browser)**

1. In the Chrome Web Store, search for a "Claude chat export to Markdown" extension and check its reviews and permissions.
2. Open each chat you used for this project, including any in ChatGPT or other tools, and export it as `.md`.
3. Open each file and check that your messages are there in full.
4. In your GitHub repo, open `ai-chats`, choose **Add file → Upload files**, and commit.
5. In each chat, click **Share**, create the public link and copy it. Paste one link per line in the form.

This chat also contains your resume and job email, and a share link or export will include them.

**Before submitting**, paste all your links (live page, repo, chats, video) and check that the repo is public and each link opens in incognito.

## User (2026-12-29 20:59)

1st give the video step by step and it works in incognito then what in next chat we talk abt ai chat first give video

## Assistant (2026-12-29 21:00)

I'll look at your CSV first, so the video steps match what your page actually shows.

**[Tool: bash_tool]** Read the exported results

Your CSV matches the example list: 3 valid and 2 not valid, with the reason given for each error. Here's the video, aiming for under 5 minutes.

**Set up**

1. Open your live page, your GitHub repo and your Vercel dashboard in separate tabs. Close anything private.
2. In Loom, choose screen and camera, turn the mic on and record 10 seconds to check the sound.
3. Keep only these points on paper. Don't write full sentences.

**Record**

| Time | Show | Talk about |
|---|---|---|
| 0:00–0:30 | Your face and the page | Your name, what the tool does, who it's for |
| 0:30–1:30 | "Try an example", filters, Download CSV, Clear | What each result means |
| 1:30–2:15 | `app.js`, then `cin.js` | Trace one CIN: text box → `run()` → `decode()` → result card |
| 2:15–3:00 | A wrong number, then `test.js` | What can go wrong and how you check it; valid format doesn't prove the company exists |
| 3:00–3:45 | The page or `README.md` | No server, checks run in the browser, errors name the position |
| 3:45–4:45 | Your chat and the page | How you steered the AI, what it got wrong, how you fixed it |

**For the "AI got wrong" part**, try pasting `1. L17110MH1973PLC019786`, as someone copying a numbered list would. From the code, I expect it to be rejected for its length, even though the CIN is correct. If it is, ask me to fix it, redeploy, and show before and after in your video. Do this **before recording**.

**After recording**

1. Stop, then watch it once to check your face, voice and screen text.
2. Click **Share**, set it so anyone with the link can view, and copy the link.
3. Open it in incognito, then paste it into the Video box.

We'll do the AI chats next.

## User (2026-12-29 21:02)

which loom is it extension or what

## Assistant (2026-12-29 21:02)

**[Tool: web_search]** Searching the web

Use the **Loom Chrome extension**. Loom also has a desktop app, but the extension is enough for this.

1. In Chrome on your laptop, search the Chrome Web Store for **Loom** and click **Add to Chrome**. Check that the publisher is Loom.
2. Click the puzzle icon in the toolbar, pin Loom, then open it and sign up for free.
3. Choose **Screen and camera**, pick your microphone, and share your **entire screen** so your tab switches are captured.
4. Click **Start recording**, then click **Stop** when you finish.
5. On the video page, click **Share**, allow anyone with the link to view, and copy the link.

The free Starter plan has a 5-minute limit per recording, so aim to finish by 4:45. If you need longer, record with OBS and upload to YouTube as **Unlisted**.

## User (2026-12-29 21:03)

what to say in vide give detailed explaination

## Assistant (2026-12-29 21:03)

The brief says not to have AI write a script, and reading one can get your project dropped. So here's what you need to understand. Read it, close it, then explain it your own way.

**What it is**

A page for CAs, lawyers and business owners to check many CINs and LLPINs at once and see what each one means.

**How a CIN splits up** (`L17110MH1973PLC019786`)

| Part | Meaning |
|---|---|
| `L` | Listed (`U` is unlisted) |
| `17110` | Industry code |
| `MH` | Maharashtra |
| `1973` | Year of incorporation |
| `PLC` | Public limited company |
| `019786` | Registration number |

An LLPIN such as `AAA-1234` is three letters, a hyphen and four digits. It carries no state or year.

**How an input becomes a result**

1. You paste into the box, and `run()` in `app.js` splits the text into lines.
2. `clean()` in `cin.js` removes spaces and converts to capitals.
3. `decode()` checks for an LLPIN first. Otherwise it checks for 21 characters, then each of the six parts.
4. `app.js` draws a card for each line, with the meaning or the errors.

**Decisions and why**

- **No server:** the rules are fixed, and pasted data stays in the browser.
- **Rules kept apart from the page:** this lets `test.js` check them on their own.
- **Errors name the position:** the user knows what to correct.
- **Long lists:** it takes up to 5,000 lines and shows 100 at a time.

**What can go wrong**

A CIN can be correctly formatted but not belong to any company. To check, compare it with the MCA record. The state and type lists also came from public guides, so they could be incomplete.

**Steering and mistakes**

Use only what really happened. Open your chat and pick a moment where you asked for something or corrected it. If you tried the numbered-list input and fixed it, show that. If you haven't tried it, do that before recording and tell me what you see.

**Practise once**

Answer these aloud without looking: Why no server? What happens to `AAB1234`? Does "Valid" mean the company exists?

## User (2026-12-29 21:30)

now ai chats give Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

just copy paste give

## Assistant (2026-12-29 21:30)

I can't create your share links or write out the chat for you (the brief doesn't allow a rewrite). Here are the steps to do it.

**Save the chat as Markdown (laptop, Chrome)**

1. In the Chrome Web Store, search **Claude chat export Markdown**, check the reviews and permissions, and install one.
2. Open this chat and click the extension, then **Export as Markdown**.
3. Open the `.md` file and check that your own messages are all there.

**Add it to GitHub**

1. Open your repository and go into the `ai-chats` folder.
2. Click **Add file → Upload files**, drag in the `.md` file, then click **Commit changes**.

**Get the share link**

1. In this chat, click **Share** (top right).
2. Create the public link and copy it. It starts with `https://claude.ai/share/`.
3. Paste it into the **Your AI chats** box.

Repeat for every other chat you used for this project, one link per line.

**Do this last,** after your video and any fixes, so nothing is missing. If you chat more after sharing, create the link and export again. Your resume, phone number and job email are in this chat, so they'll be visible to anyone with the link and in your public repository.

## User (2026-12-29 21:38)

what i need to drag which file

## Assistant (2026-12-29 21:38)

Drag the **`.md` file that the export extension downloads**. It's usually in your **Downloads** folder, and its name ends in `.md`, often after the chat's title.

On GitHub, open `ai-chats` → **Add file → Upload files**, drag that file in, then click **Commit changes**.

Don't upload `cin-check.csv`, your resume PDF or `cin-checker.zip` there.

## User (2026-12-29 21:40)

where is the .md file located

## Assistant (2026-12-29 21:40)

It's in your **Downloads** folder once you've exported the chat. Until you click Export in the extension, the file doesn't exist.

To find it, press **Ctrl + J** in Chrome (**Cmd + Shift + J** on Mac) and look for the file ending in `.md`. Then click **Show in folder**.

## User (2026-12-29 21:42)

where you give it in first thst is aa

## Assistant (2026-12-29 21:42)

If you mean the `README.md` inside `ai-chats` in the zip I gave you, **that isn't your chat**. It's only a note saying to save your exported chats in that folder.

I didn't give you a chat file. You create it with the export extension:

1. Open this chat in Chrome on your laptop.
2. Click the export extension and choose **Markdown**.
3. A new `.md` file appears in **Downloads**.
4. Upload **that file** to `ai-chats` on GitHub.

If you meant something else, send me a screenshot of what you're looking at.

## User (2026-12-29 21:42)

which one

## Assistant (2026-12-29 21:42)

**None of these.** There's no `.md` file in your list yet, so the chat hasn't been exported.

1. In Chrome, open the **Chrome Web Store** and search **Claude chat export Markdown**.
2. Install one, after checking its reviews and permissions.
3. Come back to **this chat** and refresh the page.
4. Click the puzzle icon at the top right, open the extension, choose **Markdown** and click **Export**.
5. Press **Ctrl + J**. A new file ending in `.md` should be at the top. Upload that one to `ai-chats`.

Also, `Recording 2026-12-29 21-18-25.webm` looks like a **screen recording**. If it's your project video, don't put it in `ai-chats`. Upload it to Google Drive or YouTube (Unlisted) and paste that link in the **Video** box. Play it first to check that your face and voice are in it.
