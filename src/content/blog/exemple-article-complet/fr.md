---
title: Lorem ipsum dolor sit amet
description: Exemple complet qui utilise tous les champs et tous les éléments Markdown.
publishedAt: 2026-10-12
updatedAt: 2026-10-28
authors: ["David"]
tags: ["Astro", "TypeScript", "Sans couleur"]
cover:
  src: ./cover.jpg
  alt: Image d'exemple au format paysage
project: exemple-projet-carrousel
draft: true
---

Lorem ipsum dolor sit amet, _consectetur adipiscing_ elit. Sed do **eiusmod tempor** incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, avec un peu de `code en ligne` et [un lien externe](https://astro.build)[^1].

## Premier titre

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.

- Lorem ipsum dolor sit amet
- Consectetur adipiscing elit
  - Sed do eiusmod tempor
- Ut enim ad minim veniam

1. Premier point
2. Deuxième point
3. Troisième point

## Deuxième titre

> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

```ts
type Post = { title: string; authors: string[] }

export function byline(post: Post) {
  return post.authors.join(", ")
}
```

### Un sous-titre

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Lorem ipsum");
    }
}
```

## Troisième titre

| Colonne A | Colonne B | Colonne C |
| --------- | --------- | --------- |
| Lorem     | Ipsum     | Dolor     |
| Sit       | Amet      | Elit      |

- [x] Tâche terminée
- [ ] Tâche à faire

![Schéma d'exemple](./schema.jpg)

---

## Quatrième titre

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

[^1]: Une note de bas de page en lorem ipsum.
