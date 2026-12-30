# ixcSIP changelog

Current version: **1.0.2**

Each version lists what changed in plain words.

## 1.0.2 — 2026-12-30

Connect to IXC with a link

- Your phone provider can send you a setup link or a QR code. Open it, and ixcSIP connects to IXC without typing the IXC API URL and key.
- The app shows the server name and asks before it connects.
- A setup link works once. If it has expired or was already used, the app tells you to ask for a new one.
- Setup links work on Windows, Mac, Linux, iPhone, and Android.

## 1.0.1 — 2026-12-29

Clearer SIP accounts

- The built-in IP / domain account is gone. A new install starts with an empty account list. You can still call an IP address without an account.
- When you save an account, the app checks the login right away, even if your status is Offline.
- If the login is wrong, the form stays open with your details, so you can correct it. The account is saved and marked Wrong credentials.
- Adding an account on iPhone and Android no longer fails with "unknown account" and loses what you typed.
- The account list on the Calls tab shows the state of each account. Add account and Manage accounts are separate and have icons.
- On iPhone and Android, the app asks before it deletes an account.
- You can turn each account on or off, so some accounts stay online while others are off. The app remembers your choice.
- When your status is Offline, every account is shown in grey, including accounts with wrong credentials.
- The desktop, iPhone, and Android apps now share the same version number.

## 0.1.22 — 2026-12-29

iPhone status retry

- On iPhone, choosing Online, Away, or Busy registers the SIP account again.
- The status menu still works if registration failed or timed out.

## 0.1.21 — 2026-12-29

Android status bar clearance

- On Android, the ixcSIP header and the bottom tabs stay clear of the phone status bar and navigation bar.

## 0.1.20 — 2026-12-28

Android dial pad fit

- On a short Android screen, the dial pad shrinks so every key stays visible.
- The in-call screen keeps Hang up visible, and the in-call keypad uses the same fit.
- When the phone keyboard is open, the number field stays visible.
- Landscape in-call keeps the number, call state, timer, and Hang up on screen.

## 0.1.19 — 2026-12-28

Android privacy policy

- Android Settings includes a Privacy policy link.
- The privacy policy explains how ixcSIP stores call and account data on the phone.

## 0.1.18 — 2026-12-28

Android emulator app

- ixcSIP now runs on the Android emulator with the same dialer, accounts, contacts, history, and settings as the desktop phone.
- The Android app asks for the microphone so SIP calls can use sound.
- You can place an IP or domain call from the Android dialer, and an incoming call can be answered or declined.
- The Android app stays open at launch, including after you allow the microphone.
- The Android app can register a SIP account and place an outgoing call.
- If a call arrives while ixcSIP is in the background, Android shows a notification with Answer and Decline.
- The Android app runs on Android 6.0 and later, including 32-bit phones.
- The Android app waits for microphone permission before it opens the microphone.
- The Android app stays open if microphone permission has not been allowed yet.
- The Android launcher icon is the ixc logo, including the round icon.
- Dark skins no longer leave white bars at the top and bottom of the Android screen.
- History shows the call number and the account used for that call.
- Choosing TCP or TLS on a SIP account now uses that transport.
- Android Text size A- and A+ now change every label, field, and button.
- On a dark skin, filled account fields stay readable and the help button matches the screen.
- The Android call screen shows the name or number, the call state, and the timer.

## 0.1.17 — 2026-12-28

iPhone App Store version 1.0

- The iPhone app shows version 1.0 in Settings.
- On iPad, the app can rotate between portrait and landscape.

## 0.1.16 — 2026-12-26

iPhone stays open at launch

- The iPhone app stays open at launch instead of quitting.
- Allowing the microphone no longer closes the app.

## 0.1.15 — 2026-12-26

iPhone incoming call notification

- If a call arrives while ixcSIP is in the background, the iPhone shows a notification.
- You can answer or decline that call from the notification.

## 0.1.14 — 2026-12-26

iPhone earpiece and loudspeaker

- An iPhone call starts on the earpiece, with Speaker off.
- Speaker on plays the call on the loudspeaker. Speaker off returns the call to the earpiece.

## 0.1.13 — 2026-12-26

iPhone skins and form labels

- iPhone Settings lists the same skins as desktop, including Heatwave and Lilac Soda.
- Settings and account fields show a name, and a help button sits on the right of the same line.

## 0.1.12 — 2026-12-26

iPhone back navigation

- On iPhone, screens such as Accounts now use a back button on the top left.
- The back button shows the previous screen name, and Settings rows show a chevron.

## 0.1.11 — 2026-12-26

iPhone speaker button

- During a call on iPhone, Speaker turns call audio on or off.
- When Speaker is off, you do not hear the other person.

## 0.1.10 — 2026-12-26

Keypad tones and contact search

- Dial pad keys play a tone when you enter a number or send keypad tones during a call.
- Contacts search sits above the list, with space between the search field and the first contact.

## 0.1.9 — 2026-12-26

iPhone Simulator app

- ixcSIP now runs on the iPhone Simulator with the same dialer, accounts, contacts, history, and settings as the desktop phone.
- The iPhone app asks for the microphone and local network so SIP calls can use sound.
- You can place an IP or domain call from the iPhone dialer, and an incoming call can be answered or declined.
- The iPhone dialer and in-call keypad use square keys at the bottom of the screen, and Settings, Contacts, and History can scroll.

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
