#!/usr/bin/env python3
"""Check that every `path:line` a panel report cites exists in the subject.

Prints one line per cite that fails and exits 1 when any fails, 0 when all hold.
It proves a file and a line exist, never that the line says what the report claims.
"""
import argparse
import re
import sys
from pathlib import Path

CITE = re.compile(r'`([A-Za-z0-9_./@-]+\.[A-Za-z0-9]+):(\d+)(?:-(\d+))?`')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', required=True, help='checkout of the subject at the run\'s commit')
    parser.add_argument('--report', required=True, help='the joint report as a Markdown file')
    args = parser.parse_args()

    root = Path(args.root).resolve()
    text = Path(args.report).read_text(errors='replace')
    cites = sorted(set(CITE.findall(text)))
    failures = []
    for path, start, end in cites:
        file = (root / path).resolve()
        if root not in file.parents or not file.is_file():
            failures.append(f'missing file: {path}:{start}')
            continue
        lines = sum(1 for _ in file.open(errors='replace'))
        last = int(end or start)
        if int(start) < 1 or last > lines:
            failures.append(f'line out of range: {path}:{start}{"-" + end if end else ""} (file has {lines} lines)')

    for failure in failures:
        print(failure)
    print(f'{len(cites)} cites checked, {len(failures)} failed')
    return 1 if failures else 0


if __name__ == '__main__':
    sys.exit(main())
