"""Write contributions.json from a GitHub user's public contribution calendar.

Usage: python3 contributions.py <github-user> <output.json>
Standard library only, so it runs on any GitHub Actions runner.
"""
import json
import re
import sys
import urllib.request

user, out = sys.argv[1], sys.argv[2]
req = urllib.request.Request(
    f"https://github.com/users/{user}/contributions",
    headers={"User-Agent": "contributions-json", "X-Requested-With": "XMLHttpRequest"},
)
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8")

# Each day cell: data-date, id, data-level. Each tooltip names its cell and the count.
cells = {}
for tag in re.findall(r"<td[^>]*data-date=[^>]*>", html):
    date = re.search(r'data-date="([\d-]+)"', tag)
    cid = re.search(r'id="([^"]+)"', tag)
    level = re.search(r'data-level="(\d)"', tag)
    if date and cid and level:
        cells[cid.group(1)] = {"d": date.group(1), "l": int(level.group(1)), "c": 0}

for cid, text in re.findall(r'<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)</tool-tip>', html):
    m = re.match(r"\s*([\d,]+) contributions?", text)
    if cid in cells and m:
        cells[cid]["c"] = int(m.group(1).replace(",", ""))

days = sorted(cells.values(), key=lambda x: x["d"])
if len(days) < 300:
    sys.exit(f"Only {len(days)} days parsed; GitHub's page format may have changed. Not writing.")

data = {"user": user, "total": sum(d["c"] for d in days), "days": days}
with open(out, "w") as f:
    json.dump(data, f, separators=(",", ":"))
print(f"{len(days)} days, {data['total']} contributions -> {out}")
