# Europack Library — phone app

An Android (and, once there is a Mac with Xcode, iOS) shell around the
presentation library at **https://europackindia.com/ppt**. Everything you can do
in the browser — browse folders, search, view a deck, download a file or zip a
folder, and the admin actions if you are signed in — you do in the app, because
it is the same pages.

## Why a shell and not a copy of the site

The library is nothing without the server: it lists folders, mints the signed
links that expire after six hours, and runs LibreOffice to turn a PowerPoint
into a readable PDF. Bundling a copy of the site into the app would buy nothing
and would mean a new build every time something changes. The shell loads the
live site instead, so a change on the site is live in the app immediately — no
rebuild, no store update.

`www/index.html` is the only page the app actually ships. It hands over to the
live library at once, and is what you see when the phone has no connection.

## The one thing a plain shell gets wrong

Android's WebView renders no PDF and saves no file — it simply ignores anything
it cannot draw. In a naive wrapper, **View** and **Download** do nothing at all.

`android/app/src/main/java/com/europackindia/library/MainActivity.java` fixes
that. Anything the WebView refuses arrives there instead, and is sorted by what
the server said it was:

| What the server sends | Where it goes |
|---|---|
| A PDF, converted deck, image, video or audio to read | Chrome's own viewer, opened over the app and closed straight back into it |
| Anything marked `attachment` — a file or a zipped folder | Android's downloader: the Downloads folder, with a progress notification |

The site plays its part too: `client/src/app/ppt/view/page.tsx` looks for this
shell's user-agent mark (`EuropackLibraryApp`) and, inside the app, says
"Opened in the phone's viewer" rather than leaving "Opening…" on screen for ever.

## What you need installed

Nothing here is installed on this Mac yet — the project is scaffolded and the
code is written, but it has never been compiled or run.

- **Android:** [Android Studio](https://developer.android.com/studio) (brings
  the SDK and a JDK with it).
- **iOS:** Xcode from the App Store, then `sudo gem install cocoapods`, then
  `npx cap add ios` in this folder. Only then is there an iOS project at all.

## Building the Android app

```sh
cd app
npm install
npx cap sync android
npx cap open android      # opens the project in Android Studio
```

In Android Studio: **Run** to put it on a plugged-in phone or an emulator, or
**Build → Build Bundle(s) / APK(s) → Build APK(s)** for an APK you can send
round and sideload.

For an APK people can install, sign it: **Build → Generate Signed Bundle / APK**,
make a keystore once, and keep it somewhere safe — the same key has to sign
every later version or phones refuse the update.

## Pointing it somewhere else

To test against a laptop instead of the live site, change `LIBRARY` in
`www/index.html` and add the host to `allowNavigation` in
`capacitor.config.ts`, then `npx cap sync android`. A plain-HTTP host also
needs `android.allowMixedContent` and a cleartext exception.

## Notes

- App id `com.europackindia.library`, name "Europack Library" — change both in
  `capacitor.config.ts` and re-add the platform if they need to differ.
- The launcher icon is still Capacitor's default. Replace the `mipmap-*` folders
  under `android/app/src/main/res/` with the Europack mark.
- `typescript` is pinned to `^5.9` here on purpose: the Capacitor CLI cannot read
  `capacitor.config.ts` with TypeScript 7.
