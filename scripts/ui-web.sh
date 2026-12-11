#!/usr/bin/env bash
# `pnpm ui-web [vX.Y.Z]`: puts a release of the ui-web library (the newest by
# default) in vendor/, so installing the site needs no key to its private repo.
# Keep the site's repo private: the library is in it.
set -euo pipefail
cd "$(dirname "$0")/.."
repo=https://github.com/unit0-org/ui-web.git
tag=${1:-$(git ls-remote --tags --refs --sort=-v:refname "$repo" 'v*' | head -1 | sed 's|.*/||')}
[ -n "$tag" ] || { echo "No ui-web release found. Is git signed in to GitHub?" >&2; exit 1; }
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git clone -q --depth 1 --branch "$tag" "$repo" "$work/ui-web" 2>/dev/null
mkdir -p vendor
rm -f vendor/ui-web-*.tgz
(cd "$work/ui-web" && npm pack --silent --ignore-scripts --pack-destination "$work" >/dev/null)
mv "$work"/unit0-org-ui-web-*.tgz "vendor/ui-web-$tag.tgz"
npm pkg set "dependencies.@unit0-org/ui-web=file:vendor/ui-web-$tag.tgz"
pnpm install --no-frozen-lockfile
echo "ui-web $tag is in vendor/"
