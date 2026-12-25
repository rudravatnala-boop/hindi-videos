# Exam paper — shot list

Voice: Hindi, his script word for word. Caption: what appears on screen. Length 74.4 s at 24 fps.

| # | in | out | voice | on screen |
|---|---|---|---|---|
| 01 | 0.0 | 2.4 | Exam से एक रात पहले group में message आया: | Exam se ek raat pehle / group mein message aaya: |
| 02 | 2.4 | 4.6 | "भाई, paper leak हो गया!" | "Bhai, paper leak ho gaya!" |
| 03 | 4.6 | 6.8 | पूरी रात किसी को नींद नहीं आई। | Poori raat neend nahi aayi |
| 04 | 6.8 | 9.4 | पर सच क्या है? चलो paper zero से बनाते हैं। | Par sach kya hai? / Chalo paper zero se |
| 05 | 9.4 | 12.6 | एक copy में दस questions लिखो, | Ek copy mein das questions likho |
| 06 | 12.6 | 15.0 | और कल बच्चों को दे दो। | Aur kal bachchon ko de do |
| 07 | 15.0 | 17.0 | बन गया paper! | Ban gaya paper! |
| 08 | 17.0 | 19.6 | पर तुम्हारा दोस्त रात को वो copy देख गया। | Par dost ne raat ko / copy dekh gaya |
| 09 | 19.6 | 21.6 | — | Ek photo, aur poora paper bahar! |
| 10 | 21.6 | 24.8 | तो एक नहीं, कई teachers अलग-अलग paper बनाते हैं, | To ek nahi, kai teachers |
| 11 | 24.8 | 27.4 | और उनमें से सिर्फ़ एक select होता है। | Unme se sirf ek select hota hai |
| 12 | 27.4 | 29.4 | पर किसी ने question दो बार लिख दिया, | Ek question do baar! |
| 13 | 29.4 | 31.4 | और किसी ने syllabus से बाहर का पूछ लिया! | Aur syllabus se bahar! |
| 14 | 31.4 | 33.2 | तो एक moderator हर question check करता है। | To ek moderator check karta hai |
| 15 | 33.2 | 35.6 | Correct है? Syllabus में है? | Correct hai? / Syllabus mein hai? |
| 16 | 35.6 | 37.4 | Repeat तो नहीं? | Repeat to nahi? |
| 17 | 37.4 | 39.8 | अब printing। | Ab printing |
| 18 | 39.8 | 42.4 | Press में कोई photo खींच ले तो? | Press mein koi photo khainch le to? |
| 19 | 42.4 | 45.0 | इसलिए printing एक secure जगह होती है, जहाँ phone अंदर नहीं जाते, | Secure jagah, jahan / phone andar nahi jaate |
| 20 | 45.0 | 47.6 | और print होते ही packet seal हो जाता है। | Aur print hote hi / packet seal ho jata hai |
| 21 | 47.6 | 49.6 | पर रास्ते में किसी ने खोल लिया तो? | Par raaste mein khol liya to? |
| 22 | 49.6 | 52.0 | इसलिए seal पर number होता है, | Isliye seal par number hota hai |
| 23 | 52.0 | 54.2 | और packet एक locked room में रखा जाता है। | Aur packet locked room mein |
| 24 | 54.2 | 55.8 | खुला तो तुरंत पता चल जाएगा। | Khula to turant pata! |
| 25 | 55.8 | 58.6 | और centre पर, | Aur centre par, |
| 26 | 58.6 | 60.6 | seal बच्चों के सामने ही टूटती है। | Seal bachchon ke saamne / hi tootti hai |
| 27 | 60.6 | 63.0 | पर बच्चे आपस में देखकर लिख लें तो? | Par bachche aapas mein dekh lein to? |
| 28 | 63.0 | 65.6 | अब काम आती है तुम्हारी पहली problem: कई sets! | Tab kaam aate hain kai sets! |
| 29 | 65.6 | 67.8 | Side-by-side बैठे बच्चों को अलग-अलग set मिलते हैं। | Paas wale ka set alag! |
| 30 | 67.8 | 70.2 | जिसने secret बचाया था, वही अब copying भी रोकता है! | Jo secret bachaya, / wahi copying bhi roke! |
| 31 | 70.2 | 73.0 | और वो दोस्त? "ये तो sir ने पढ़ाया ही नहीं था!" | Aur wo dost? |
| 32 | 73.0 | 74.4 | — | — |

Storyboard: one image per moment listed in `at`, in `STORYBOARD.jpg`.


## Look (rebuilt to match `bonfire-to-heater`)

- **Lighting.** Every set sits in the same bright, contrasty range as the heater episode (exposure 1.26, bloom .36/1.0). Presets in `shots.js`: `night` (moon 3.0 + warm bedside lamp 3.8), `study` (key 1.55, lamp .85), `press` (room 4.5), `bank`, `hallL` (tube 2.2, sun 2.6), `vanL` (torch 7.5).
- **Palette.** Deep teal bedroom walls against the warm lamp, sage study walls, warm clay press, cool steel bank — the same warm-versus-cool split the heater uses for GARAM/THANDA.
- **Atmosphere.** `effects.js` gained `motes()` and `sparks()`; `world.js` wires dust motes into every set, warm light shafts (`flow()`) through the study window, the hall windows and the press lamps, and a spark fountain at the press roller. They animate only while their set is on screen.
- **Cast.** `person.js` now drapes a saree (pleated skirt on the hips + pallu over the shoulder) and a hair bun, so the women of the story read as women: the principal (green saree, glasses, grey hair), two of the three paper setters (teal and red sarees) and the invigilator (navy saree). The hall crowd wears school uniforms (off-white shirt, navy shorts) with varied skin tones.
- **Locations.** The hall's back wall is built around a real doorway that opens onto a courtyard: a paved path, an iron gate, palm trees, a rooftop tank, walkers in uniform, clouds, and a Devanagari signboard ("परीक्षा केंद्र / SARASWATI VIDYA MANDIR · CLASS X"). Shot 25 now opens on that establishing exterior and dollies through the door into the hall. The hall windows are painted with the same courtyard view, so every interior shot has daylight and depth behind it. The hall also gained a notice board, a water cooler and two more rows of students.
- **Graphics.** Headline cards (`big:`) at the story beats — ZERO, BAN GAYA PAPER!, PRESS, CENTRE, SET A ≠ SET B, A · B · C — plus contrast tags (`tags:`) and leader-line labels (`label:`) on props (CCTV, QR SEAL, STEEL TRUNK, REGISTER, STRONG ROOM, RED PEN). Cards and labels pop in on their own in `motion.js` unless a shot drives them.
