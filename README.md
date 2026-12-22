# zola-twm

A Zola theme inspired by [twm](https://gitlab.freedesktop.org/xorg/app/twm), X11's legendary window manager.

It supports light and dark mode.

![Screenshot](screenshot.png)

## Installation

Clone the theme into your site's `themes` folder:

```sh
git clone https://github.com/sebcossu/zola-twm themes/zola-twm
```

It requires Zola 0.23 or later.

## Configuration

Example `zola.toml`:

```toml
base_url = "https://example.com"
theme = "zola-twm"
title = "My site"
description = "My description"
author = "Your Name"
generate_feeds = true
build_search_index = true
taxonomies = [{ name = "categories" }, { name = "tags" }]

[search]
index_format = "fuse_json"

[markdown.highlighting]
light_theme = "twm-light"
dark_theme = "twm-dark"
extra_themes = [
    "themes/zola-twm/highlight/twm-light.json",
    "themes/zola-twm/highlight/twm-dark.json",
]

[extra.twm]
menu = [
    { name = "Home", url = "/" },
    { name = "Blog", url = "@/blog/_index.md" },
]
```

Posts go in `content/blog/`. Example `content/blog/_index.md`:

```toml
+++
title = "Blog"
sort_by = "date"
paginate_by = 10
+++
```

## Options

These go under `[extra.twm]`:

| Option | Default | Description |
|---|---|---|
| `menu` | Home | Menu links, `{ name, url }` |
| `links` | `[]` | Footer links, `{ name, url }` |
| `motto` | `""` | Footer text |
| `credits` | `true` | Show "Made with Zola and zola-twm" in the footer |
| `blog` | `"blog/_index.md"` | Section with the posts |
| `recent_posts` | `7` | Number of recent posts in the sidebar |
| `date_format` | `"%Y-%m-%d"` | Date format |
| `sidebar` | `["search", "recent", "taxonomies"]` | Sidebar windows |
| `dark_toggle` | `true` | Show the Dark checkbox |
| `dark_default` | `true` | Start in dark mode |
| `favicon` | `"twm/favicon.svg"` | Favicon, in `static/` |
| `stylesheets` | `[]` | Extra stylesheets, in `static/` |

To add a table of contents to a page:

```toml
[extra]
toc = true
```

## Demo

```sh
git clone https://github.com/sebcossu/zola-twm
cd zola-twm
zola serve
```

## Credits

- [twm](https://gitlab.freedesktop.org/xorg/app/twm)
- Font: X11 "fixed" 9x15 (public domain), from [misc-fixed-ttf](https://github.com/jeebuscrossaint/misc-fixed-ttf) and [Markus Kuhn](https://www.cl.cam.ac.uk/~mgk25/ucs-fonts.html)

## License

MIT
