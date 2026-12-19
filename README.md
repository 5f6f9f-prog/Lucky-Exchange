# Lucky Exchange

Telegram bot and responsive mini app for currency estimates and requests to a manager. English, German and French are available in the interface and bot. The app defaults to EUR → USDT.

## Run

Node.js 22 or newer is required.

```bash
cp .env.example .env
npm start
npm test
```

The app listens on the configured HOST and PORT. For Telegram, set BOT_TOKEN, MANAGER_CHAT_ID and the HTTPS MINI_APP_URL. A private manager must start the bot first. A group manager must be a group administrator to change request and AML statuses.

```bash
npm run configure
```

The configuration script updates Telegram descriptions, commands and the menu button in English, German and French. Railway runs it as a pre-deploy command. The bot offers /help and /support, request status via /orders, document links via /offer and /privacy, and language selection via /language. Long legal documents are sent in numbered parts. Set WELCOME_VARIANT to 1–12 to select a welcome message. All variants are in [creative/welcome-messages.md](creative/welcome-messages.md).

## Requests and AML

A user selects a pair, reviews the estimate, network and address, and accepts the terms and acknowledges the privacy policy. The manager receives a request. The initial AML state is pending. In the manager chat use /aml ID review, followed by /aml ID approved or /aml ID rejected after the actual review. The processed status requires AML approval. The audit history records the actor and time.

The app does not perform automated identity, sanctions, transaction or blockchain screening. Do not collect identity documents, seed phrases or card details in Telegram chat. Establish a secure review process, access controls, retention rules and an appropriate legal basis before operating an exchange.

## Rates and payments

PRICE_MODE=static uses fixed illustrative rates and model charts. PRICE_MODE=coingecko requests market data; COINGECKO_DEMO_KEY may be set if required by the provider. Rates are indicative and require manager confirmation. The app does not accept payments, hold funds or execute transfers.

## Documents and deployment

The translated terms and privacy texts are templates. Set OPERATOR_NAME, OPERATOR_EMAIL and OPERATOR_JURISDICTION and have qualified counsel review them for the countries served. Update DOC_VERSION when changing the documents.

Use a persistent volume and set DATA_DIR to its absolute mount path. Keep secrets in Railway variables. JSON storage supports one process only. Production operation needs a transactional database, backups, monitoring, security review and an appropriate compliance programme.

## Files

- public — interface and translations
- server.mjs — API and Telegram bot
- domain.mjs — estimates, request transitions and AML review state
- locale.mjs — bot localization
- legal — translated documents
- creative — avatar, visual assets and welcome messages
- scripts/build-preview.mjs — offline preview generator


## Campaign artwork

The exchange desk uses the Orbit hero artwork. Twelve original campaign scenes and editable copy are in creative/art and creative/poster-copy.json. Render 36 localized 1080 × 1350 JPEGs with Pillow:

```bash
python3 scripts/render-posters.py /path/to/exports
```

The Inter fonts and their OFL license are included in creative/fonts. The artwork prompts are in creative/art-prompts.json. The posters use indicative-rate language and describe manual review.
