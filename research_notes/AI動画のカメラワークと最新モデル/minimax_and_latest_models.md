# MiniMax / Hailuo in depth + the latest (late-2026) video models for anime

Research date: 2026-12-19. Method note: in this session WebFetch could NOT resolve huggingface.co, platform.minimax.io, hailuoai.video or videogenapi.com (DNS failure / host not allowed). All findings below therefore come from web-search result summaries of the listed pages, not from reading the pages in full. The official Hugging Face model card / LICENSE file for MiniMaxAI/MiniMax-H3 and MiniMax's own API docs were NOT read directly. Most 2026 sources are third-party blogs or aggregators; where they conflict, both sides are listed.

## 1. MiniMax / Hailuo: lineup, specs, camera commands, references, pricing, Japan, open weights, ComfyUI

### Takeaway
The MiniMax video line is: Director (bracket camera commands) -> Hailuo 02 (2025-06-18) -> Hailuo 2.3 / 2.3 Fast (2025-10-28, marketed for anime and illustration) -> MiniMax H3 = "Hailuo 03 / Hailuo 3.0" (reported 2026-07-31). H3 is reported as a 33B model that makes video and stereo audio in one pass, takes first/last frames or up to 12 reference files, and has open "H3-Base" weights. The H3 Community License excludes the US, EU, UK and South Korea but NOT Japan. There is an unresolved output-use gray area. The 15 bracket camera commands are well documented for Director and Hailuo 02/2.3. Whether H3 still accepts them is disputed: several guides say H3 wants natural-language camera direction, one beat per shot.

### Cited Findings

**Timeline / naming**
- Hailuo 02 was announced by MiniMax on 2025-06-18. Headline claims: "Native 1080p, SOTA Instruction Following, Extreme Physics Mastery". — [MiniMax news: Hailuo 02](https://minimax.io/news/minimax-hailuo-02)
- Hailuo 02 tiers: 768p x 6s, 768p x 10s, 1080p x 6s. There is no 1080p x 10s option, although some third-party pages claim one. — [The Decoder](https://the-decoder.com/minimaxs-hailuo-02-tops-google-veo-3-in-user-benchmarks-at-much-lower-video-costs/); [GMI Cloud](https://gmicloud.ai/blog/announcing-minimax-hailuo-02-on-gmi-cloud)
- Hailuo 02 uses the "Noise-aware Compute Redistribution (NCR)" architecture. MiniMax claims 2.5x faster training/inference, 3x parameters and 4x data. The Decoder notes no technical details were published. — [GMI Cloud](https://gmicloud.ai/blog/announcing-minimax-hailuo-02-on-gmi-cloud); [The Decoder](https://the-decoder.com/minimaxs-hailuo-02-tops-google-veo-3-in-user-benchmarks-at-much-lower-video-costs/)
- Hailuo 2.3 was released 2025-10-28 as the successor to 02, in two versions: "Hailuo 2.3" and the cheaper, faster "Hailuo 2.3 Fast". — [MiniMax news: Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23); [CGWORLD (JP)](https://cgworld.jp/flashnews/01-202511-Hailuo23.html)
- MiniMax says Hailuo 2.3 improves support for "anime, illustration, as well as special art styles like ink wash painting and game CG". It keeps the "same pricing as Hailuo 02", and Fast cuts batch cost by up to 50%. — [MiniMax news: Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23)
- MiniMax H3 = Hailuo 03 / Hailuo 3 / "Hailuo 3.0" (its name inside the Hailuo app). API and app launch were reported as 2026-07-31, unveiled alongside the M3 text model around WAIC 2026. Open weights for "H3-Base" followed on 2026-08-03. — [evolink.ai](https://evolink.ai/blog/hailuo-3-release-date); [aivideos.eu](https://aivideos.eu/blog/minimax-h3-hailuo-review-2026); [reapi.ai](https://reapi.ai/blog/hailuo-h3-minimax-h3-api-guide); [superduperai](https://superduperai.co/blog/hailuo-ai/)
- CONFLICT: one source says "MiniMax has shipped nine non-video releases since Hailuo 2.3 and zero video releases". This was probably written before July 2026 and is contradicted by the many H3 sources above. — (cited in search summary of Hailuo 2.3 results; [howaiworks.ai](https://howaiworks.ai/models/hailuo))
- "H3 Max" is mentioned as a derivative. One commentary says the license does not state what covers H3 Max. — [note.com mon38](https://note.com/mon38/n/n3fbd0a3a364f)

**H3 specs (all third-party; partly conflicting)**
- 33B dense transformer. It generates video and stereo audio (dialogue, SFX, ambience) in one pass. Inputs: text, first and/or last frame, or up to 12 reference files guiding subject, motion, voice and sound. — [kingy.ai](https://kingy.ai/news/minimax-h3-benchmarks-specs-hardware-review/); [aibacon.net](https://aibacon.net/posts/minimax-h3-open-weights-33b-omni-video-audio-runs-on-3060.html); [note.com TANTANG](https://note.com/vast_viola153/n/n21f6a3a1739d)
- Checkpoints: FL2VA (text + optional first/last frames) and Ref2VA (up to 9 images + 3 videos + 3 audio clips). — [vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/); [iimagined.ai](https://iimagined.ai/blog/minimax-h3-comfyui-guide)
- Duration: "4–15 seconds" according to [aivideos.eu](https://aivideos.eu/blog/minimax-h3-hailuo-review-2026) and [reapi.ai](https://reapi.ai/blog/hailuo-h3-minimax-h3-api-guide). CONFLICT: another guide says up to 30s at 480p/768p and up to 15s at 1080p/2K. — [MiniMax H3 prompt-guide search results, e.g. deAPI](https://deapi.ai/blog/minimax-h3-prompting-guide-how-to-write-structured-prompts-for-text-to-video)
- Resolution: "native 2K at 24 fps" according to one source. CONFLICT: another says the local/open model is 768p short side and 2K is only via the closed, hosted "H3-Regenerate-2K" stage. — [aivideos.eu](https://aivideos.eu/blog/minimax-h3-hailuo-review-2026) vs [vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/); [videotoprompt.app](https://www.videotoprompt.app/posts/minimax-h3-open-weights-status)
- Only the base model is open. The "Context-IR" component and the 2K regeneration step stay closed. — [videogenapi.com](https://videogenapi.com/blog/minimax-h3-open-weights) (via search summary)
- Prompts in 11 languages are referenced by a structured-prompt guide. — [deAPI H3 prompt guide](https://deapi.ai/blog/minimax-h3-prompting-guide-how-to-write-structured-prompts-for-text-to-video)

**H3 open weights, license, region exclusions, Japan**
- Quoted license text: "Applicable Territory" means worldwide excluding the "Excluded Territories" = the European Union, the United Kingdom, the Republic of Korea and the United States. The license is named the "MiniMax H3 Community License". — [GitHub omsi archive of huggingface.co/minimax-h3-license, 2026-10-26](https://github.com/wsxiaoys/omsi/blob/master/sources/huggingface.co/minimax-h3-license/2026-10-26.md); [sloptvnews](https://sloptvnews.com/minimax-h3-open-weights-license-explained/)
- Japan is NOT on the exclusion list, so downloading and running the weights in Japan is within the regional scope. — [note.com 東大生AIマニア](https://note.com/utokyo_/n/n3a123974121f); [note.com TANTANG](https://note.com/vast_viola153/n/n21f6a3a1739d)
- Gray area: the license reportedly says outputs must not be "used, reproduced, modified, distributed, or displayed" outside the Applicable Territory. A video made in Japan but posted on global social media viewable in the US or EU could therefore be a gray area. — [note.com mon38](https://note.com/mon38/n/n3fbd0a3a364f)
- Organisations in the excluded regions can apply to MiniMax for a separate license. The hosted H3 API "stays available globally" because MiniMax runs the safeguards itself. — [riskyrecipe](https://www.riskyrecipe.com/en/posts/minimax-h3-license/); [minimaxh3.app](https://minimaxh3.app/posts/is-minimax-h3-open-source)
- Official repos named by guides: huggingface.co/MiniMaxAI/MiniMax-H3 and huggingface.co/Comfy-Org/MiniMax-H3. These were NOT verified directly in this session. — [willitrunai](https://willitrunai.com/blog/minimax-h3-vram-requirements); [iimagined.ai](https://iimagined.ai/blog/minimax-h3-comfyui-guide)

**ComfyUI / local hardware**
- ComfyUI supports H3 natively from v0.30.0 via built-in templates. Files: INT8 video model about 20.97 GB plus text encoder about 15.69 GB. Full precision is about 123.6 GB, and the pruned INT8 set is about 42.5 GB. Comfy says it can run "on a GPU like the RTX 3060" with dynamic offloading. — [vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/); [iimagined.ai](https://iimagined.ai/blog/minimax-h3-comfyui-guide)
- A 5-second clip took about 9 minutes on an RTX 3060. — [aibacon.net (title)](https://aibacon.net/posts/minimax-h3-open-weights-33b-omni-video-audio-runs-on-3060.html)
- No official minimum spec. Community guidance is 16 GB VRAM + 64 GB RAM as a start, with 24 GB more comfortable. Another site says 24–32 GB GPU and about 75 GB RAM at INT8. — [openclawdc](https://openclawdc.com/blog/can-i-run-minimax-h3-locally/); [willitrunai](https://willitrunai.com/blog/minimax-h3-vram-requirements); [artificialguy](https://artificialguy.com/blog/minimax-h3-vram-gpu-requirements/)
- Earlier: Hailuo Director is also on ComfyUI-style hosted playgrounds. — [RunComfy: Hailuo Video 01 Director](https://www.runcomfy.com/playground/minimax/hailuo-video-01-director)

**"Director" bracket camera commands**
- Full 15-command list (from the video-01-director API docs): [Truck left], [Truck right], [Pan left], [Pan right], [Push in], [Pull out], [Pedestal up], [Pedestal down], [Tilt up], [Tilt down], [Zoom in], [Zoom out], [Shake], [Tracking shot], [Static shot]. — [fal.ai video-01-director API](https://fal.ai/models/fal-ai/minimax/video-01-director/api); [Replicate video-01-director readme](https://replicate.com/minimax/video-01-director/readme)
- Combining: up to 3 combined movements per prompt. Simultaneous moves go in one bracket separated by commas, e.g. [Pan left,Pedestal up]. Sequential moves are written as separate bracket commands placed in the text at the point where they should happen. — [Replicate readme](https://replicate.com/minimax/video-01-director/readme); [Pixazo Hailuo playground](https://www.pixazo.ai/playground/hailuo); [minimax-ai.chat Director guide](https://minimax-ai.chat/models/minimax-hailuo-director-models/)
- Example semantics: Pan = rotate horizontally from a fixed spot. Push in = move the camera toward the subject. Truck = move sideways. Pedestal = move vertically. — [Hailuo blog: camera-movement cheatsheet](https://hailuoai.video/pages/blog/camera-movement-prompt-cheatsheet); [RunComfy](https://www.runcomfy.com/playground/minimax/hailuo-video-01-director)
- Hailuo 2.3 guides list the same 15 commands "as documented by MiniMax". Pixazo says Hailuo 2.3 Fast supports 9 directive families (Truck, Pan, Push/Pull, Pedestal, Tilt, Zoom, Shake, Tracking, Static) and calls the commands "approximate, not precise". — [prompt-architects Hailuo 2.3 templates](https://prompt-architects.com/blog/180-minimax-hailuo-2-3-prompt-templates); [Pixazo](https://www.pixazo.ai/playground/hailuo)
- CONFLICT on H3:
  - One guide says the H3 V2 endpoint docs do not list the legacy 15-command set, so do not assume bracket syntax works. — [iosur.com Hailuo prompt guide](https://iosur.com/en/posts/hailuo-prompt-guide/)
  - A prompt generator says bracket commands are gone and lists free-text motions. — [promptslove](https://promptslove.com/free-tools/minimax-video-prompt-generator/)
  - A third-party site advertises "All 20 Official Camera Moves" for H3. — [minimax3.com](https://minimax3.com/tools/h3-camera-control)
- H3 camera/timing practice (guides):
  - Use one main camera move per shot, because conflicting moves cancel out. Dolly and tilt work well; pan has limited space. — [felo.ai H3 guide](https://felo.ai/blog/minimax-h3-prompting-guide/); [inreels](https://www.inreels.ai/blog/minimax-h3-prompt-guide)
  - Write timing as beats ("0–3 seconds", "3–6 seconds"). Give each shot at least about 2–3s (2–5s recommended). Save the reveal or landing for the final 2 seconds. — [deAPI](https://deapi.ai/blog/minimax-h3-prompting-guide-how-to-write-structured-prompts-for-text-to-video); [weshop](https://www.weshop.ai/solutions/models/mini-max-h3-prompt-guide-formula-storyboards-templates-and-common-mistakes); [buzzy.now](https://www.buzzy.now/blog/minimax-h3-prompt-guide)
  - Per-reference control in prompts (which image is the character, which video drives the motion). — [omniart.studio](https://omniart.studio/blog/tutorials-how-to-guides/minimax-h3-prompt-guide)

**Pricing**
- MiniMax direct API for H3: about $0.13/s at 2K and $0.09/s at 768p. — [MiniMax H3 search summary; aivideos.eu / reapi.ai](https://reapi.ai/blog/hailuo-h3-minimax-h3-api-guide)
- Hailuo 2.3 via reseller: about $0.28 per 6s 768p clip (Standard) and $0.19 (Fast). Apiframe charges 41 credits (about $0.41) for 768p 6s. — [Atlas Cloud](https://www.atlascloud.ai/blog/hailuo-2-3-api-guide); [apiframe](https://apiframe.ai/guides/hailuo-2-3-guide)
- Hailuo app plans (conflicting):
  - One list: Standard $14.99 / 1,000 credits; Pro $54.99 / 4,500; Master $119.99 / 10,000; Ultra $124.99 / 12,000; Max $199.99 / 20,000 plus unlimited relaxed mode. — [felloai](https://felloai.com/minimax-pricing/); [freeaivideohub](https://www.freeaivideohub.com/hailuo-pricing)
  - Another site saw a live modal with Pro $38 / 4,500 and Max $216 / 27,000. — [aimiracle](https://www.aimiracle.ai/ai-tool-review/hailuo-ai-review/)
  - On Max, Hailuo 2.0/2.3 keep generating in a slow queue after credits run out. — [aimiracle](https://www.aimiracle.ai/ai-tool-review/hailuo-ai-review/)
- Credit costs: one 5s H3 clip at 2K costs 60 credits (about 16 clips per 1,000-credit Standard plan), and H3 "always costs credits". 2.3 Fast 768p 6s is about 15–20 credits and 2.3 Standard about 25–35. — [aimiracle](https://www.aimiracle.ai/ai-tool-review/hailuo-ai-review/); [aiscopelab](https://aiscopelab.com/hailuo-ai-review-2026/)
- Free tier: newer reviews say there are zero recurring monthly credits, only one-time trial credits, and output is watermarked. Older claims of daily free credits are outdated. — [aiscopelab](https://aiscopelab.com/hailuo-ai-review-2026/); [amrytt](https://amrytt.com/hailuo-ai-review/)

**Anime quality / creator opinions**
- Hailuo 2.3's stylisation for anime, illustration, ink wash and game CG is the official selling point. — [MiniMax news](https://www.minimax.io/news/minimax-hailuo-23); [Atlas Cloud "MiniMax's Anime & Illustration Video AI"](https://www.atlascloud.ai/blog/hailuo-2-3-api-guide)
- Japanese comparisons:
  - Hailuo's anime style settings are reportedly "more refined than Seedance". — [seedance.tv](https://www.seedance.tv/blog/seedance-vs-hailuo-ai-2026)
  - Hailuo is picked for speed and bulk SNS shorts. — [yottalabs](https://www.yottalabs.ai/post/best-ai-video-models-in-2026-kling-seedance-hailuo-and-happy-horse-compared)
  - CONFLICT: Kling wins on facial nuance and Hailuo is weakest on close-ups. — [pulsemotionhub](https://www.pulsemotionhub.com/blog-kling-vs-hailuo-vs-seedance.html)
- No independent, anime-specific quality review of H3 was found. — [aiscopelab](https://aiscopelab.com/hailuo-ai-review-2026/) (search summary)

### Inferences
- For Japan-based creators, H3 open weights are legally usable locally. Publishing outputs on global platforms may still conflict with the output-territory clause, so check the official LICENSE (and consult a lawyer for commercial use) before recommending local H3 for public or commercial anime.
- The hosted Hailuo app/API (globally available) is the safer route for publishing.
- Bracket commands are best taught as a Hailuo 02/2.3/Director technique. For H3, teach natural-language camera direction: one move per shot, with time beats.
- A local 768p H3 plus an upscaler is a plausible free or low-cost workflow. Hosted 2K costs about $0.13/s.

### Gaps
- Official H3 duration and resolution limits are unresolved (15s vs 30s; native 2K vs hosted-only 2K). The Hugging Face card and MiniMax API docs could not be fetched (DNS blocked in this session).
- Whether H3's hosted API officially accepts [bracket] commands is unconfirmed.
- Official Japan availability and pricing (JPY) for the Hailuo app: no source found. Japanese coverage exists (CGWORLD, note.com), but no statement on regional restrictions for the app.
- Director model release date (believed January 2025) was not re-verified this session.
- Subject Reference (S2V-01) specifics for H3 beyond "up to 9 images" were not found.

## 2. Other latest models (as of 2026-12-19): features for anime, price, Nov–Dec 2026 news

### Takeaway
December 2026 was very busy:
- Kling 4.5 Preview (12-14/15): 45s single pass, 480p draft mode.
- Seedance 2.6 (12-16).
- Meta Muse Video 2 (12-16).
- Alibaba HappyWan (about 12-08; 45s, 70 references).
- Google Gemini Omni 1.2 Flash (11-05) replacing Veo in Flow.

Seedance 2.5 (mid-2026) has the strongest multi-reference spec (30 images, 10 videos, 10 audio; 30s multi-shot). Vidu Q3 Reference-to-Video (2026-04) explicitly targets anime series consistency. Runway's latest is still Gen-4.5 / Aleph 2.0. PixVerse V6 (2026-03) adds camera control and multi-shot. No 2026 Midjourney video model was confirmed.

### Cited Findings

**ByteDance Seedance**
- Seedance 2.0 was released February 2026. US senators urged ByteDance to shut down the Seedance app. — [Wikipedia: Seedance 2.0](https://en.wikipedia.org/wiki/Seedance_2.0)
- Seedance 2.5:
  - Up to 30s multi-shot at up to 1080p with joint audio. Multiple logically connected shots form a story. — [neural4d review](https://blog.neural4d.com/text-to-video/seedance-2-5-review/); [anijam](https://www.anijam.ai/blog/seedance-2-5-review/)
  - References: up to 30 images + 10 videos + 10 audio (2–30s each, 30s total), "up to 50 multimodal inputs". Audio can drive pacing, beat-matching and lip-sync. Supports multi-round extension and timestamp-level local editing. — [Gate.AI](https://gate.ai/blog/seedance-2-5-bytedance-specs-pricing-api-use-cases); [cinemadrop](https://www.cinemadrop.com/blog/seedance-2-5); [morphic](https://morphic.com/resources/how-to/seedance-2-5-guide)
  - CONFLICT: release date given as 2026-07-31 or as announced 2026-06-23 (Volcano Engine FORCE). A 4K claim is called false; 1080p is the max. — [getstarrd](https://www.getstarrd.app/blog/seedance-2-5); [anijam](https://www.anijam.ai/blog/seedance-2-5-review/)
- Seedance 2.6 was released 2026-12-16 with up to 30s and synchronized sound. It went live on Arcads 2026-12-18. — [HeyGen: Seedance 2.6](https://www.heygen.com/models/seedance-2-6); [Arcads Dec 2026](https://www.arcads.ai/blog/new-ai-video-models-this-month)

**Kling (Kuaishou)**
- Kling 4.0 full flagship launched globally in October 2026 (the infobox is inconsistent), with 30s native video. — [Wikipedia: Kling AI](https://en.wikipedia.org/wiki/Kling_AI); [Atlas Cloud NL](https://www.atlascloud.ai/nl/blog/tips/hailuo-2-3-api-guide)
- Kling 4.5 Preview:
  - Launched 2026-12-14 for subscribers: 3–45s in 1s steps in a single pass, 480p draft mode before the final 1080p, native audio, 18 new dialogue languages, prompt limit doubled to 16,000 tokens, 6 aspect ratios, T2V and I2V. — [Kling official blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access); [TechNode 2026-12-15](https://technode.com/2026/12/15/kling-launches-4-5-preview-with-45-second-videos-and-lower-cost-draft-mode/); [CineD](https://www.cined.com/kling-4-5-preview-released-45-second-generations-480p-draft-mode-18-new-dialogue-languages/); [aiwiki](https://aiwiki.ai/wiki/kling_4_5/raw)
  - The full 4.5 has no date. The API schema, frame rate and benchmarks are not public. — [CometAPI](https://www.cometapi.com/models/kling/kling-4-5/)
  - Arcads added Kling 4.5 on 2026-12-15. — [Arcads Kling 4.5 guide](https://www.arcads.ai/blog/kling-4-5-guide)

**Vidu (ShengShu)**
- Vidu Q3 was released January 2026: up to 16s with native audio in one pass. Variants: Q3, Q3 Pro, Q3 Turbo. A "Q4" is listed by one comparison but is unverified. — [kenerateai](https://kenerateai.com/models/vidu/vidu-q3); [nomiaqm](https://nomiaqm.com/en/models/vidu-q3)
- Vidu Q3 Reference-to-Video launched globally 2026-04-13:
  - Visual effects: particle, fluid, dynamics, camera, transitions, lighting. Audio: ambient, motion, atmosphere, foley, emotion.
  - Stated use cases: "Short-form series · Anime · Film".
  - Up to 7 reference images/videos.
  - About 15 credits/s at 1080p (about $0.08/s, third-party estimate).
  - — [PR Newswire](https://www.prnewswire.com/news-releases/shengshu-launches-vidu-q3-reference-to-video-with-expanded-visual-and-audio-capabilities-302740489.html); [Vidu on X](https://x.com/ViduAI_official/status/2043704011925430329); [kenerateai](https://kenerateai.com/models/vidu/vidu-q3)
- Japanese creator guide to Vidu references for anime (with prompt examples). — [note.com ハム先生](https://note.com/ham_ai_skill/n/nf76f6457b4ca)
- Feed it a character sheet and it returns shots that recognizably belong to the same character. — [prompt-architects Vidu Q3](https://prompt-architects.com/blog/241-how-to-prompt-vidu-q3)

**Google Gemini Omni / Veo**
- Omni was announced at I/O in May 2026. It does video plus native audio with multi-turn conversational editing (Gemini reasoning + Veo rendering). — [roo.beehiiv](https://roo.beehiiv.com/p/gemini-omni-complete-guide-2026); [vidwip](https://vidwip.com/blog/gemini-omni-vs-veo-3-1)
- Omni 1.2 Flash launched 2026-11-05 with 15s clips. CONFLICT: other pages say 1.1 Flash, 3–15s at 720p, 360p drafts, or 40s. — [rangy.ai](https://rangy.ai/blog/gemini-omni-video-model/); [metavert](https://metavert.io/compare/veo-vs-gemini-omni)
- Veo 3.1 remains on the Gemini API and Vertex. Gemini API preview endpoints shut down 2026-10-22. Flow now runs Omni Flash 1.2 + Veo 3.1 Lite and retired other Veo 3.1 variants on 2026-12-05. CONFLICT: whether Veo 4 exists. — [aibusinessweekly](https://aibusinessweekly.net/p/google-gemini-video); [techailabs](https://www.techailabs.com/insights/google-gemini-ai-videos); [Wikipedia: Veo](https://en.wikipedia.org/wiki/Veo_(text-to-video_model))

**Runway**
- Gen-4.5 (announced 2025-12-01) is still the main generation model. Aleph 2.0 (about May 2026) handles editing. Gen-3 Alpha/Turbo were retired July 2026. No newer model was found. — [Runway research: Gen-4.5](https://runway.com/research/introducing-runway-gen-4.5); [artlist](https://artlist.io/ai/models/runway-ai); [artificialintelligences.com](https://artificialintelligences.com/briefings/runway-gen-3-review-professional-video-ai)

**Midjourney**
- Video V1 launched June 2025. — [TechCrunch](https://techcrunch.com/2025/06/18/midjourney-launches-its-first-ai-video-generation-model-V1)
- Image V8.1 launched 2026-04-30. Image-to-video makes 5s, extendable to 21s. No new 2026 video model was confirmed (source is a competitor's blog). — [PixVerse blog](https://pixverse.ai/en/blog/midjourney-ai-image-generator-review)

**PixVerse**
- V6 launched 2026-03-30 with precision camera control, expressive character performance, multi-shot with native audio and CLI/agent use. Its own limits: precise direction in complex scenes and consistency across large spatial changes. — [PixVerse V6 release](https://pixverse.ai/blog/pixverse-launches-v6-advancing-ai-video-generation); [Kyodo PR wire (JP)](https://kyodonewsprwire.jp/index.php/release/202603306624)
- R1 real-time world model (January 2026; 720p from February) and C1 (April 2026). — [PixVerse anime ranking blog](https://pixverse.ai/en/blog/best-ai-anime-video-generators-2026)

**Other Nov–Dec 2026 releases**
- Meta Muse Video 2 (2026-12-16): 4–30s with sound, edit/extend, Muse app + Meta Model API. No price at launch. Arcads reports 720p max with synced dialogue. — [cellcog](https://cellcog.ai/blog/muse-video-2/); [HeyGen](https://www.heygen.com/models/muse-video-2); [Arcads Muse 2](https://www.arcads.ai/blog/how-to-use-muse-2-video)
- Alibaba HappyWan (successor to Wan 3): 45s native, 70 multimodal references. Dated 12-08 (edit mode 12-10). — [Arcads Dec 2026](https://www.arcads.ai/blog/new-ai-video-models-this-month); [Wikipedia: Text-to-video model](https://en.wikipedia.org/wiki/Text-to-video_model)
- Also live on Arcads 12-08: Luma Ray 3.2 Reframe, LTX 2.3 Reframe and Nano Banana 3 (image). — [Arcads Dec 2026](https://www.arcads.ai/blog/new-ai-video-models-this-month)
- Open anime-specific model: AIdeaLab "AnimeGen" (2026-07-13), fine-tuned from Wan 2.2, T2V + I2V, Apache-2.0, commercial OK. — [note.com イツキ AI Lab](https://note.com/itsuki_ailab/n/n622bb1f2fe72)
- LTX-2.3 (March 2026) runs locally with a desktop editor. — [Wikipedia: LTX](https://en.wikipedia.org/wiki/LTX_(text-to-video_model))

### Inferences
- Late 2026 trend: single-pass length grew to 30–45s (Kling 4.5, HappyWan, Seedance 2.6, Muse 2). Native audio and lip-sync are standard, and multi-reference inputs (12 to 70) are now the consistency mechanism instead of LoRAs.
- Nov–Dec 2026 models (Kling 4.5 Preview, Seedance 2.6, Muse Video 2, HappyWan) are too new for meaningful anime-creator reviews. Treat them as "worth testing", not proven.

### Gaps
- Official specs and pricing for Seedance 2.6, HappyWan and Muse Video 2 were not verified (aggregator pages only).
- No anime-creator reviews (Reddit/X) were found for the December 2026 models. X and Reddit weren't searchable in depth this session.
- No Runway model newer than Gen-4.5 / Aleph 2.0 was found, and no Midjourney 2026 video model. Absence is not confirmed.
- The Vidu "Q4" existence is unverified.

## 3. Comparison: which model for which anime shot type

### Takeaway
There is no single winner. Based on documented features:
- Dialogue/lip-sync: Kling 4.x / Seedance 2.5–2.6 (audio-reference-driven lip-sync, multilingual dialogue).
- Action/sakuga: Hailuo 2.3 / H3 (physics and motion focus, anime stylisation) or Seedance (motion consistency).
- Emotional close-up: Kling (facial nuance), with Hailuo weakest on close-ups per one review.
- Landscape/establishing: Veo 3.1 / Gemini Omni or Hailuo with a simple [Push in] / [Pedestal up].
- Long one-take: Kling 4.5 Preview (45s), HappyWan (45s) or Seedance 2.5/2.6 (30s multi-shot).
- Character-consistent series: Vidu Q3 Reference or Seedance 2.5 / H3 multi-reference.

### Cited Findings
| Shot type | First pick | Why (sourced) | Alternatives |
|---|---|---|---|
| Dialogue / lip-sync | Seedance 2.5/2.6; Kling 4.5 | Seedance audio refs drive pacing and lip-sync ([cinemadrop](https://www.cinemadrop.com/blog/seedance-2-5)). Kling 4.5 adds 18 dialogue languages ([CineD](https://www.cined.com/kling-4-5-preview-released-45-second-generations-480p-draft-mode-18-new-dialogue-languages/)). Kling is strong on audio sync for long narrative ([neural4d JP](https://www.neural4d.com/ja/features/ai-video-models-comparison)) | MiniMax H3 (dialogue in same pass; [aivideos.eu](https://aivideos.eu/blog/minimax-h3-hailuo-review-2026)); Muse Video 2 (synced dialogue, 720p; [Arcads](https://www.arcads.ai/blog/how-to-use-muse-2-video)) |
| Action / sakuga | Hailuo 2.3 / H3 | 2.3 upgrade "mainly about motion", anime/game-CG stylisation ([MiniMax](https://www.minimax.io/news/minimax-hailuo-23)); "physics-leading" ([Barchart review](https://www.barchart.com/story/news/3128085/hailuo-ai-video-generator-review-july-2026-how-minimaxs-physics-leading-model-is-winning-over-creators-on-speed-and-value)) | Seedance (motion consistency; [yottalabs](https://www.yottalabs.ai/post/best-ai-video-models-in-2026-kling-seedance-hailuo-and-happy-horse-compared)); Vidu Q3 (particle/fluid/dynamics effects; [PR Newswire](https://www.prnewswire.com/news-releases/shengshu-launches-vidu-q3-reference-to-video-with-expanded-visual-and-audio-capabilities-302740489.html)) |
| Emotional close-up | Kling | Kling wins on facial nuance; Hailuo weakest on close-ups ([pulsemotionhub](https://www.pulsemotionhub.com/blog-kling-vs-hailuo-vs-seedance.html)). CONFLICT: Hailuo better on portraits per [seedance.tv](https://www.seedance.tv/blog/seedance-vs-hailuo-ai-2026) | PixVerse V6 "expressive character performance" ([PixVerse](https://pixverse.ai/blog/pixverse-launches-v6-advancing-ai-video-generation)) |
| Landscape / establishing | Veo 3.1 / Gemini Omni; Hailuo with [Push in]/[Pedestal up]/[Tilt up] | Veo 3.1 1080p/4K claims ([vidwip](https://vidwip.com/blog/gemini-omni-vs-veo-3-1)); Hailuo bracket moves ([fal.ai](https://fal.ai/models/fal-ai/minimax/video-01-director/api)); H3 guides favour dolly/tilt over pan ([felo.ai](https://felo.ai/blog/minimax-h3-prompting-guide/)) | Midjourney I2V (5–21s; [PixVerse blog](https://pixverse.ai/en/blog/midjourney-ai-image-generator-review)) |
| Long one-take | Kling 4.5 Preview (up to 45s single pass) | [Kling blog](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access); [TechNode](https://technode.com/2026/12/15/kling-launches-4-5-preview-with-45-second-videos-and-lower-cost-draft-mode/) | HappyWan 45s ([Arcads](https://www.arcads.ai/blog/new-ai-video-models-this-month)); Seedance 2.5/2.6 30s ([HeyGen](https://www.heygen.com/models/seedance-2-6)) |
| Character-consistent series | Vidu Q3 Reference; Seedance 2.5 | Vidu built for "Short-form series · Anime" ([Vidu X](https://x.com/ViduAI_official/status/2043704011925430329)); Seedance up to 30 image refs ([Gate.AI](https://gate.ai/blog/seedance-2-5-bytedance-specs-pricing-api-use-cases)) | MiniMax H3 Ref2VA (9 img + 3 vid + 3 audio; [vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/)) |
| Free / local | MiniMax H3 (ComfyUI); AnimeGen (Apache-2.0); LTX-2.3 | [vdf.ai](https://vdf.ai/blog/minimax-h3-local-comfyui/); [note.com AnimeGen](https://note.com/itsuki_ailab/n/n622bb1f2fe72); [Wikipedia LTX](https://en.wikipedia.org/wiki/LTX_(text-to-video_model)) | H3 license gray area for global posting ([note mon38](https://note.com/mon38/n/n3fbd0a3a364f)) |

- A common practical structure: split anime production into 3 stages, (1) image generation (key art / character sheet), (2) video generation, (3) editing. — [AI PICKS マガジン](https://aipicks.jp/mag/ai-anime-video-tools-guide-2026)

### Inferences
- The recommended anime workflow is to generate keyframes or a character sheet first, then use reference/first-last-frame-capable models. Pick the model per shot type rather than one model for everything. Kling 4.5's 480p draft mode and Hailuo 2.3 Fast are cheap ways to test camera moves before final renders.

### Gaps
- No head-to-head anime benchmark covering H3, Seedance 2.6, Kling 4.5 and Omni 1.2 exists yet. The table is synthesized from feature claims and a few conflicting comparison blogs, not controlled tests.
- Version labels in comparison articles lag (e.g. "Kling 3.0" and "Seedance 2.0" in 2026 comparisons), so rankings may not reflect the December 2026 versions.
