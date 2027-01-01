# Content schema (English-learning platform for Arabic speakers, no teachers)

Every content file is plain JS that registers into a global:
```js
window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
Object.assign(CONTENT.cast,{...});   // optional new characters
Object.assign(CONTENT.art,{name:()=>`<svg viewBox="0 0 100 100" aria-hidden="true">...</svg>`});
Object.assign(CONTENT.eps,{id:{...}});
```
No other globals. No external requests. The file must run with no errors on its own (`node -e` check).

## Text conventions
- Arabic UI text: Modern Standard Arabic (فصحى بيضاء), short, warm, clear. Beginner-friendly.
- Inline English inside an Arabic string: wrap in double brackets: `قل [[I'm from Jordan.]]` (engine renders it LTR).
- Strings are trusted HTML authored by us; you may use <b> and <br>. Nothing else.
- English must be natural, correct, CEFR-appropriate for the episode's `lvl` (see CURRICULUM.md). Instructions and explanations stay in Arabic at every level; English content gets longer and richer with the level.
- `good` lists in type steps are NORMALISED answers: lowercase, apostrophes as ', punctuation removed, single spaces ("i'm fine thanks").

## Characters (cast)
All 11 characters are 3D illustrated (images in `img/`), each with 4 moods:
a = سارة Sara, b = عمر Omar, c = لينا Lina, d = سام Sam, e = نور Noor, f = السيدة غرانت Ms Grant, g = دانيال Daniel, h = مايا Maya, j = آدم Adam (adults); k = زيد Zaid, m = منى Mona (kids). Kids mascot: Zuzu (not a speaking cast member).
Moods (field `mood`, `react.mood`, `hero.lm/rm`): '' (neutral) | 'smile' | 'wave' (both show happy) | 'tired' | 'confused'. The engine also switches the speaker to 'confused' on a wrong answer and to happy on a right one, automatically.
Use ONLY these keys. A NEW character needs art first: `img/<key>-{neutral,happy,confused,tired,full}.webp` and adding the key to `ART` in js/app.js; until then it shows as a coloured initial (add its colour to `MONO`).
Scene background per episode: map in `SCN` (js/app.js): 'campus' (default), 'cafe', 'office', 'home', 'clinic'. Add every new episode id there if it is not on campus.

## Art
Style (small option/picture art only; characters and scenes are 3D images): flat geometric, calm palette ONLY: #3D5A80 blue, #81B29A sage, #5E9C7F deep sage, #9CC3D5 sky, #3D405B navy, #B8B3D9 lavender, #C9627A rose, #8C5A3C brown (wood, small areas), #F2C230 yellow (small details: sun, lamp, coin), #E8EEF5 pale grey, #FFFFFF, #1C2430 ink (small details only). NO orange, peach, amber, sand or terracotta anywhere. viewBox 0 0 100 100, no gradients, no shadows, no outlines (strokes only for thin details like a handle), no text in images. Must be instantly recognisable at 80px. Built-in art keys: `flag:jo flag:eg flag:ma flag:tn flag:ae flag:ca`, `face:happy face:sad face:hungry face:tired`, `pear bear fan van`. Reference new art by its key.

## Episode
```js
l3:{id:'l3',n:3,section:'adult'|'kids',title:'…',blurb:'one line',
 hero:{left:'b',right:'d',lm:'',rm:'wave',b1:'English line 1 (≤16 chars)',b2:'English line 2 (≤18 chars)',label:'Arabic alt text'},
 skills:[['أن تطلب مشروباً','A coffee, please.'],…],   // 3–4 can-do statements
 tease:'one Arabic sentence teasing the next episode',
 steps:[…]}   // 9–10 steps, order: reply/guess first, chat last
```
## Step types (each needs ctx = one Arabic line of story context)
- reply: character says `en`, learner picks the right English answer. `{t:'reply',ctx,q,who,mood,en,opts:[3 English strings],a:0,react:{mood,en,ar},hint,ok}`
- guess: character says `en`, learner picks Arabic meaning. `{t:'guess',ctx,q,who,mood,en,opts:[3 Arabic],a:0,hint,ok}`
- match: `{t:'match',ctx,q:'طابق كل عبارة بمعناها',key:'m',label,pairs:[[en,ar]×4 to 6],ok}` (4 is the norm; 6 fits a 360×640 screen only with one-word pairs)
- pick: `{t:'pick',ctx,q,key:'p',label,who,en,opts:[{art,label}] (2–4; label Arabic),a:0,hint,ok, listen:false}` — `listen:true` hides the English text (audio only; for kids).
- dialog: `{t:'dialog',ctx,q,key:'d',label,lines:[{who,en,ar}×4–6],opts:[{art?,label}×3],a:0,hint,ok,err}`
- build: `{t:'build',ctx,key:'b',label,who,say,words:[answer words + 1–2 distractors],answer:'words joined by single spaces, no final punctuation',show:'Display form.',hint,ok}`
  - optional `alts:['other correct word order', …]`: every word must come from `words`; add one whenever another order is also correct English (e.g. `and`-lists, adverb position).
- pair: minimal pair listening. `{t:'pair',ctx,q,key:'s',label,words:[{en,ar,art},{en,ar,art}],tip}`
- type: `{t:'type',ctx,key:'w',label,who,say,good:[normalised],answer:'Display.',ok,hints:[['regex source tested on normalised input','Arabic hint']…],hint0:'fallback Arabic hint'}` (first matching hint wins; Arabic input is handled by the engine)
- speak: `{t:'speak',ctx,q,key:'k',label,model:'English model',note,need:[['regex source','Arabic hint if missing']]}`
- chat: final free conversation. `{t:'chat',ctx,q,sub,bot:{who,goal:'English, what learner must do',stages:[{id,label:'Arabic',accept:'regex source on normalised text; may capture group 1',reply:'English reply; $1 = captured text capitalised',reply_ar,hint:'Arabic hint for first miss (no answer)',example:'full correct sentence; may use $1',after:'optional Arabic coach note shown after success'}…]}}` — 2–3 stages; start line: bot.start:['English','Arabic'].
  - optional per-stage `topic:'regex source'`: when `accept` matches but `topic` does not, the local grader answers "That's a good sentence, but it doesn't answer my question." Use it on stages whose `accept` is a bare structure (e.g. any `what … is` cleft) so an off-question sentence is not accepted. Keep it wide: it must match every reasonable on-topic answer.
`a` is always the index of the correct option in opts (the engine shuffles). `key` must be unique within an episode (use m,p,d,b,s,w,k, or p2,m2…).

## Levels and seasons (added for A2–C1)
Every episode also has `lvl:'A1'|'A2'|'B1'|'B2'|'C1'` (adult) and `n` = its number INSIDE its season (1–8). Ids: A1 `l7`,`l8`; A2 `a2e1`…`a2e8`; B1 `b1e1`…; B2 `b2e1`…; C1 `c1e1`…; kids `k5`…`k8` (kids: `lvl:'A1'`). The `tease` of episode 8 teases the next season. Follow CURRICULUM.md for titles, story beats and language focus.
New art keys MUST be prefixed with the episode's season to avoid clashes: `a2:flat`, `b1:laptop`… (A1/kids: `l7:bus`, `k5:nose`). Reuse existing art keys where they fit. B1+ episodes need little art; most steps there are text.
New cast keys reserved: `f` = Ms Grant (B1, female manager), `g` = Daniel (B2, male colleague), `h` = Maya (C1, female newcomer the learner mentors), `j` = a journalist (C1, male). Only the agent for that season defines those keys; reuse a–e freely.
Skin tones: #E8B894, #B9845E, #8C5A3C, #D9A77F. Body colours from the palette above.

## Step mix by level
- A1/A2: 10 steps. Types as above; one short `write` allowed in the season finale.
- B1: 10 steps; each episode has at least one `read` OR `listen`, ends with `chat`; finale has a `write` (80–120 words).
- B2/C1: 9–10 steps; each episode has one `read` or `listen` with 3–4 questions, at least one `type` or `build` on the target structure, ends with `chat` or `write`. Finale = `write` (B2 180–250 words, C1 250–320 words).
- `reply`/`guess`/`dialog` at B2/C1 test nuance (register, tone, implied meaning), not vocabulary trivia. Distractors must be plausible and clearly wrong for a stated reason given in `hint`/`ok`.

## New step types
- read: `{t:'read',ctx,key:'r',label,title:'English title',passage:'English text; paragraphs separated by \n\n',gloss:[['word','Arabic meaning']] (0–6 harder words),qs:[{q:'English question',opts:[3–4 English options],a:0,why:'Arabic explanation quoting the text with [[...]]'}] (2–4)}`.
  Passage length: A2 60–100 words, B1 120–180, B2 200–280, C1 280–380.
- listen: `{t:'listen',ctx,key:'l',label,lines:[{who:'cast key',en:'line'}] (4–10 lines),qs:[same as read] (2–4)}` — audio first, the transcript appears after the questions.
- write: `{t:'write',ctx,key:'x',label,task:'Arabic instructions',prompt:'English task prompt',min:40,max:60,rubric:['English criterion'] (3–4),model:'model answer in English, within min–max words',checks:[['regex source tested on normalised text','Arabic tip shown if the regex does NOT match']] (2–4, e.g. uses a linker, uses past tense)}`.
  The engine counts words, runs `checks`, and (when available) asks Claude to grade with the rubric. Without Claude the learner compares with `model`.
- chat at B1+: `accept` regexes must be permissive (accept any reasonable answer containing the target structure, e.g. `\b(if i were you|you should|why don't you)\b`); stages 2–3; `reply` must not need a captured group.

All regex sources are tested against normalised text: lowercase, apostrophes as ', letters/digits/spaces only.

## Fluency and transfer (pilot template, from SOURCES-NOTES.md)
- rush: fluency round. `{t:'rush',ctx,label,sec:7,items:[{who,en,opts:[2 English replies],a:0}] (5–8),ok}`.
  Items use ONLY language from this or earlier episodes (familiar material, focus on meaning). Wrong option is clearly wrong in meaning, not a grammar trap. `sec` per item: A1/A2 7, B1 6, B2+ 5. The learner may replay once with 25% less time. No `key`: fluency is not scored for accuracy and never enters spaced review. Place it just before the final chat.
- Final chat = transfer: a NEW situation (not a replay of the episode scene), and one stage about the learner's own life (their street, their real plans).
- B1+ may end with a `write` modelled on TOEFL Write an Email: a short client/friend message + 3 bullet points. The engine fails a text mostly copied from `prompt`/`task` (4-word overlap ≥ 50%).
- New items per episode: 5–7 at most.

## Picture icons (Fluent 3D)
- `js/c-icons.js` (loaded after content, before app.js) replaces art keys with 3D icons from `img/ic/<key>.webp` (Microsoft Fluent Emoji 3D, MIT; flags from flag-icons, MIT; licences in `img/ic/LICENSE.txt`).
- Kept as flat SVG on purpose: clocks (`clock:*`, `k12:clock7`: the 3D hands are too small to read the time), `b1:badge`, `a2:table`, the three `a2:phone*` (they differ by colour and size), `k8:jump`, `k10:eraser`, `k13:eat`, `k13:ate`.
- New art: prefer a Fluent 3D icon. Add it to the build mapping, then to `c-icons.js`; write an SVG only when no icon fits.

## Methodology update (Dec 2026, adopted from the curriculum file's method)
- clarify ("ask for the missing detail"): `{t:'clarify',ctx,label,who:'cast key',en:'English message that is missing one detail',miss:'Arabic name of the missing detail',ask:'regex source: a question that asks for it',reply:'English answer the character gives',reply_ar:'Arabic gloss of reply',example:'model English question ending with ?',hint:'Arabic',ok:'Arabic'}`.
  The answer must be a question (ends with ? or starts with a question word) AND match `ask`. A statement gets «لا تفترض المعلومة…». `example` must match `ask`. Reviewable; place it before the speak step. At most one per episode.
- Spaced review is varied, not verbatim. The stage depends on the item's box:
  - box 0–1 → recall: reply/build/match become a typed answer with no options.
  - box 2 → medium: reply/guess/pick become audio-first (text hidden; showing it counts as helped).
  - box 3+ → transfer: reply/guess/type/build/clarify become a NEW situation generated by Claude (one call per session, validated). On failure or invalid output they fall back to recall.
  - Other types are shown as they are.
  - Intervals in days: `[1,1,3,7,21,60]`.
  - Recall judging: local match first, then Claude. With no verdict, the learner compares with the model. "Same" keeps the box and makes the item due tomorrow; it is not counted as correct.
- Writing rubric: Claude scores three dimensions 0–2: task completion, clarity and organisation, and language accuracy for the level. The engine passes only when task = 2 and total ≥ 5/6. If grading fails, the result is "not decided", and nothing is recorded.
- Skill profile: every first-attempt result is tagged r/l/s/w (see `skillOf` in app.js), and the last 20 are kept per skill (`P.sk`). Progress shows % per skill, or "not enough data" below 3 results.
- reply and guess steps have no `key`, so they never enter review. Add a `key` if one should.

## Grammar lessons (`js/c-gram-<lvl>.js`)
Each file pushes objects into `CONTENT.grammar.lessons`. Validate with `node tools/validate-grammar.js js/c-gram-*.js`.
- `id`: `g-<lvl>-NN`. `lvl`: A1–C1. `ar` and `en`: the titles.
- `intro`: Arabic, 2–3 sentences. `use`: an array of Arabic cases, with English inside `[[ ]]`.
- `form`: `{head:[...],rows:[[...]]}`.
  - The first cell of `head` is `''`.
  - The first cell of each row is an Arabic label. The other cells are English.
- `ex`: 4–6 examples `{en,ar}`. They are read aloud.
- `signals`: optional, English only.
- `mistakes`: `{bad,good,why}`. These are interference mistakes from Arabic.
- `tip`: optional.
- `quiz`: 8–20 items. The first 8 must be multiple-choice `{stem,opts,a,why}`; the stem is English, with a `___` blank or ending in `?`. A sitting draws 8 from the pool (at most 2 typed, typed last), so a retake is not the same paper.
  - Typed item: `{kind:'type',ar:'Arabic instruction or the Arabic sentence to express',stem:'optional English frame',answer:'Display answer.',good:[normalised],re?:[whole-sentence regex sources],hints?:[[regex,'Arabic hint']],why:'Arabic'}`.
  - There is exactly one correct answer.
  - Pass = 6/8.
  - Missed items enter spaced review as step type `gq`. The engine registers each lesson in `GEPS`; `EP(id)` looks up episodes and grammar lessons alike.
- Progress is stored in `P.gram[id]` = the best score out of 8.
- `EPGRAM` in js/app.js links an episode to one lesson (shown on the episode's done screen). No lesson is locked.

## Placement bank (js/c-placebank.js)
`CONTENT.tests.placementBank=[{lvl,skill,stem,opts[4],a,why,passage?,say?}]`. Together with `CONTENT.tests.placement.items` it forms the bank (at least 20 per level: grammar 8, vocab 6, listening 2, reading 4). `plDraw()` in app.js draws per level 2 grammar, 2 vocab, 1 reading, 1 listening (topped up from the level pool if a skill is short). Scoring: a level passes at ≥60%; one failed level is tolerated if the next two pass. Run `node tools/validate.js js/c-placebank.js`.

## Audit fixes (Dec 2026): new fields and one new step
All of these are OFF inside the six frozen episodes (`l6 l7 a2e5 a2e6 b1e2 b1e3`): the engine ignores them there, and their content must not be edited.
- **present** (new step, not scored, no `key`): shows the new language before it is tested. `{t:'present',ctx,title:'Arabic title',ex:[{en,ar,who?,art?}] (2–6),rule:'Arabic, one or two sentences',vs?:'Arabic–English contrast in one sentence'}`. If any example has `art`, it renders picture cards and `rule` is optional (kids). Place it first, or right before the first step that needs the form.
- **type**: optional `re:['regex source', …]`. Each is anchored by the engine (`^(?:…)$`) and tested on the normalised sentence, so it must describe the WHOLE sentence. An answer that matches `re` passes only if no pattern in `hints` fires, so put the target error in `hints`. Use `re` when many correct sentences exist; keep `good` for the few canonical ones. `answer` must not trip its own `hints`.
- **chat stage**: optional `bad:[['regex source','Arabic hint'], …]` (the target error; a match is rejected with that hint, even when `accept` matches) and `min:N` (minimum words for this stage; it replaces the level minimum of 4/5/6 words at B1/B2/C1, so a "you ask" stage can take a short question). `example` must not match a `bad` pattern. A third element `'soft'` (`['regex','hint','soft']`) marks an answer that is correct English but not the form being practised: the learner is asked to try again and nothing is counted against them. The same flag works in a `type` step's `hints`, where the first such answer costs no try. Optional `react:[['regex','English reply','Arabic translation'], …]` lets the character answer what the learner actually said; the first match replaces the stage's `reply`. `after` on the last stage is shown as the chat's closing coach line (not in the six frozen episodes).
- **speak**: `hide:true` plays the model but hides its text until the learner asks for it. `free:true` + `ask:'English question'` (spoken by `who`): the learner answers in their own words, `need` judges the transcript, and `model` is shown afterwards as a sample.
- **pair**: four trials instead of one (engine only; no content change).
- **Recap**: every adult episode opens with up to two `build`/`type` steps taken from the previous episode (engine only). `norecap:true` on an episode switches it off.
- **write** without AI: a text that repeats the same few words fails; the pass screen says the check covers length and required elements only, and shows `rubric` as a self-check list with the model open. `checks` should therefore test real elements of the task (a date, a reason, a past form), not single common words.
- **End tests** (`c-tests-levels.js`): the first 20 items are choice items and fix the skill mix; extra items form the pool a sitting draws from. Typed items `{kind:'type',skill,ar,stem?,answer,good,re?,hints?,why}` may only come after the first 20; a sitting uses at most `typed` of them (default 3). Answers are shown at the end, not after each item.
- **Placement**: a level that ends on 3 or 4 of 6 gets four more items before the 60% rule is applied.
- Regression cases: `tools/cases/<slice>.json` (see `tools/grade-tests.js`).

## Display order and journey fixes (31 Dec 2026)
- **`at` (any step, optional, never in a frozen episode):** a non-integer number that says where the step is SHOWN, between the array positions of its neighbours (`at:9.5` shows it after the step at index 9). A step without `at` is shown at its array index. **Never move or delete a step inside `steps`, and add new steps at the end of the array with an `at`:** review items (`lid:idx` in `P.items`) and the usage log (`step` events, field `i`) name a step by its array index. The `lq` (quit) event still carries the display position.
- **Recap:** shown only when the previous episode was finished on an earlier day (`P.done[id].d`, a `YYYY-MM-DD` date written at finish). A done record without `d` (saved before this change) still gets the recap.
- **build:** when `words` has more tiles than `answer` has words, the hint line says some words are extra (engine only).
- **type:** a lowercase `l` typed where the pronoun `I` belongs is still wrong; the feedback names the two letters (engine only).
- **chat stage `bad`:** a third element `'soft'` marks a sentence that is correct English but not the form practised; it gets the hint and is not counted as an error.
- **Placement result:** the button starts the first unfinished episode of the placed level; `#toList` opens the episode list.
- **Placement pool after the move of one item:** A2 grammar 7, B1 grammar 10 (the other cells are unchanged).
- `tools/order-tests.js` covers all of the above.

## Vocabulary section (`js/c-vocab-<lvl>.js`, 1 Jan 2027)

Each file pushes topics onto `CONTENT.vocab.topics`:

```js
{id:"v-a1-05",lvl:"A1",ar:"الأكل والشرب",en:"Food and drink",words:[
 {en:"water",ar:"ماء",ex:"Can I have some water, please?",exAr:"هل لي ببعض الماء من فضلك؟",art:"water"}, …]}
```

- `id`: `v-<lvl>-NN`. `lvl` must match it. Topics show in file order inside their level.
- `words`: 6 to 12 (the bank uses 10). The round needs at least 4 for its options.
- `en`: lowercase word or short phrase, unique across the whole bank. `ar`: Arabic only, distinct inside the topic (it is an answer option).
- `ex`: one English sentence of at most 9 words that contains the word (an ending of up to three letters is allowed: cooks, tourists). `exAr`: its translation.
- Optional: `art` (a key of `CONTENT.art`), `sw` (`#rrggbb`, for colour words; not together with `art`), `alt` (other accepted spellings).
- **Never reorder or delete a word of a published topic.** A review item is stored as `<topic id>:<position>`, so a moved word would hand a learner's review to another word. Add new words at the end; to retire a topic, leave it in place.
- Engine: a topic becomes a pseudo-episode in `VEPS` (section `vocab`) with one `vq` step per word. A round copies the steps and gives each a form in `vm`: `mean`, `hear` or `spell`. In review (`rvStep`) a word comes back as `spell`, and as `hear` on the medium stage when sound is available.
- Saved progress: `P.voc[id]` = best count of words known on the first try (integer, 0 to the topic's length). A topic is ticked from 80%.
- Check with `node tools/validate-vocab.js js/c-vocab-*.js`.

## Library (`js/c-lib-<lvl>.js`)
Extra graded reading and listening for one season. It is listed under the season's episodes, in content order, and the learner picks freely. A text is one sitting: it gives 10 points, feeds the reading/listening skill profile, and never enters spaced review.
```js
window.CONTENT=window.CONTENT||{};CONTENT.lib=CONTENT.lib||[];
CONTENT.lib.push({id:'lib-a2-01',lvl:'A2',title:'English title',ar:'Arabic one-line teaser',mins:3,
 step:{t:'read',ctx:'Arabic line that sets the scene',label:'Arabic label',title:'English title',passage:'…',gloss:[['word','معنى']],qs:[{q,opts,a,why}×3–4]}});
```
- `step` is a normal `read` or `listen` step (same fields and length ranges as in episodes, top of the range is fine) without `key`.
- Topics: everyday life the learner cares about (work, money, phones, food, travel, family, health, small stories with a twist). Not a retelling of an episode. Vocabulary: at most 4–6 words above the season's level, each in `gloss`.
- Questions: at least one about the main idea or purpose and one inference; none answerable by matching a word.
- Validate with `node tools/validate.js js/c-lib-a2.js`.
