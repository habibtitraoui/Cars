#!/usr/bin/env python3
"""Assemble narration track at segment anchors and mux with the tour video."""
import json
import os
import re
import subprocess
import sys

SHOOT = os.path.dirname(os.path.abspath(__file__))
FFMPEG = "/tmp/ffmpeg"

# clip file -> anchor segment (clip plays from that segment's start)
PLAN = [
    ("c01.mp3", "hero"),
    ("c02.mp3", "lighting"),
    ("c03.mp3", "performance"),
    ("c04.mp3", "nightvision"),
    ("c05.mp3", "featured"),
    ("c06.mp3", "gallery"),
    ("c07.mp3", "experience"),
    ("c08.mp3", "quote"),
    ("c09.mp3", "collection"),
    ("c09b.mp3", "sort"),      # falls back to nearest available anchor below
    ("c10.mp3", "vehicle"),
    ("c11.mp3", "showroom"),
    ("c12.mp3", "about"),
    ("c13.mp3", "contact"),
    ("c14.mp3", "outro"),
]

# Video starts this many seconds after the script clock (browser launch + page creation).
VIDEO_OFFSET = 0.55


def duration(path: str) -> float:
    out = subprocess.run(
        [FFMPEG, "-hide_banner", "-i", path], capture_output=True, text=True
    ).stderr
    m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", out)
    if not m:
        raise RuntimeError(f"no duration for {path}")
    h, mi, s = m.groups()
    return int(h) * 3600 + int(mi) * 60 + float(s)


def main() -> None:
    tl = json.load(open(os.path.join(SHOOT, "timeline.json")))
    video = tl["video"]
    segs = {s["name"]: s["t"] for s in tl["segments"]}
    # alias: the sort beat sits inside the collection chapter
    if "sort" not in segs and "collection" in segs:
        segs["sort"] = segs["collection"] + 34.0
    dur_video = duration(video)

    offset = VIDEO_OFFSET
    print(f"video={dur_video:.2f}s script={tl['total']:.2f}s offset={offset:.2f}s")

    clips = []
    for fname, segname in PLAN:
        path = os.path.join(SHOOT, fname)
        if not os.path.exists(path):
            print(f"MISSING {fname} — skipping")
            continue
        anchor = segs[segname] - offset
        clips.append({"path": path, "anchor": max(0.0, anchor), "dur": duration(path)})

    # place clips: start = max(anchor, prev_end + 0.25)
    cursor = 0.0
    for i, c in enumerate(clips):
        start = max(c["anchor"], cursor + 0.25 if i else c["anchor"])
        c["start"] = start
        cursor = start + c["dur"]
        print(
            f"  {os.path.basename(c['path'])}: start={c['start']:.2f}s "
            f"(anchor {c['anchor']:.2f}s) dur={c['dur']:.2f}s"
        )

    audio_len = max(dur_video, cursor + 0.3)

    # build silence + clip segments, concat into one track
    inputs = []
    filters = []
    idx = 0
    parts = []  # (kind, path_or_dur)

    prev_end = 0.0
    for c in clips:
        gap = c["start"] - prev_end
        if gap > 0.02:
            parts.append(("silence", gap))
        parts.append(("clip", c["path"]))
        prev_end = c["start"] + c["dur"]
    tail = audio_len - prev_end
    if tail > 0.02:
        parts.append(("silence", tail))

    for kind, val in parts:
        if kind == "silence":
            inputs += ["-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={val:.3f}"]
        else:
            inputs += ["-i", val]
        filters.append(
            f"[{idx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[p{idx}]"
        )
        idx += 1

    concat = "".join(f"[p{i}]" for i in range(idx)) + f"concat=n={idx}:v=0:a=1[aout]"
    narration = os.path.join(SHOOT, "narration.m4a")
    cmd = (
        [FFMPEG, "-hide_banner", "-loglevel", "error", "-y"]
        + inputs
        + ["-filter_complex", ";".join(filters) + ";" + concat, "-map", "[aout]",
           "-c:a", "aac", "-b:a", "192k", "-ar", "48000", narration]
    )
    print("building narration track...")
    subprocess.run(cmd, check=True)

    out_mp4 = os.path.join(SHOOT, "..", "OBSIDIAN-website-tour.mp4")
    out_mp4 = os.path.abspath(out_mp4)
    mux = [
        FFMPEG, "-hide_banner", "-loglevel", "error", "-y",
        "-i", video, "-i", narration,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-crf", "20", "-preset", "medium",
        "-pix_fmt", "yuv420p", "-profile:v", "high",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", "-shortest",
        "-metadata", "title=OBSIDIAN — Website Walkthrough",
        out_mp4,
    ]
    print("muxing", out_mp4)
    subprocess.run(mux, check=True)
    print("DONE", out_mp4, f"{os.path.getsize(out_mp4)/1e6:.1f} MB")


if __name__ == "__main__":
    sys.exit(main())
