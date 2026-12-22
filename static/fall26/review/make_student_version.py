"""Make the student copy of a Jeopardy clue file.

Keeps every clue, and replaces each '#### Answer' section with a
placeholder message.

Usage (from anywhere):
    python3 static/review/make_student_version.py
or with explicit paths:
    python3 static/review/make_student_version.py SOLUTIONS.md STUDENT.md
"""
import re, sys
from pathlib import Path

PLACEHOLDER = "*Answer will be added later.*"

HERE = Path(__file__).resolve().parent
if len(sys.argv) == 3:
    src, dst = sys.argv[1], sys.argv[2]
else:
    src = HERE / "jeopardy-python.md"
    dst = HERE / "jeopardy-python-student.md"

text = open(src).read()

# Replace the header comment with a student-version note.
text = re.sub(
    r"^<!--.*?-->\n",
    "<!--\n"
    "  STUDENT VERSION — generated from jeopardy-python.md by make_student_version.py.\n"
    "  Edit the solutions file, then regenerate this one; don't edit by hand.\n"
    "-->\n",
    text, count=1, flags=re.S,
)

out, skipping, in_fence, count = [], False, False, 0
for line in text.splitlines():
    is_fence = line.lstrip().startswith(("```", "~~~"))
    if not in_fence and not is_fence:
        if re.match(r"^####\s+answer\b", line, re.I):
            out += [line, PLACEHOLDER, ""]
            skipping = True
            count += 1
            continue
        if re.match(r"^#{1,3}\s", line):
            skipping = False
    if is_fence:
        in_fence = not in_fence
    if not skipping:
        out.append(line)

result = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).rstrip() + "\n"
open(dst, "w").write(result)
print(f"Wrote {dst} ({count} answers replaced)")
