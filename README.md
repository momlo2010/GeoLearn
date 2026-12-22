# GeoLearn

A lightweight, browser-based geography practice project. Three topic sets cover world capitals, continents, and physical geography. The mixed mode draws eight questions from a 24-question bank. Each answer provides feedback and a short explanation; the best score is stored locally.

## Run locally

No dependencies or API keys are required. Serve the folder with any static HTTP server, for example:

```sh
python -m http.server 8000
```

Open http://localhost:8000. To deploy on GitHub Pages, publish the root of the main branch.

## Contribute

Add or improve questions in questions.js. Each question has a category, prompt, correct answer, three distractors, and explanation. Check factual accuracy and keep the answer options distinct. Suggestions and pull requests are welcome.

Run the question-bank tests with Node.js 18 or later:

```sh
node --test tests.mjs
```

This is an initial release. Adoption and usage metrics are not yet established.

## License

MIT.
