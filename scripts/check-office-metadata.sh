#!/bin/sh
# Flags personal names in the metadata of Office files (docx, pptx, xlsx):
# document properties and authors of comments and tracked changes.
# Usage: scripts/check-office-metadata.sh [file...]
# Without arguments, checks all Office files in the repo (except ignored ones).
command -v unzip >/dev/null || {
  echo "unzip is required" >&2
  exit 1
}

if [ $# -eq 0 ]; then
  # Split on newlines only, so that file names may contain spaces
  IFS='
'
  set -f
  # shellcheck disable=SC2046 # splitting is intended
  set -- $(git -c core.quotepath=off ls-files --cached --others --exclude-standard '*.docx' '*.pptx' '*.xlsx')
fi

# Colors only in a terminal
if [ -t 1 ] && [ -z "$NO_COLOR" ]; then
  esc=$(printf '\033')
  bold="${esc}[1m" dim="${esc}[2m" yellow="${esc}[33m" reset="${esc}[0m"
fi

status=0
for file in "$@"; do
  names=$(
    unzip -p "$file" 'docProps/*.xml' 'word/*.xml' 'ppt/*uthors.xml' 'xl/persons/*.xml' 'xl/comments*.xml' 2>/dev/null |
      grep -oE '<(dc:creator|cp:lastModifiedBy|Manager|author)>[^<]+|w:author="[^"]+"|<[a-z0-9]+:(cmAuthor|author) [^>]*name="[^"]+"|displayName="[^"]+"' |
      sed -E -e 's/^<([a-z]+:)?([A-Za-z]+)>/  \2: /' -e 's/^.*="([^"]+)"$/  author: \1/' |
      sort -u
  )
  if [ -n "$names" ]; then
    printf '%s\n%s\n\n' "$bold$file$reset" "$names"
    status=1
  fi
done
if [ $status -ne 0 ]; then
  echo "${yellow}Office files contain names in their metadata.$reset Remove them and stage the files again."
  echo "${dim}Hint: Ask your coding agent to remove the names.$reset"
fi
exit $status
