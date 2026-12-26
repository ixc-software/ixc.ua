# ixcSIP changelog

Current version: **0.1.7**

Each version lists what changed in plain words.

## 0.1.8 — 2026-12-26

Hide caller ID

- Each SIP account can hide your number on outgoing calls. You can send the call as Anonymous, or ask the server to hide the number.
- Settings can hide the caller number on incoming calls, the in-call screen, and the call log. You choose the text that replaces the number.

## 0.1.7 — 2026-12-26

IXC API connection in Settings

- Settings starts with IXC API URL and IXC API KEY. Each field has a short help note.
- If you use IXC, those details let IXC send the phone setup and allow this computer's public IP address.
- Connect appears when both fields are filled. The app saves them only if the IXC health check returns a valid JSON reply.
- You can delete the saved IXC API URL and key.

## 0.1.6 — 2026-12-25

Intel Mac installers published

- Intel Mac installers are published with the Apple Silicon, Windows, and Linux packages.
- The public specifications list both Mac downloads.

## 0.1.5 — 2026-12-25

Intel Mac support

- Mac installers are available for Apple Silicon and Intel Macs.
- The in-app update installs the Mac package that matches this computer.
- The changelog now describes each version in plain words.
- The public specifications and changelog stay free of private build details.

## 0.1.4 — 2026-12-25

Hold, transfer, keypad, and recording

- You can hold, resume, mute, and transfer a call.
- The in-call keypad sends tones, and you can choose how those tones are sent.
- You can record a call. The recording is saved on this computer.
- Account setup has more fields, including domain, login name, proxy, dial prefix, and dial plan. Each field has a short help note.
- The download page now includes the product specifications and a changelog.

## 0.1.3 — 2026-12-24

Steadier audio and Windows updates

- A call still works if the microphone or speaker is missing or was unplugged.
- When you edit an account, the password field shows that a password is already saved.
- Windows setup installs for your user, so a silent update can replace the app files.

## 0.1.2 — 2026-12-24

In-app updates and larger text

- The app checks ixc.ua for a newer version and can install the update.
- You can make the text larger or smaller, and the app remembers the size.
- The version number is shown under the ixcSIP name.
- The Mac installer window is easier to use.

## 0.1.1 — 2026-12-24

First public desktop installers

- Windows, Mac, and Linux installers were published on ixc.ua.
- Incoming calls ring in the app and can be answered or declined.
- The in-call screen shows the other person, the call state, and a timer.
- The Mac, Windows, and Linux packages are signed desktop builds.

## 0.1.0 — 2026-12-23

First working client

- The first ixcSIP Free desktop phone was built, with a dialer and SIP calling.
- You can add a SIP account, register to a server, and place a call.
- You can also call an IP address or domain with no SIP server.
