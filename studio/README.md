# Horror Motion Studio — Simple Edition
This is a simplified horror-themed viewer and exporter. The creator supplies their **own story and narration**; the scenes are prepared externally and imported as a JSON project. The studio does not write stories or automatically create photorealistic assets.

## Three actions
1. Import the scene project JSON prepared for your story.
2. Upload your ElevenLabs MP3 (or several chapter files in filename order).
3. Preview, then export WebM or MP4 if your browser supports H.264/AAC MediaRecorder.

Horror background drone and scene-specific synthesized cues are enabled by default. Turn them off with one checkbox. Preview and export are 1920×1080; export requests 30 FPS.

## Scene JSON
```json
{"name":"My story","scenes":[
{"id":"scene-1","title":"Scene 1","start":0,"end":7.2,"environment":"station","mood":"fog","motion":"push","effect":"wind"},
{"id":"scene-2","title":"Scene 2","start":7.2,"end":14.9,"environment":"train","mood":"lightning","motion":"pan","effect":"train"}
]}
```
Optional: `image` as a data:image URL, `overlay` as Hindi text and `showOverlay` boolean.

**Timing:** Scenes must be authored to match spoken sentence timestamps. No automatic speech alignment is performed and the MP3 is never divided into equally timed parts. The best workflow is to provide both script and MP3, then prepare the scene JSON against the narration. Avoid overlapping scene ranges.

## Limitations
The built-in procedural environments are stylized placeholders; cinema-quality illustrated assets or rigged characters must be prepared for each story. The generated sound is a basic drone plus event cues, not professionally recorded soundtrack. Recording is real-time and browser/codec-dependent; keep the tab active. Verify exported audio/video alignment and frame quality before YouTube publication.

When MP4 recording is unsupported, export WebM and convert with free FFmpeg:
```sh
ffmpeg -i video.webm -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k video.mp4
```
The original history editor at the repository root is unchanged.
