# Lucky Exchange bot

The bot supports English, German and French. It uses the Telegram language on first contact and remembers the user's choice from /language.

12 ready-to-use welcome messages in all three languages are in [creative/welcome-messages.md](creative/welcome-messages.md). Set WELCOME_VARIANT to 1–12 to choose the /start message. The mini-app and manager buttons are localized.

## Manager workflow

In the configured manager chat use /aml ID review to start a manual review, then /aml ID approved or /aml ID rejected. A reviewed request can be returned to pending. /status ID 2 requires an approved AML status. Use /status ID 0 for under review, 1 for more information, 2 for processed and 3 for cancelled.

Only the configured private manager or administrators of the configured group can change statuses. Changes record the actor and timestamp. No automated identity, sanctions or blockchain screening is integrated. Use an approved secure channel for any required documents.
