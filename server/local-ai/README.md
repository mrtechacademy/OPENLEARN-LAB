# Vilox private conversation

Run `start-server.bat` in the website folder. It starts the website on localhost:8080 and the private AI engine on 127.0.0.1:8081. Sign in to the website, then select **Call AI**. Conversation requests require an authenticated, verified website session. The runtime also has a separate private API key; never copy that key into browser code.

The runtime is llama.cpp b12110 (Windows CPU x64). The startup script loads the local DeepSeek R1 Distill Qwen 1.5B model from `deepseek-r1-1.5b-q4_k_m.gguf`.

- Runtime: https://github.com/ggml-org/llama.cpp/releases/tag/b12110
- DeepSeek weights: https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B
- GGUF: https://huggingface.co/bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF/blob/e102c59697443f55d489aa9a8fb19558d54aa56b/DeepSeek-R1-Distill-Qwen-1.5B-Q4_K_M.gguf
- GGUF SHA-256: 1741e5b2d062b07acf048bf0d2c514dadf2a48f94e2b4aa0cfe069af3838ee2f
- Runtime SHA-256: 98901e327c252875accaf2d1bf364e10e868843b0b63468baad1aa945cdc5da2

The model answers follow-up questions using the recent conversation. AI Studio, the quick chat, and Vilox calls share this small local model. It can make mistakes, especially in Bangla. The browser can calculate basic expressions, and the server answers a few exact questions from reviewed sources. English and Bangla text requests are supported; quality and speed vary. After opening the call, speak and pause to send a turn. Vilox reads the reply aloud and starts listening again. End call stops listening and playback. You can also type a message and press Enter.

Local eSpeak NG reads replies in both languages.

- English recognition uses Whisper Base with Tiny as a fallback. [Model files](https://huggingface.co/ggerganov/whisper.cpp)
- Bangla recognition uses the Sherpa-ONNX Bengali Zipformer model in `bangla-asr`. If it cannot return a transcript, the server falls back to its existing Bangla Whisper models. [Bengali model and setup](https://k2-fsa.github.io/sherpa/onnx/pretrained_models/online-transducer/zipformer-transducer-models.html#sherpa-onnx-streaming-zipformer-bn-vosk-2026-02-09-bengali)

The local AI endpoints are disabled when the website runs with `-Public`. This personal computer setup is not a global AI hosting service. A production deployment requires a separately sized, reviewed AI service and concurrency, safety, and load testing.

Stop the AI by closing the matching `llama-server` process. `runtime.pid` records the process ID; verify the executable path before stopping it. Logs contain runtime diagnostics; requests are not intentionally saved by the app. The call keeps recent messages in browser memory and clears them when the call ends.
