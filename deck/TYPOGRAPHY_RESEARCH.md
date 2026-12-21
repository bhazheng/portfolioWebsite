# Typography for the portfolio deck

**Selected typography:** Static **Google Sans Bold** for headings, **Google Sans Text** for body copy and labels, and JetBrains Mono for technical text. The current 16-page PDF has selectable text on every page and 21 link annotations. The `.fig` round-trip retained the visible copy, font styles, and images. FigCraft reported dropping some OpenType features. [Deck design notes](DESIGN.md) · [Google Sans desktop release](https://github.com/googlefonts/googlesans/releases/tag/v14.000)

## What Material 3 Expressive uses

Roboto is the default face in the Material 3 type scale. Expressive extends it with 15 emphasized styles alongside its 15 baseline styles, organized into display, headline, title, body, and label roles. Material also presents Roboto Flex as a separate variable family for editorial expression. The deck can follow Material guidance with its existing sans by emphasizing the cover title, each project’s main result, and a small number of key metrics. Material’s applying-type guidance allows expressive type in display and headline roles and recommends readable faces for sustained body copy. [Material typefaces](https://m3.material.io/styles/typography/fonts) · [Expressive type scale](https://m3.material.io/styles/typography/overview/) · [Applying type](https://m3.material.io/styles/typography/applying-type)

Google Sans Flex expresses Google’s brand in its products and has axes for weight, width, optical size, slant, grade, and roundedness. The portfolio website uses it for headings and body text. Google also publishes **Google Sans** and **Google Sans Text** as static desktop faces, with the latter designed at a smaller optical size. The static Google Sans faces offer a way to echo the site’s visual character in the deck. [Google Design on Google Sans Flex](https://design.google/library/google-sans-flex-font) · [Google Sans source and releases](https://github.com/googlefonts/googlesans) · [Website typography](../src/styles/main.css)

## Options for the deck

| Direction | Apply it to the deck | Primary source |
| --- | --- | --- |
| **Static Inter + JetBrains Mono** | Inter Bold or SemiBold for headings and Inter Regular for body copy. JetBrains Mono for URLs, code, and short technical labels. This was the verified baseline for the trial. | [Inter static styles](https://rsms.me/inter/download/) · [JetBrains Mono](https://www.jetbrains.com/lp/mono/) |
| **Static Roboto** | Use Bold for display, Medium or Bold for subheads, and Regular for paragraphs if matching Material’s default face is the priority. Google’s original Roboto release offers desktop builds. | [Material typefaces](https://m3.material.io/styles/typography/fonts) · [Google’s Roboto releases](https://github.com/googlefonts/roboto-2/releases) |
| **Static Google Sans + Google Sans Text** | Use Google Sans Bold for the cover and case-study headlines. Use Google Sans Text Regular for methods and reflections. The sample held the cover on one line and fit the same technical copy. | [Google Sans build and optical-size notes](https://github.com/googlefonts/googlesans) |
| **Google Sans Flex** | Consider it for the native master if tuned roundedness or optical sizing is central to the direction. Check the chosen face and settings in both exports before making it the submission face. | [Google Design on Google Sans Flex](https://design.google/library/google-sans-flex-font) |
| **Instrument Serif + Inter** | Use Instrument Serif on the cover title for an editorial book-cover treatment. Keep Inter for the body, charts, labels, and technical headings. Instrument’s static display face supports English and Indonesian. | [Instrument Serif source](https://github.com/Instrument/instrument-serif) · [Google Fonts metadata](https://github.com/google/fonts/blob/main/ofl/instrumentserif/METADATA.pb) |

## Trial on the actual deck

I tested the cover and IndoBERT technical slide in temporary FigCraft documents, using the existing type sizes and copy. The Google Sans test used the official v14.000 static desktop TTFs loaded for the test session. All three designs fit at their existing scale. [Google Sans v14.000](https://github.com/googlefonts/googlesans/releases/tag/v14.000)

| Sample | FigCraft PDF result |
| --- | --- |
| Static Inter | Embedded regular, semibold, and bold faces with selectable text on both sample pages. |
| Static Google Sans and Google Sans Text | Embedded Google Sans Bold and Google Sans Text Regular and Bold. The cover title and technical copy were selectable. |
| Google Sans Flex with tuned optical size | Embedded some regular text on the technical slide. The cover lettering was outlined in the sample PDF and yielded no extractable text. |

Google Sans Text used four lines for the class-balance paragraph where Inter used five in the trial. The full Google Sans deck has since been verified in PDF and reopened as `.fig` in FigCraft. Figma supports variable fonts and notes that matching font versions and styles helps collaborators avoid missing fonts and different wrapping. The cover outlining in the Google Sans Flex trial came from the FigCraft PDF export. [Figma variable fonts](https://help.figma.com/hc/en-us/articles/5579502031511-Use-variable-fonts) · [Figma text and font availability](https://help.figma.com/hc/en-us/articles/360039956434-Guide-to-text-in-Figma-Design)
