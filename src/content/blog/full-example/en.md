---
title: "Full example: every field and Markdown element"
description: Uses every front matter field and every Markdown element the template styles.
publishedAt: 2026-10-12
updatedAt: 2026-10-28
authors: ["John Doe"]
tags: ["Astro", "TypeScript", "No color"]
cover:
  src: ./cover.jpg
  alt: Placeholder image in landscape format
project: carousel-project
---

This paragraph has _italic_ and **bold** text, some `inline code`, [an external link](https://astro.build) and a footnote[^1]. The table of contents above appears once a post has four headings or more.

## Lists

- First item
- Second item
  - Nested item
- Third item

1. First step
2. Second step
3. Third step

- [x] Finished task
- [ ] Remaining task

## Quotes and code

> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

```ts
type Post = { title: string; authors: string[] }

export function byline(post: Post) {
  return post.authors.join(", ")
}
```

### A subheading

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, world");
    }
}
```

## Tables and images

| Column A | Column B | Column C |
| -------- | -------- | -------- |
| Lorem    | Ipsum    | Dolor    |
| Sit      | Amet     | Elit     |

![Placeholder for a diagram](./schema.jpg)

---

## Tags

A tag listed in `src/data/tags.json` gets its own color, like the first two above. Any other tag is gray.

[^1]: Footnotes are collected at the end of the post.
