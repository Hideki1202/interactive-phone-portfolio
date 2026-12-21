---
title: Why I'm building my own version control from scratch
date: 2026-12-20
summary: "Why a full-stack developer decided to build a version control system from scratch, with no Git underneath, to learn how it really works."
tags: [holt, process, notes]
cover: /media/blog/holt.png
coverAlt: The Holt logo, a white otter curled into a turquoise spiral on a dark tile
---

My work usually lives in the same place: web services and mobile apps. I'm a full-stack developer, and I know that territory well. Knowing it well is exactly the problem. At some point I noticed I was getting comfortable, and I wanted a project that would take me somewhere I don't usually go.

## Reinventing the wheel, on purpose

The rule I gave myself was a strange one: build something that doesn't make much sense to build from scratch. The classic "reinventing the wheel." But I didn't want it to be pointless. If I was going to rebuild something that already exists, it had to have a reason to exist next to the original, something of its own.

That's how I landed on Git.

Git is part of my routine. I commit, branch, merge, push. But if you asked me how it actually works inside, I couldn't really answer. How does it know a file changed? What exactly happens to my files when I switch branches? For me, all of that was a black box. I knew the commands, not the machine.

So the project became Holt: my own version control system, written from scratch, with one hard rule. No Git underneath, no wrapping existing commands. The engine has to be mine.

## Why from scratch

There were two reasons, and they're connected.

The first is to understand how version control works inside. Reading about it is one thing. Having to decide how to store a file, how to notice that it changed, and how to swap a whole folder for another branch without losing anything is something else. There's nothing to hide behind, so I can't skip the hard parts.

The second is to write it all down. I want to record what I learn as I go, and this post is the first of that series.

## Giving the wheel a reason

The part that makes Holt more than an exercise, for me, is the desktop app. It opens on a profile page where every project shows up as a card, like a portfolio, with its cover and description. From there I can follow each project's tasks, its history and its releases.

It's the piece that connects the new territory with the one I already know. The engine underneath is the uncomfortable part, the one I'm learning. The app on top is where my full-stack background comes back in, now with a real purpose.

The name follows the same idea: a holt is an otter's den. It's meant to be a home for my code.

## Learning with AI, and keeping myself honest

I want to be upfront about something: I'm building Holt with the help of AI tools. They make learning something new much easier. I can ask why something works the way it does, get an explanation right away, and try it out.

That convenience comes with a risk, though. It's easy to end up with working code you don't really understand. Writing these posts is my way of keeping myself in check. If I can explain what I built in my own words, I've actually learned it. If I can't, I haven't yet. So this series is also proof, mostly to myself, that the learning is real.

## Where it stands

I started Holt one week ago. It's early, and that's on purpose: I want to document it from the beginning, not only once it's done.

What I've learned so far, like how Holt notices that a file changed and what happens when you switch branches, deserves its own posts. That's what comes next.

If you want to follow along, the code is open on GitHub: [Hideki1202/holt](https://github.com/Hideki1202/holt).
