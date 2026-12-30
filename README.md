# Skills toolkit index

**Tell it what you want to do. It shows you which Claude skill or connector to use.**

It covers 108 skills and 17 connectors, sorted into everyday categories, with examples and setup steps. It's free, and there's nothing to install.

[![The guide's home page, with a search box above category cards](examples/page.jpg)](https://narotia.github.io/Skills-toolkit-index/)

## Start here

**[Open the guide](https://narotia.github.io/Skills-toolkit-index/)** and type what you want to do in the search box. It works on phones and computers.

<details>
<summary>Prefer your own copy?</summary>

1. [Download the guide](https://github.com/Narotia/Skills-toolkit-index/archive/refs/heads/main.zip) and unzip it.
2. Open the folder and double-click `index.html`. It opens in your browser.

Keep the `examples` folder next to `index.html`. The pictures and videos load from it.

</details>

## What you can type

Write it the way you'd say it. The best match comes first.

| You type | Top results |
|---|---|
| I want a skill to criticize my ui | `impeccable`, `taste-skill`, `design-critique` |
| criticize my idea | `grill-me`, `antialgorithm` |
| I want to put subtitles on my video | `remotion-captions` |
| where should I eat tonight | `local-businesses` |
| I need a connector to manage my projects | Connectors only, such as Linear and Asana |

You can also type just a name, such as `mascot`. Results update as you type, and each one shows its category. Press **/** from anywhere to jump to the search box, and **Esc** to clear it.

New tools are added regularly. They carry a **New** tag for a week, and **Recently added** on the home page lists them by date.

You can also pick a category, or follow a project list such as "Website or landing page" to see which tools to use, in order.

## Add a tool to Claude

1. Find the tool in the guide and read **Use it when** to check that it fits.
2. Open **How to set it up** on its card and follow the steps. Many tools also have steps for Codex.
3. Tell Claude what you want done, and mention the tool by name.

Only add tools from people you trust, because they can act on your behalf.

## Words you'll see

- **Skill:** know-how that Claude follows to do a certain kind of work well.
- **Connector:** a link between Claude and another app, such as Gmail or Figma.

## Questions

**Does the search use AI or send my words anywhere?** No. It runs inside your browser. The page only goes online to load its font from Google Fonts, or when you click a link.

**Is everything up to date?** Tools were first listed on December 29, 2026, and new ones are added regularly. The bottom of the home page shows the last update. Names, links and steps can change.

**A setup step didn't work. What now?** The steps come from each maker's instructions or the general Codex method, and they haven't all been tested. Follow the link on the card for the latest version, and please open an issue here.

**Are the pictures real screenshots?** No. They're examples made for this guide, with made-up names and numbers.

## Suggest a skill or report a mistake

[Open an issue](https://github.com/Narotia/Skills-toolkit-index/issues) with the tool's name, its link, and when you'd use it. You don't need to write any code.

<details>
<summary>Adding a tool yourself</summary>

Edit these lists, then open a pull request:

| List | What to add |
|---|---|
| `D` in `index.html` | The tool, in its category: name, `"s"` for skill or `"c"` for connector, what it does, and when to use it |
| `T` in `index.html` | A plain-English title |
| `P` or `O` in `index.html` | The source link and setup steps. `P` covers a whole plugin, `O` a single tool |
| `SAID` in `index.html` | Optional: everyday words people might search for |
| `ADDED` in `index.html` | The date you added it, so it shows under "Recently added" |
| `EX` in `examples/examples.js` | Optional: a small visual example |

Open `index.html` and check your browser's console. It reports duplicate tools, missing titles and missing links.

</details>

## Who made this

Made by Nahom Kelbessa, a software engineer. You can find me on [GitHub](https://github.com/Narotia).

## License

You can use, change and share this guide under the [MIT License](LICENSE). The tools it lists belong to their makers and have their own licenses. The example videos were made with [Remotion](https://github.com/remotion-dev/remotion), which has its own license too.

This is an independent guide. It isn't made or endorsed by Anthropic, OpenAI, Figma or any other company it mentions.
