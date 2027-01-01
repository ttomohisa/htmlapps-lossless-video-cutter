# APP_SPEC — Lossless Video Cutter

## Goal

Provide a Browser Kitty single-HTML tool that cuts a video locally without decoding or re-encoding it. The output keeps the compressed video/audio packets unchanged and therefore avoids generation loss.

## Supported containers

- MP4 / M4V input → MP4 output
- MOV input → MOV output
- MKV input → MKV output
- WebM input → WebM output

The app intentionally keeps the source container instead of acting as a general container converter.

## Core behavior

The app embeds the `lossless-video-cutter` profile from `ttomohisa/htmlapps-ffmpeg-wasm-builder` v1.10.8. The runner uses FFmpeg/libavformat stream copy. It does not decode, encode, scale, resample, or filter media.

The selected browser `File` is mounted read-only through Emscripten WORKERFS. This avoids first copying the whole input into MEMFS. The output is still written to MEMFS, so very large output ranges can still require substantial browser memory.

## Keyframe rule

Inter-frame video cannot always start cleanly at an arbitrary requested timestamp. The runner aligns the actual start to the nearest decodable video keyframe at or before the requested start and reports both values. The UI must never imply frame-accurate arbitrary cutting. Before processing it explains the keyframe behavior; after processing it visualizes the actual start with a K marker and a precise alignment delta.

## UX

1. Select or drop a supported video.
2. Preview it when the browser supports the source codec/container.
3. Set start/end with the S/E handles, scrub the current-position marker anywhere on the timeline, use manual time fields, or use the preview's current position. The source video intentionally has no native seek bar.
4. Choose whether to keep audio.
5. Run the lossless cut.
6. Show a K marker on the source timeline plus requested start, actual keyframe-aligned start, backward alignment delta, selected duration, output size, and result preview.
7. Download or share the result.

If browser metadata cannot be read, manual time entry remains available and an empty end value means "to the end of the file".

## Privacy and network boundary

The generated app has no runtime network access. CSP requires `connect-src 'none'`. FFmpeg JavaScript and WebAssembly are embedded during the repository build, not downloaded by the end user's browser.

## Licensing

The application source is MIT. The generated standalone HTML includes an FFmpeg WebAssembly core from the Builder's non-GPL lossless cutter profile, distributed under LGPL-2.1-or-later. The build manifest records the exact Builder release and corresponding-source archive.


## Timeline interaction

- The S/E handles define the cut range.
- Seeking is playhead-only: background taps/drags do not move playback.
- With the playhead focused, unmodified I/O keys set start/end from the current preview position only while idle and preview metadata/time are usable. Repeated and composing key events are ignored.
- Use current buttons share the same preview guard. Rejected or unchanged ranges preserve the saved output; manual entry and Reset range remain available for unpreviewable sources.
- A lightweight local thumbnail filmstrip may be generated from the selected source for editor-like context.


## UI refinements

- The save filename is editable beside the result Save action after cutting, with the extension normalized to the selected output container.
- Choosing another video from the result asks for confirmation first. Cancelling the system file picker keeps the current video intact.
- On mobile, **ファイルから選択 / Choose from files** is available only before a video is loaded. Keep the system file browser available when the media picker omits a video. Both inputs reject empty files and unsupported extensions. Disable both while cutting.
- Use the active language for the accessible names of the Help close button, timeline group, start and end sliders, playhead and mobile navigation.
- Replacing the source resets the S/E handles, playhead, filmstrip, and keyframe marker before metadata for the new source is applied.
- On phones, use a fixed bottom action bar modeled on Browser Kitty's Document Scanner: Video / Range / Cut / Save. Save stays disabled until a cut succeeds.
- Save, Share, and source-change actions use icons as well as text where space allows.

## Header normalization (1.0.1)

- The language button shows EN in Japanese and JA in English. Its title and accessible name describe the destination in the current UI language.
- Keep the localized Help title and accessible name. Show the release version in About this app and in the desktop footer.

## Icon refresh (1.0.2)

- The header and embedded favicon use the supplied artwork from `assets/favicon.svg`, preserving its original `0 0 64 64` viewBox.
- The header keeps its existing responsive icon slot; readable and self-extract releases inherit the same embedded favicon.

## Modal page scrolling (1.0.4)

- Opening Help, source-replacement confirmation, or full-range confirmation locks background page scrolling until the last native modal closes.
- Preserve the bounded Help dialog, sticky close header, native focus management and existing confirmation actions.
- The local-processing badge uses the shared decorative shield; app artwork and truthful offline behavior remain unchanged.

## Shared local-processing wording

The Japanese label 完全ローカル処理 uses the English text Fully local processing. Preserve the existing responsive visibility, functional bottom controls, and Help behavior. Detailed privacy/network explanations are unchanged.

## Header visibility

Restore the round bottom dot in the Help question-mark icon without changing layout or controls. Verify Japanese and English at 320px, 360px, 390px and desktop widths.

## 1.0.6 corrective work (release-gated)

- The result's saved duration is sourced from the completed file's browser media metadata when available. Before or without usable metadata, any duration is marked as approximate and uses the **actual** (keyframe-aligned) start.
- Avoid redundant copies when transferring the newly decoded WASM bytes and a whole MEMFS readFile output ArrayBuffer. This reduces peak usage but does not make the output streamable.
- The app pins released Builder v1.10.8 and embeds its verified no-reencode runner. Its browser smoke covers reordered B frames, trailing AAC packets, two audio tracks, a compatible mov_text subtitle and full audio removal. Other video tracks, chapters, attachments and data streams are not preserved; unsupported container/codec combinations may fail.

## Offline application information

- Keep the app title, language switch and Help in the header. Use the desktop footer for the version, the app license and the configured GitHub link. At 820 CSS pixels or less hide the informational footer, preserving controls and operational notices.
- Finish Help with a collapsed **アプリ情報 / About this app** section. Show the same release version, a UTC build timestamp and the original license. Keep the source address readable offline. A repository link opens only at the user's request.
- Copy only the public app name, version, build time, variant and source revision when available. If clipboard access fails, offer the same text for manual copying. Never read the clipboard or include file paths or user input in this operation.
- Test both languages with a keyboard, a narrow viewport and a clean offline browser. Verify the last line of the license is reachable, Escape closes Help and keyboard focus returns to the trigger.
- Keep `src/app-info.json` aligned with `LICENSE`, the repository configuration and the actual distributed components. The builder reads these files locally through `scripts/expand-app-info.ps1`. Review the original attribution, license, notice, applicable source and distribution terms before changing a component or its recorded digest. Bundled text hashes use UTF-8 without BOM, trimmed and with LF line endings.

## v1.0.7 — Interaction requirements

Keep edits when an empty video is selected. Improve mobile navigation contrast and translate the end time placeholder. Preserve an active time edit when video metadata arrives.

## v1.0.8 — Interaction requirements

Heading levels now follow the structure of the workspace for easier navigation.
