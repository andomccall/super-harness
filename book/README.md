# The Super Harness Book, in 12 languages

The source of the [public Book](https://claude.ai/artifact/S5wjqreLm4gmufCJnjVQ1V). English is the only
page anyone edits; the 11 others are built from it, so layout, links, step codes and commands can't
drift. Nothing here ships in the plugin.

| File | Is |
|---|---|
| `index.html` | the English page, the menu and the script that loads a language. **Edit this one.** |
| `translations/<lang>.json` | one translated line per English line, by id |
| `strings.json` | the English behind each id, as of the last build |
| `langs.json` | each language's name, and the "always answer in ..." line its copied prompts end with |
| `BRIEF.md` | the rules a translator follows |
| `book.py`, `cols.py` | find what changed, check it, build the pages |
| `test.mjs` | opens every language in headless Google Chrome |
| `live.json` | the published version this folder matches |
| `work/`, `site/` | scratch and the built pages, not in git |

## After any change to the English

1. Compare the live version (`get_artifact` with the slug in `live.json`) with `live.json`. If they differ,
   someone edited the live page: `read_artifact`, copy the saved `index.html` over `book/index.html`, read
   the `git diff`, and don't lose either side's change. (The host may touch the `<title>`.)
2. Edit `index.html`, then list what each language is missing:

   ```bash
   python3 book.py todo
   ```

3. Translate each `work/<lang>.txt` by `BRIEF.md`: a few lines, do them all in one session; hundreds,
   one agent per language, 3 at a time. Save each with its check:

   ```bash
   python3 book.py take es
   ```

4. Build and test. `build` stops if any line in any language is missing or broken.

   ```bash
   python3 book.py build && node test.mjs
   ```

5. Publish `site/index.html` as `index.html` and each `site/lang/<lang>.html` as `lang/<lang>.html` with
   `publish_files`: the slug, `base_version` from step 1, `shared_live: "public"`,
   `artifact_title: "Super Harness Book"`. Put the new version in `live.json`.
6. Commit `index.html`, `translations/`, `strings.json` and `live.json` together.

Never edit `site/` or a live `lang/` file by hand: the next build overwrites it. Fix a translation in
`translations/<lang>.json` and build.

## Good to know

- The 11 translations are by AI and no native speaker has reviewed them.
- The Agents tab's copy button gives the step list in English in every language, because it quotes the
  plugin's own English files.
- The status messages of the English page's inline scripts are listed as `UI` in `book.py`. `book.py`
  stops if one changes there.
- A new language needs an entry in `langs.json`, an option in the page's language picker, its code in the
  script's `T0` table and in the `route()` pattern, then steps 2 to 5.
