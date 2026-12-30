# ixcSIP specifications

Current version: **1.0.2**

ixcSIP Free is a SIP softphone from IXC. It is a phone app
for Windows, macOS, Linux, iPhone, and Android. It is not a SIP server and not a billing
system. You install it, add a SIP account or call by IP, and talk.

## Downloads

Version file: https://ixc.ua/ixcsip/VERSION

| Package | File | URL |
|---------|------|-----|
| Windows 64-bit installer | `ixcsip-free-windows-x64.exe` | https://ixc.ua/ixcsip/ixcsip-free-windows-x64.exe |
| macOS Apple Silicon installer | `ixcsip-free-macos-arm64.dmg` | https://ixc.ua/ixcsip/ixcsip-free-macos-arm64.dmg |
| macOS Apple Silicon app zip | `ixcsip-free-macos-arm64.zip` | https://ixc.ua/ixcsip/ixcsip-free-macos-arm64.zip |
| macOS Intel installer | `ixcsip-free-macos-x86_64.dmg` | https://ixc.ua/ixcsip/ixcsip-free-macos-x86_64.dmg |
| macOS Intel app zip | `ixcsip-free-macos-x86_64.zip` | https://ixc.ua/ixcsip/ixcsip-free-macos-x86_64.zip |
| Linux 64-bit tarball | `ixcsip-free-linux-x86_64.tar.gz` | https://ixc.ua/ixcsip/ixcsip-free-linux-x86_64.tar.gz |

Changelog: https://ixc.ua/ixcsip/changelog.md
Update manifest: https://ixc.ua/ixcsip/update.json

macOS builds are Apple Silicon (arm64) and Intel (x86_64).
Linux builds are x86_64. Windows builds are 64-bit.

## What this release is

| Item | Detail |
|------|--------|
| Product | ixcSIP Free desktop softphone |
| Version | 1.0.2 |
| Editions on the site | Free desktop packages |
| Paid edition | Separate product later; no paid installer is published |
| SIP stack | Standard SIP for desktop calling |
| User interface | Qt 6 phone window |
| Languages | English first |

## Calling and accounts

| Feature | What it means | Status |
|---------|---------------|--------|
| SIP accounts | Add, edit, and delete accounts. Register to a PBX or SIP server. The login is checked when you save, and an account with wrong credentials is marked. Each account can be turned on or off. | Available now |
| Direct calls | Call an IP address or SIP URI with no account. | Available now |
| Outgoing and incoming calls | Place a call, hear ringing, answer or decline an incoming call. | Available now |
| In-call screen | Shows the other party, Calling / Ringing / Connected, and a duration timer. | Available now |
| Hang up | Ends the live call and returns to the dialer. | Available now |
| Call history and statistics | Finished calls are listed. Counts and total duration are shown. | Available now |
| Contacts | Search contacts, with space between the search field and the list. Save a number from the dialer or history. | Available now |
| Hold, mute, transfer, DTMF keypad | Hold a call, mute it, transfer it, send keypad tones. Dial pad keys play a local tone. | Available now |
| Call recording | Record a call. The file is saved on this computer. | Available now |
| Hide caller ID on outgoing calls | Each SIP account can hide your number. Choose Anonymous or a Privacy request. The PBX must allow it. | Available now |
| Hide incoming caller ID | Settings can replace the caller number with your own text on incoming calls, the in-call screen, and the call log. | Available now |
| TLS and SRTP | Encrypted SIP and encrypted call audio. | Later |
| In-app update | The Update button installs a newer published build. | Available now |

Account fields include display name, username, domain, registrar, login name, proxy,
dial prefix, dial plan, hide caller ID, and transport. Default transport is UDP. TCP is available.
TLS transport is later work.

## Network

| Feature | What it means | Status |
|---------|---------------|--------|
| STUN | Helps the phone work behind a home or office router. On by default. | Available now |
| Public address in call setup | Call setup uses the public address, not a LAN address such as 192.168.x.x. | Available now |
| ICE | Optional extra NAT help. Off by default. | Available now |
| Keep-alive | Periodic ping so the router mapping stays open. | Later |

## Sound and codecs

Default codec order: Opus, G.722, PCMA, PCMU. You can turn codecs on or
off and change the order in Settings.

| Codec | Rate | Status |
|-------|------|--------|
| Opus | 48 kHz | Available now |
| G.722 | 16 kHz | Available now |
| PCMA (G.711 A-law) | 8 kHz | Available now |
| PCMU (G.711 µ-law) | 8 kHz | Available now |
| G.729 | 8 kHz | Later |
| GSM | 8 kHz | Available now |
| iLBC | 8 kHz | Available now |
| Speex | 8 / 16 / 32 kHz | Available now |
| L16 / LPCM | 8 / 16 / 44.1 kHz | Available now |
| G.723.1 | 8 kHz | Later |
| SILK | 8 / 12 / 16 / 24 kHz | Later |
| AMR | 8 kHz | Later |
| AMR-WB | 16 kHz | Later |
| telephone-event | 8 kHz | Available now |

| Feature | What it means | Status |
|---------|---------------|--------|
| Codec settings | Enable, disable, and reorder codecs. | Available now |
| Microphone and speaker | Live levels, gain, and device choice during a call and in Settings. | Available now |
| Ringtone and ringback | Incoming calls ring. Outgoing calls play ringback when the other side is ringing. | Available now |
| Video calls | H.264 and other video codecs. | Later |

## Screens

| Screen | What you do there | Status |
|--------|-------------------|--------|
| Dialer | Type a number, use the phone keypad, hear a key tone, start a call. The header status menu sets Online, Away, Busy, or Offline. On iPhone, Online, Away, and Busy register the SIP account again. | Available now |
| Incoming call | See who is calling, or the hidden caller ID text. Answer or decline. On iPhone, a background incoming call can show a notification. | Available now |
| In call | Mute, keypad, hold, transfer, record, speaker, hang up, timer, mic and speaker levels. On iPhone a call starts on the earpiece. Speaker on uses the loudspeaker. | Available now |
| Contacts, history, statistics | Search contacts, find people, redial, see call counts. | Available now |
| Accounts and settings | Accounts, hide caller ID, NAT, codecs, audio devices, skin, about. On iPhone, nested screens use a back button on the top left. | Available now |
| IXC API | If you use IXC, save the IXC API URL and key so IXC can send the phone setup and allow this computer's public IP address. | Available now |
| Setup link | Open a link or QR code from your phone provider, and the app connects to IXC. The app shows the server name and asks first. A link works once. | Available now |
| Skins | Light IXC Day, dark IXC Night, plus Heatwave and Lilac Soda. The same list is on desktop, iPhone, and Android. Switch without restart. | Available now |
| Text size | Make text larger or smaller. The size is remembered. | Available now |
| Logo | Clicking the ixc logo opens https://ixc.ua. | Available now |

The window is phone-shaped, about 380×720, and can be resized.

## Platforms

| Platform | Package | Status |
|----------|---------|--------|
| Windows 64-bit | `ixcsip-free-windows-x64.exe` | Available now |
| macOS Apple Silicon | `ixcsip-free-macos-arm64.dmg` and `.zip` | Available now |
| macOS Intel | `ixcsip-free-macos-x86_64.dmg` and `.zip` | Available now |
| Linux x86_64 | `ixcsip-free-linux-x86_64.tar.gz` | Available now |
| Desktop free MVP complete | Full free SIP feature set on desktop. | Later |
| iOS | iPhone and iPad app, with the same version number as desktop. Local Simulator and device builds are available. On iPad the app can rotate. | Available now |
| Android | Android phone app, with the same version number as desktop. Local emulator builds are available. | Later |
| Web phone | Browser calling. | Later |
| Chrome extension | Browser extension calling. | Later |

## Updates and signing

- The app reads `https://ixc.ua/ixcsip/VERSION` and `update.json`.
- If a newer version is published, the Update button downloads and installs it.
- Windows installers are Authenticode signed.
- macOS apps are Developer ID signed and notarized.
- The iPhone App Store build is signed for Apple Distribution.
- The update list is signed so the app can check it came from IXC.

## Not in this free desktop release

- Paid client-server features.
- Web phone, and Chrome extension.
- A SIP server, registrar, or billing server.

## Site files for this version

- https://ixc.ua/ixcsip/VERSION
- https://ixc.ua/ixcsip/specifications.md
- https://ixc.ua/ixcsip/changelog.md
- https://ixc.ua/ixcsip/update.json
- https://ixc.ua/ixcsip/update.json.sig
