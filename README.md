# Phona · فونا

Open `index.html` in a browser to run the app. No build step or server is needed.

`phona_single_file.html` is the same app as one file (backup). `original_ver_1.html` is your original upload.

## Where things live

### Styles (`css/`)
They load in the order listed in `index.html`. Later files win when two rules clash.

| File | What it styles |
|---|---|
| `base.css` | Reset, colour tokens (porcelain, College blue, Kids pink/baby blue), fonts, buttons |
| `layout.css` | Phone frame, theme backgrounds, Kids cloud blur, scroll area |
| `topbar.css` | Top bar: brand, EN/AR pill, College/Kids toggle, bell |
| `splash.css` | App icon launch and loading animation |
| `auth.css` | Sign-in screen with the blue word scroll |
| `chooser.css` | College / Kids tree chooser |
| `kids-age.css` | Kids exact age picker (3–16) |
| `workspace.css` | Inside a path: streak bar, dialect row, Kids banner, dictionary word cards |
| `pronunciation.css` | Pronunciation lab, minimal pairs, slang clips |
| `passages.css` | Listening and writing passages |
| `spelling.css` | Kids 3–10 letter builder |
| `bottom-nav.css` | Bottom tab bar |
| `sheets.css` | Pop-ups: word sheet, streak, IPA guide, lock-screen notification, toast |

To change a colour everywhere, edit the tokens at the top of `base.css` (for example `--porcelain`, `--landing-blue`, `--kids-pink`).

### Content you will edit most (`js/data/`)
| File | What it holds |
|---|---|
| `words.js` | Every word: Arabic, IPA, example sentence, quiz |
| `passages.js` | Passages for College, Kids 3–10 and Kids 10–16 |
| `pronunciation.js` | US/UK differences, minimal pairs, IPA guide |
| `i18n.js` | All interface text in English and Arabic |
| `age-profiles.js` | Kids text and banners for each age |
| `mascots.js` | Points to the mascot pictures in `assets/` |

### App logic (`js/`)
| Folder | What it does |
|---|---|
| `core/` | State and saving (`state.js`), streak and per-path progress (`progress.js`), voices (`audio.js`), helpers and icons (`utils.js`) |
| `screens/` | Launch animation, sign-in, chooser, age picker, top bar |
| `tabs/` | Dictionary, Pronunciation, Passages, Quiz, and the streak header above them |
| `ui/` | Bottom nav, pop-ups, the main `render()`, and all tap handling (`events.js`) |
| `main.js` | Starts the app. It must stay the last script in `index.html` |

The scripts are plain files that share names with each other, so keep the order in `index.html`. A file can only use data from files listed above it at load time.
