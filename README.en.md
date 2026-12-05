# LessonTrail by Eobart

[Русский](README.md) · **English** · [Slovenčina](README.sk.md)

An HTML lesson builder with a step-by-step guide, a practice question, and downloadable offline lessons.

## Get started

1. Open [the English builder](standalone.html?lang=en) in a browser. No installation or build is required.
2. Select **Use the DNS example**, choose an explanation style, and generate the lesson.
3. Open it in a separate tab or download its HTML. The downloaded lesson works offline and adapts to narrow screens.

The interface, DNS demo, and exported lesson controls support Russian, English, and Slovak. The language selector also sets the requested output language for a connected model. Generated lessons in `lessons/` are local and excluded from Git. The DNS demo is built in.

## Build a lesson on your own topic

- **Connected model.** Open Model connection, select Connected model, and supply a Chat Completions endpoint, model name, and key if required. The server must allow browser requests. The topic, learner context and optional key go to the server you enter.
- **Codex or Claude Code.** Open this project in your agent and ask it to use [the interactive lesson skill](skills/interactive-html-lesson/SKILL.md) with your topic and desired language. The skill researches the topic and verifies its claims before building a lesson with sources. Web access for a directly connected model depends on its server.
- **Embedding.** Use [the application panel](prototip.html?embed=1&lang=en) in an iframe. The `embed=1` parameter hides the page header and removes the outer spacing.

Learner experience sets the starting point. The explanation style controls how new material is presented. Choose automatic, analogy-based, beginner-friendly, or concise technical explanations. The builder also supports light and dark lesson themes.

For static hosting, [index.html](index.html) is the three-language entry page. To run the local smoke test, use `node tests/check-localization.cjs` with Node.js 22 or later. No npm dependencies are required.

Source code and documentation are available under the [MIT License](LICENSE).
