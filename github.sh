#! /usr/bin/bash
cd /var/www/app || exit 1
git switch main || exit 1
previous_commit=$(git rev-parse HEAD)
git pull --ff-only || exit 1

if [ "$previous_commit" != "$(git rev-parse HEAD)" ]; then
    npm ci
fi
