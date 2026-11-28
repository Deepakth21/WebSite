# Posts

Each post is a Markdown file in this folder.

## Adding a post

1. Create `my-post.md` here, starting with front matter:

   ```
   ---
   title: My Post Title
   subtitle: Optional one-line subtitle
   date: 2026-11-29        # YYYY-MM-DD, newest shows first
   tags: [dotnet, apis]
   excerpt: Optional card summary (otherwise taken from the text)
   featured: true          # optional, shows as the big card
   draft: true             # optional, hides the post
   ---
   ```

2. Write the post below the front matter in Markdown.
3. Add `"my-post.md"` to `index.json`.

Direct link to a post: `https://your-site/#post/my-post`

Note: this README is not listed in `index.json`, so it is not shown on the site.
