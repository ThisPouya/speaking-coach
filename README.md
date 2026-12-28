# Speaking Coach

Practice spoken English and get coaching notes from an AI model. Speech is transcribed **on your own device** with [tinyasr](https://github.com/dkaraush/tinyasr).

**Live demo:** https://ThisPouya.github.io/speaking-coach/


https://github.com/user-attachments/assets/aade0857-2c1a-48a2-9982-ffbb3e6321f7


## Features
- Live transcript while you speak, editable before analysis
- Grammar, word choice, collocations, natural rewrite, fluency notes and practice priorities
- Explanations in Persian, English or another language
- Optional Anki export
- Gemini, OpenRouter, Ollama or any OpenAI-compatible API

## Use it
1. Open the app and expand **Model and language settings**.
2. Choose a provider and paste your API key.
3. Press **Load models**, pick one, then **Test connection**.
4. Press **Start recording**, speak English, then **Stop recording**.
5. Fix any misheard words and press **Analyze my speaking**.

The first recording downloads the speech model (about 30 MB).

## Getting an API key
**Gemini:** sign in at https://aistudio.google.com/apikey, create a key and copy it. Free-tier limits apply, availability depends on your country, and Google may use free-tier content to improve its products.

**OpenRouter:** sign up at https://openrouter.ai, create a key at https://openrouter.ai/keys and set a spending limit. Some models are free; others need credit.

**Ollama (local, no key):** install from https://ollama.com, run `ollama pull <model>`, and choose "Ollama (local)". To use it from the hosted site, set the `OLLAMA_ORIGINS` environment variable to the site's origin (`https://ThisPouya.github.io`), restart Ollama, and allow local network access if the browser asks.

## Privacy
- Audio is processed in your browser and is not uploaded.
- The transcript and speaking statistics are sent to the provider you choose.
- The key stays in this browser tab (`sessionStorage`) and is sent only to the API base URL in settings.
- Fonts are loaded from Google Fonts.

## Run locally
Requirements: Python 3, a current browser (Chrome or Edge recommended), and Git or a ZIP download of this repo.

    git clone https://github.com/ThisPouya/speaking-coach
    cd speaking-coach

Windows (PowerShell):

    powershell -ExecutionPolicy Bypass -File .\get-asr.ps1
    py -m http.server 8000

Linux / macOS:

    sh get-asr.sh
    python3 -m http.server 8000

Open http://localhost:8000. Opening `index.html` directly from disk does not work.


## Troubleshooting
| Problem | Fix |
|---|---|
| `Missing file: asr/...` | Run the `get-asr` script again |
| Download keeps failing | Set `HTTPS_PROXY`, then run the script again |
| No microphone | Allow it in browser and system privacy settings |
| 401 / 403 | Check the key, provider and region |
| 404 | Check the model name and base URL |
| 429 | Rate limit reached; wait or change model |

## Limitations
- Speech recognition can mishear you; check the transcript.
- Pronunciation and accent are not assessed.
- AI feedback can be wrong.

## Project layout
    index.html    interface and API calls
    worker.js     speech recognition worker
    get-asr.*     download the speech files
    .github/      deployment workflow

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md).

## License and credits
GPL-3.0-or-later, see [LICENSE](LICENSE). Speech recognition by [tinyasr](https://github.com/dkaraush/tinyasr); all components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
