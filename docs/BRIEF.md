# Brief: private car service website

## Goal

A visitor (usually on a phone, from a shared link or a card in the car)
understands in seconds what kind of ride this is, likes the driver's tone,
and books by phone or LINE. Booking is the only call to action.

It is one driver with a car taking private bookings. Do not add a fleet, car
models, rental terms or a booking engine.

## Source

The owner has a printed poster: cream, watercolour olive branches in the
corners, copper-brown serif headlines, thin rules, line icons in pale
circles, rounded white cards. The voice is warm and self-deprecating; the
quote is its most memorable part.

## Copy (use as written)

- Headline: 專屬你的乘車旅程
- Sub-headline: 貼心服務・舒適安心
- Services:
  - 音樂隨心：可播放音樂大小聲或點歌
  - 冷氣舒適：冷氣太冷、太熱都可調整
  - 貼心準備：備水提供、車上整潔
  - 溫柔陪伴：不打擾，陪你輕鬆看風景
- Quote: 司機沉默不是嚴肅，臭臉是原廠瑕疵，不打擾是我的溫柔，也可以一起笑說人生。
- Invitation: 歡迎私人預約，讓每一段旅程，都剛剛好
- Phone label: 萬年不改的電話
- LINE: 掃描 QR Code 加入 LINE，預約專屬旅程！
- Closing: 貴賓您好，歡迎搭乘，期待為您服務

Short interface text (navigation, buttons, alt text) may be added. Do not
invent facts: no prices, service areas, ratings, reviews, years of
experience, licences or company names.

## Mock data (exactly these)

- Brand: 品牌名稱
- Driver: 司機姓名
- Phone: 09XX-XXX-XXX (no `tel:` link while it is a mock)
- QR code: `../assets/mock-line-qr.svg`, with a visible 示意圖 label. Keep
  its quiet zone and contrast.

## Content

Hero, four services, quote, invitation, contact, closing, in whatever order
suits the style. Nobody can scan a QR code shown on their own phone, so
contact also needs a LINE button, labelled 示意 and leading nowhere.

## The three styles

They must look like three different designers made them, not one layout in
three colour schemes: layout, type and signature element all differ.

- **A 晨葉** (`a/`): the poster grown into a website. Cream paper, olive
  leaves, copper Ming/serif type, generous space, vertical Chinese headline.
  Signature: a botanical illustration drawn in SVG.
- **B 夜行** (`b/`): a quiet late ride home. Deep green night, warm street
  and cabin light, light sans type, restrained and premium. Signature: a
  night road scene in SVG/CSS with calm motion.
- **C 剛剛好** (`c/`): the driver's humour up front. Sky blue, road-sign
  blue and bright yellow, chunky sign lettering. Signature: a grumpy-faced
  car that smiles when the visitor presses 想聊聊天, plus playful music and
  air-conditioning controls.

## Technical requirements

- Per style: `index.html`, `style.css`, optional `script.js`, `NOTES.md`.
- Google Fonts is the only allowed external request, with a local Chinese
  fallback. No stock photos or hotlinks; draw in SVG/CSS.
- Responsive from 360px; contrast WCAG AA; visible focus; semantic
  landmarks; `prefers-reduced-motion` respected; readable without
  JavaScript.
- `lang="zh-Hant-TW"`, title, meta description, and
  `<meta name="robots" content="noindex">`.
- A small link back to the overview: `../`.

`NOTES.md`: under 30 lines, Traditional Chinese: the idea, colours and
typefaces, who it suits, its weakest point, and one thing you would change
in this brief.
