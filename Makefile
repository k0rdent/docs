# Local preview and build.
#
#   make serve   Live preview on http://localhost:8000 (PORT=8001 for another port).
#   make build   The same strict build CI runs, so a failure here is a failure there.
#   make check   Same as make build.
#   make clean   Remove the build output and the local Python environment.
#   make setup   Optional: prepare the Python environment now instead of on the
#                first serve or build. Kept so the habit from older docs repos
#                (MKE, MSR: "make setup" first) still does something useful.
#
# Both routes install exactly what CI installs, from requirements.txt:
#
#   * With uv (https://docs.astral.sh/uv/) installed, uv builds a throwaway
#     environment from requirements.txt in about a second and caches it. There
#     is nothing to create, activate or keep up to date.
#   * Without uv, the first run creates a Python environment in .venv and
#     installs requirements.txt into it. It reinstalls whenever
#     requirements.txt changes.
#
# ---------------------------------------------------------------------------
# WHY THERE IS NO DOCKER HERE
#
#   1. CI does not use it. Every workflow runs `pip install -r requirements.txt`
#      then `mkdocs build --strict`, so the container was a second environment
#      that only ever previewed.
#   2. It was less reproducible, not more. Its base image was
#      squidfunk/mkdocs-material:latest, unpinned, while requirements.txt pins
#      every version exactly.
#   3. Two of its three layers did nothing: `make run` mounted the working tree
#      over the files the image had copied in.
#   4. From the field (John Jainschigg, 2026-11-03): rendering in the container
#      on other docs sites interferes with some mkdocs features, and the Lens
#      group has abandoned it. Reported, not verified here.
#
# k0rdent OSS (k0rdent/docs) keeps its Docker route, because a contributor
# there uses it.
# ---------------------------------------------------------------------------

PORT ?= 8000

ifneq ($(shell command -v uv 2>/dev/null),)
RUN  = uv run --no-project --with-requirements requirements.txt
DEPS =
else
RUN  = .venv/bin/python -m
DEPS = .venv/.installed
endif

.PHONY: serve build check clean setup

serve: $(DEPS)
	$(RUN) mkdocs serve -a 127.0.0.1:$(PORT)

build: $(DEPS)
	$(RUN) mkdocs build --strict

check: build

# With uv, nothing needs preparing ($(DEPS) is empty): uv builds the environment
# from requirements.txt on demand and caches it.
setup: $(DEPS)
	@echo "Ready: make serve to preview, make build to run the CI build."

clean:
	rm -rf site .venv

.venv/.installed: requirements.txt
	python3 -m venv .venv
	.venv/bin/pip install --quiet --upgrade pip
	.venv/bin/pip install --quiet -r requirements.txt
	touch $@

# ---------------------------------------------------------------------------
# k0rdent OSS only (agreed exception): preview in Docker instead of a local Python
# environment, for contributors who prefer it. Uses the Dockerfile in this repo.
#
#   make docker-serve     build the image, then serve on http://localhost:8000
#   make docker-clean     remove the image
#
# (These were `make build` / `make run` / `make clean` before the standard Makefile.)
# ---------------------------------------------------------------------------
DOCKER_IMAGE ?= mk-local

.PHONY: docker-serve docker-clean

docker-serve:
	docker build -t $(DOCKER_IMAGE) .
	docker run --rm -it -p $(PORT):8000 -v "$(CURDIR)":/docs $(DOCKER_IMAGE)

docker-clean:
	docker rmi $(DOCKER_IMAGE)
