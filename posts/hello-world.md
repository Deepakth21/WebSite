---
title: Hello World — Starting This Blog
subtitle: Why I'm writing, and what to expect here.
date: 2026-11-29
tags: [intro, writing]
featured: true
---

This is the first post on the blog. Everything you see here is written in **Markdown** and rendered in the browser.

## What I'll write about

- Backend systems and APIs
- Lessons from payment and fintech projects
- Tools and habits that make day-to-day development easier

## A code example

```csharp
public async Task<IActionResult> Get(int id)
{
    var item = await _repo.FindAsync(id);
    return item is null ? NotFound() : Ok(item);
}
```

> Replace this post with your own content, or delete it and remove it from `posts/index.json`.
