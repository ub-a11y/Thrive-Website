#!/bin/bash
set -e

# Install workspace dependencies (idempotent, fast on cache hits).
pnpm install --prefer-offline

# Push any new Drizzle schema to the database (no destructive prompts).
pnpm --filter @workspace/db run push -- --force || true
