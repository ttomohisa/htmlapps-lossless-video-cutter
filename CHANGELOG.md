# Changelog

## Unreleased

- Show the mobile file picker only until a video is loaded. Ignore late selections and lock both pickers while cutting.
- Translate the Help close button, cut range, start and end sliders, and mobile navigation for screen readers.
- Build once per pull request and run Chromium checks with the embedded FFmpeg core before deploying Pages from main.

## 1.0.8 - 2026-12-27

- Heading levels now follow the structure of the workspace for easier navigation.

## 1.0.7 - 2026-12-26

- Keep edits when an empty video is selected. Improve mobile navigation contrast and translate the end time placeholder. Preserve an active time edit when video metadata arrives.
- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.
- Embed the license texts and notices from the pinned FFmpeg distribution alongside the existing source information.

## 1.0.6 - 2026-11-14

- Display the saved video's duration from its metadata when playable; use an explicitly approximate estimate otherwise, including the adjusted keyframe start.
- Transfer the existing WASM and complete MEMFS output buffers without unnecessary ArrayBuffer copies.
- Pin and embed FFmpeg WASM Builder v1.10.8 with verified release SHA-256, preserving compatible multiple audio tracks and subtitles.
- Add duration and transfer regression tests.
- Fix trailing B-frame reference and AAC packet loss at the requested end through the v1.10.8 stream-copy runner. The actual end can be slightly later when reference frames are required.
- Simplify the header Help control to its accessible question-mark icon, remove the tinted overlay from the video drop zone, and shorten Japanese and English introduction text.
- Remove a duplicate keyboard tab stop on the transparent video file picker; the native input now provides the visible focus outline.
- Extend real Chromium desktop/mobile regression checks to cover these UI changes, silent repeat exports and recovery after damaged input.
- Automatically create a versioned GitHub Release and annotated tag after the version is merged to main, with pre-release build checks, a checksum-verified download ZIP, and safe retries.

## 1.0.5 - 2026-10-27

- Restore the round bottom dot in the Help question-mark icon without changing layout or controls.

## 1.0.4 - 2026-10-10

- Clarify Japanese and English help by removing internal layout, implementation, and audit commentary while preserving usage guidance and cautions.
- Keep the background page stationary while Help or either native confirmation dialog is open; scrolling resumes automatically when the last modal closes.
- Use the shared decorative shield for the local-processing badge while preserving the app artwork.
- Add modal scroll-lock and badge regression checks across source and both standalone variants.

## 1.0.3 - 2026-10-09

- Add an English catalog screenshot captured from the app with a synthetic video and reference it from the English README. Preserve app behavior and the supplied icon.

## 1.0.2 - 2026-10-09

- Refresh the app header and embedded favicon with the supplied artwork; keep the SVG asset and generated standalone releases synchronized.

## 1.0.1 - 2026-10-07

- Normalize the header language switch to EN / JA with localized destination tooltips and accessible names.
- Keep Help labels localized and synchronize the three-part app version without changing local-processing behavior.
- Add focused-playhead I/O shortcuts to mark the start/end without changing existing seek keys.
- Guard both Use current buttons and shortcuts against missing, stale, or failed preview metadata and invalid current times; preserve existing results for rejected or unchanged ranges.
- Add Japanese/English shortcut descriptions and distinct accessible labels for current-position controls.
- Keep source, range, and audio controls locked while cutting; cancellation settles its owned Worker request and late callbacks cannot affect retries.
- Clear running progress after failures and restore editing controls for retry.
- Validate bounded ranges before changing state: reject sub-10ms selections and preserve a valid result after rejected or unchanged edits.
- Confirm every source replacement path, including Change, file input, and drop, without losing work when selection is cancelled.
- Add Japanese/English Reset range to restore the whole source while keeping audio and filename choices.
- Add deterministic lifecycle, range, replacement, and standalone parity regression tests.
- Fix rotated 90°/270° portrait-video previews being vertically oversized and clipped inside the fixed preview frame.
- Keep the cut-result preview constrained correctly for rotated portrait videos.
- Refresh desktop and mobile screenshots in `assets/`.
- Confirm before cutting an unchanged full-video range.
- Add a second mobile Cut button at the bottom of the range editor.

## 1.0.0

- Collapsed the start-position/keyframe details by default and renamed the visible summary to a less technical label.
- Moved the editable save filename beside the result Save action, with automatic output-extension normalization.
- Added confirmation before switching from a finished result to another video, without discarding the current video if the system file picker is cancelled.
- Reset S/E handles, playhead, and filmstrip immediately when a newly selected video replaces the current source.
- Expanded the Document Scanner-style mobile bottom action bar to Video / Range / Cut / Save; Save is enabled only after a successful cut.
- Added an icon to the Share action.
- Simplified the primary action label to **Cut / 切り出す** and removed the empty mobile dock row left behind by the fixed bottom action button.
- Tightened playhead dragging so hover/proximity can never scrub: movement is accepted only during an active primary-button drag, with global pointer-up cleanup.
- Reworked thumbnail extraction around a dedicated hidden probe video with decoded-frame waits and visible loading/failure states.
- Consolidated the desktop editor into one focused column and moved range summary, audio removal, and the primary action into an editor dock below the timeline.
- Refined the editor timeline with a local thumbnail filmstrip and playhead-only scrubbing, so touching the rail no longer jumps the current position.
- Initial Browser Kitty release.
- Added lossless stream-copy cutting for MP4, MOV, MKV, and WebM.
- Uses FFmpeg WASM Builder v1.1.0 `lossless-video-cutter` profile.
- Uses WORKERFS so the selected input `File`/`Blob` is not copied wholesale into MEMFS before processing.
- Added keyframe-aligned start reporting, native preview, dual-handle timeline, manual time entry, optional audio removal, progress/cancel, download/share, Japanese/English UI, and offline single-HTML packaging.
- Refined the timeline with a draggable current-position playhead, larger touch handles, selection duration, and an actual-start K marker after processing.
- Removed the source video's duplicate native seek bar and centralized seeking on the timeline, while keeping a compact play/pause control.
- Added a dedicated keyframe alignment result card showing requested start, actual start, and the exact backward shift.
- Refined the file controls with clearer icons and replaced the ambiguous large-file plus icon with a streaming-file symbol.
- Start/end time fields now initialize from the detected media duration and stay synchronized with timeline handles.
- Moved S/E markers above the handles so they remain visible while dragging, including on mobile.
- Standardized the visible product name as **Lossless Video Cutter** in both Japanese and English UI.
- Added pinned GitHub Release fetching with SHA-256 verification and corresponding-source metadata.
