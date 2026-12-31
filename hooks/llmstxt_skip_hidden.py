"""Keep pages hidden with exclude_docs out of llms.txt.

THE SAME FILE IN EVERY MIRANTIS DOCS REPO. Master: docs-fleet/theme/hooks/.

The llmstxt plugin matches its "*.md" pattern against every file in docs/,
including pages that exclude_docs hides, then warns that each hidden page was
not built, and the CI fails any build with a warning. This hook runs first
and drops the hidden pages from the file list. Nothing else changes: those
pages were never built anyway.
"""
from mkdocs.plugins import event_priority


@event_priority(100)  # before the llmstxt plugin (plugins run at priority 0)
def on_files(files, config):
    for f in [f for f in files if f.inclusion.is_excluded()]:
        files.remove(f)
    return files
