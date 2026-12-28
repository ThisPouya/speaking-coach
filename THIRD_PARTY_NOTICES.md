# Third-party components

The app's source code does not include these files; `get-asr` downloads them, and the hosted site and release zip redistribute them.

## tinyasr (engine and model files)
- Project: https://github.com/dkaraush/tinyasr by dkaraush, GPL-3.0-or-later (see LICENSE)
- Exact source of the files used: https://github.com/dkaraush/tinyasr/tree/39021c5372df3d311c9968583c60331e03ab097b
- Files: tinyasr.wasm, en-ru-uk.tzf.gz, tinypar.tpar.gz, silero_vad.onnx.gz (unmodified)
- worker.js calls the tinyasr C API and follows the approach of its web demo.

## Training data (as credited by tinyasr)
- Models were trained primarily on YODAS v3 (ESPnet), CC BY 3.0: https://huggingface.co/datasets/espnet/yodas3

## Fonts (loaded from Google Fonts)
- Vazirmatn and Literata, SIL Open Font License 1.1

## Silero VAD
https://github.com/snakers4/silero-vad

```
MIT License

Copyright (c) 2020-present Silero Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.```
