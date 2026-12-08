#!/usr/bin/env bash
# Packages the local content (database + uploaded images) for the first production deploy.
# Output: deploy/data/site.db and deploy/media/ — copy both folders to the server.
set -euo pipefail
cd "$(dirname "$0")/.."

mkdir -p deploy/data deploy/media
rm -f deploy/data/site.db

# Consistent copy even while the dev server is running
sqlite3 site.db ".backup 'deploy/data/site.db'"

# The local database was built by dev-mode schema push. Mark the baseline migration(s)
# as applied so the production server doesn't try to create the tables again.
sqlite3 deploy/data/site.db "DELETE FROM payload_migrations WHERE name = 'dev';"
for f in src/migrations/*.ts; do
  name="$(basename "$f" .ts)"
  [ "$name" = "index" ] && continue
  sqlite3 deploy/data/site.db \
    "INSERT INTO payload_migrations (name, batch) SELECT '$name', 1
     WHERE NOT EXISTS (SELECT 1 FROM payload_migrations WHERE name = '$name');"
done

# Don't ship test quote requests to production
sqlite3 deploy/data/site.db "DELETE FROM quote_requests;"

if [ -d media ]; then cp -R media/. deploy/media/; fi

echo "Ready: deploy/data/site.db and deploy/media/"
sqlite3 deploy/data/site.db "SELECT 'migrations applied: ' || group_concat(name, ', ') FROM payload_migrations;"
