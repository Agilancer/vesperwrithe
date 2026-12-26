#!/bin/bash
# serve both games only while one command runs: shots/serve_for.sh <command ...>
cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; python3 tools/serve.py 8475 >/dev/null 2>&1 & A=$!
(cd ../foes-base && exec python3 tools/serve.py 8476) >/dev/null 2>&1 & B=$!
trap 'kill $A $B 2>/dev/null' EXIT; for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null localhost:8475/ && curl -s -o /dev/null localhost:8476/ && break; sleep 0.3; done
"$@"
