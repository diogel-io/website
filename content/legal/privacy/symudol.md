---
title: Symudol Privacy Policy
description: How the Symudol apps for Android and iPhone handle your data, and what Diogel receives if you turn iPhone notifications on.
seo:
  description: "Symudol keeps your Nostr keys on your phone and sends Diogel nothing unless you turn iPhone notifications on. This policy explains what the app stores and sends, and your rights."
---

**Effective date:** January 2027

This policy covers **Symudol**, the Diogel Nostr signer app for Android and iPhone. The [diogel.io website policy](/privacy) covers the website.

In short, Symudol has no accounts, no analytics, no crash reporting, no advertising and no tracking. It sends nothing to Diogel, unless you turn on notifications about signing requests on an iPhone. They are off until you do. Your keys and settings stay on your phone. The app connects only to Nostr relays and the other services described below, and only when you use a feature that needs them.

## Who we are

Symudol is a product of **Threenine Consulting Limited**, a company registered in England and Wales with company number 05608093.

- **Postal address (registered office):** Limelight Accountancy Limited, 99 Wey Hill, Haslemere, Surrey, GU27 1HT, United Kingdom
- **Privacy contact:** [privacy@threenine.co.uk](mailto:privacy@threenine.co.uk)
- **ICO registration number:** ZA904076

## What Diogel collects

On Android, nothing. On an iPhone, nothing unless you turn on **Notify me about signing requests**, described next.

Symudol never sends us your private keys, your npub, the requests you approve or how you use the app.

### Notifications on iPhone

An iPhone stops Symudol soon after you leave it, so it can miss a signing request. If you turn notifications on, Diogel runs two services that tell your phone a request is waiting: a push service and a Nostr relay.

**The push service** keeps this for each connection made while notifications are on:

- **Your phone's push token**, an address Apple gives Symudol on your phone. We need it to send you a notification.
- **Two public keys**: the one Symudol made for that connection, and the connected app's. Neither is your npub.
- **When the connection was last refreshed.**

**The relay**, `relay.diogel.io`, carries the requests and answers for those connections. They are encrypted, so we can't read what you sign. It deletes each one after about 5 minutes.

Both services also see your phone's **IP address** while it is connected, and **when requests arrive**. We use the address to limit abuse. It is not stored or logged. The relay's own log holds the ids of requests and when they arrived, and old entries are overwritten.

We use this only to send you notifications, and never for advertising or tracking. One thing to know: your signed notes are public and carry a time, so someone who can see when your requests arrive could compare the two and guess which npub is yours. We don't do this.

**The notification itself** always has the same text. It says that a request is waiting, and never which app sent it or what it contains.

**Who else handles it.** Apple delivers the notification, so it receives the push token and the fixed message, under [Apple's privacy policy](https://www.apple.com/legal/privacy/). DigitalOcean hosts both services for us in London.

**How long we keep it.** We delete a connection's record when you revoke the connection, turn notifications off or wipe the vault. If your phone is offline at that moment, or you uninstall Symudol, we delete it within 30 days. Connections you made while notifications were on keep using our relay after you turn them off, until you revoke them.

**Our legal basis** under the UK and EU GDPR is your consent. You give it by turning notifications on, and you can withdraw it at any time by turning them off. Symudol works without them.

## What stays on your phone

Symudol keeps the following on your phone only:

- **Your private keys and identities**, in a vault encrypted with a key derived from your 6-digit PIN, and held in Android's secure storage or the iPhone's Keychain.
- **Your decisions for other apps**, such as the apps you trust or have connected, and the requests you chose to remember.
- **Your settings**, including the relays and media server you chose.
- **Biometric unlock**, if you turn it on. Your phone checks your fingerprint or face. Symudol never sees your biometric data; it only receives the phone's answer.

On Android, the app turns off cloud backup, so none of this is copied to Google's servers. It also keeps its screens out of screenshots, screen recordings and the recent-apps preview.

On an iPhone, the vault is marked to stay on that phone, so it isn't synced through iCloud or restored to another phone. Symudol covers its screen in the app switcher. iOS doesn't let an app block screenshots.

When you copy a private key, Symudol keeps it out of Android's clipboard previews, or off your other Apple devices, and clears an exported private key from the clipboard after a short time.

When you back up your vault, Symudol writes an encrypted backup file and hands it to your phone's share sheet. You choose where it goes, such as a file on your phone or another app. That destination's own privacy policy then applies to the file.

## What goes to services you choose

Some features need the internet. When you use them, Symudol connects directly from your phone to a service you choose, or to a default you can change. Diogel does not run these services and does not see this traffic. Each service receives your IP address, as any internet service does, and has its own privacy policy.

### Nostr relays

When you open, create or edit your Nostr profile, Symudol reads your profile (kind 0) and your relay list (NIP-65) from Nostr relays, and publishes them when you save a change. Unless you change them in **Settings → Profile relays and media server**, it uses `relay.damus.io`, `nos.lol` and `relay.primal.net`, and reads profiles from the indexer relays `purplepag.es`, `profiles.nostr1.com` and `relay.nos.social`.

What you publish to Nostr is **public**: anyone can read your public key, profile name, picture and other profile fields, and relays and other people may keep copies. We cannot remove them for you.

### Media server (Blossom)

When you choose a new profile picture or banner, Symudol uploads the image you picked to a Blossom media server, `blossom.primal.net` unless you choose another. The image becomes public at the address the server gives it. Symudol reads only the image you pick; it does not browse your photos.

### NIP-05 addresses

When you enter a NIP-05 address such as `name@example.com`, Symudol asks that domain for its `/.well-known/nostr.json` file to check that the address belongs to your public key. The domain receives the name you asked about.

### Apps you connect on an iPhone

On an iPhone, Symudol signs for other apps through Nostr relays (NIP-46), whether the app is on the same phone or not. When you connect an app, you see which relays the connection uses. They come from the app's code, or from your own relay list. Those relays see your IP address, the connection's public keys and when messages are sent. The messages are encrypted, so they can't read them. The app receives what you approve, and its privacy policy then applies. With notifications on, new connections also use Diogel's relay, as described above.

### Other Nostr apps on your Android phone

On Android, other apps on your phone can ask Symudol to share your public key, or to sign, encrypt or decrypt for them (NIP-55). Symudol shows you each request first, unless you remembered a decision for that app. Your private key never leaves Symudol. What you approve, such as a signed note, goes to the app that asked, and that app's privacy policy then applies.

## Permissions

- **Internet:** to reach the relays and services above.
- **Camera (iPhone):** to scan a QR code when you connect an app. The picture is not stored or sent.
- **Notifications (iPhone):** only if you turn on notifications about signing requests.
- **Face ID (iPhone):** only if you turn on biometric unlock.
- **Photos (iPhone):** to let you pick a profile picture or banner.

Symudol does not ask for your location, contacts or microphone, and on Android it does not ask for the camera.

## How long data is kept

Everything Symudol stores stays on your phone until you remove it. You can revoke the decisions you gave other apps, or wipe the whole vault, in **Settings**. On Android, uninstalling Symudol deletes everything it stored. On an iPhone, iOS can keep the encrypted vault in the Keychain after you uninstall. Symudol erases it if you install it again, but to be sure it is gone, wipe the vault before you uninstall. [What we keep for iPhone notifications](#notifications-on-iphone) is described above. A backup file you saved, and anything you published to Nostr, are not deleted by the app.

## Your rights

Under the UK GDPR, the EU GDPR, US state privacy laws and Canada's PIPEDA, you can ask us about personal data we hold about you. For Symudol, we hold none, unless you turned on iPhone notifications. Those records carry no name, email or npub, so we may not be able to tell which are yours, but you can delete them yourself by turning notifications off. You can email [privacy@threenine.co.uk](mailto:privacy@threenine.co.uk) with any question or request, and we will reply within one month. We delete your email once we have dealt with it.

For data held by a relay, a media server or a NIP-05 domain, contact the operator of that service.

You can complain to the UK **Information Commissioner's Office** ([ico.org.uk](https://ico.org.uk), 0303 123 1113), to the data protection authority where you live or work in the EU, or to the [Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca).

## Children

Symudol is meant for adults. It is not designed for children, and we do not knowingly collect personal information from anyone.

## Security

Symudol is designed so that your private keys never leave the app unencrypted. Its security policy and threat model are published in [the Symudol repository](https://github.com/diogel-io/symudol). To report a security problem, follow its security policy.

## Changes to this policy

We will update this page when the app's practices change, and we will revise the effective date at the top. If a future version of Symudol sends data anywhere new, or asks for a new permission, we will update this policy before that version is released.
