#!/usr/bin/env bash
set -eu

readonly name='Orbit'
for count in 1 2 3; do
  printf '%s [%02d]\n' "$name" "$count"
done
