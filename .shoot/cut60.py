#!/usr/bin/env python3
"""Silent ≤60s highlight cut of the OBSIDIAN tour (hard-cut teaser edit)."""
import subprocess
import sys

FF = "/tmp/ffmpeg"
SRC = "OBSIDIAN-website-tour.mp4"
OUT = "OBSIDIAN-website-tour-60s.mp4"

# (in, out) source timestamps — strongest visual beats
CUTS = [
    (2.0, 5.6),    # preloader curtain lift
    (6.2, 9.8),    # hero headline + callouts
    (15.0, 18.0),  # scene 02 lighting
    (21.0, 24.0),  # scene 03 powertrain
    (28.6, 31.6),  # scene 04 power curve
    (34.8, 37.8),  # scene 05 night vision
    (41.4, 44.4),  # scene 06 finale
    (53.0, 56.0),  # featured grid hover
    (64.5, 67.5),  # pinned horizontal gallery
    (71.2, 74.0),  # experience + stats
    (80.8, 83.8),  # quote + CTA
    (106.2, 109.2),  # live search typing
    (119.6, 122.6),  # filter + sort
    (147.5, 150.5),  # vehicle detail
    (167.6, 170.6),  # showroom
    (185.0, 188.0),  # maison
    (199.6, 202.6),  # contact form
    (213.0, 216.6),  # outro hero
]

total = sum(b - a for a, b in CUTS)
print(f"cuts={len(CUTS)} total={total:.2f}s")
if total > 60:
    sys.exit("ABORT: over 60s")

parts = []
labels = []
for i, (a, b) in enumerate(CUTS):
    parts.append(f"[0:v]trim=start={a}:end={b},setpts=PTS-STARTPTS[v{i}]")
    labels.append(f"[v{i}]")
fc = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(CUTS)}:v=1:a=0[vout]"

cmd = [
    FF, "-hide_banner", "-loglevel", "error", "-y",
    "-i", SRC,
    "-filter_complex", fc,
    "-map", "[vout]", "-an",
    "-c:v", "libx264", "-crf", "19", "-preset", "medium",
    "-pix_fmt", "yuv420p", "-profile:v", "high",
    "-movflags", "+faststart",
    "-metadata", "title=OBSIDIAN — 60s Silent Teaser",
    OUT,
]
subprocess.run(cmd, check=True)

probe = subprocess.run([FF, "-hide_banner", "-i", OUT], capture_output=True, text=True).stderr
for line in probe.splitlines():
    if "Duration" in line or "Stream" in line:
        print(line.strip())
import os
print(f"size={os.path.getsize(OUT)/1e6:.1f} MB")
