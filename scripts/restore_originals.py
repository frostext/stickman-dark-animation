"""Recreate the original distribution in a fresh directory using only Python."""
from pathlib import Path
import argparse
import hashlib
import json
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "originals"


def restore(destination):
    manifest = SOURCE / "inventory.json"
    files = json.loads(manifest.read_text(encoding="utf-8"))["files"]
    destination.mkdir(parents=True, exist_ok=False)
    rebuilt = 0
    for relative, record in files.items():
        target = (destination / relative).resolve()
        if not target.is_relative_to(destination):
            raise ValueError(f"Invalid path {relative}")
        target.parent.mkdir(parents=True, exist_ok=True)
        pieces = sorted((SOURCE / target.name).glob("*.part")) if target.suffix == ".mp4" else []
        if pieces:
            rebuilt += 1
        else:
            pieces = [SOURCE / "README.md.txt" if relative == "README.md" else ROOT / relative]
        digest = hashlib.sha256()
        with target.open("xb") as output:
            for piece in pieces:
                with piece.open("rb") as stream:
                    while block := stream.read(1024 * 1024):
                        digest.update(block)
                        output.write(block)
        if digest.hexdigest() != record["sha256"] or target.stat().st_size != record["bytes"]:
            raise ValueError(f"Missing or changed data for {relative}. Download a fresh copy and retry in a new directory.")
    shutil.copyfile(manifest, destination / "inventory.json")
    print(f"Restored {rebuilt} films. Verified {len(files)} files and copied the original inventory to {destination}.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=ROOT.parent / "glow-reels-originals",
                        help="New directory to create, defaults to glow-reels-originals beside the repository")
    args = parser.parse_args()
    destination = args.output.resolve()
    if destination.exists():
        parser.error("Choose a new output directory. Existing files are never overwritten.")
    restore(destination)
