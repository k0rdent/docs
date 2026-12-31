# k0rdent Documentation

The home of the consolidated documentation for k0rdent sponsored by Mirantis.

[k0rdent Docs](https://docs.k0rdent.io/)

This project uses MkDocs with the Material theme and Mermaid for diagrams, with the same theme,
header and tooling as the Mirantis docs sites. The docs are published by GitHub Actions to GitHub
Pages, from the `gh-pages` branch.

Development is tracked under [k0rdent](https://github.com/orgs/k0rdent/projects/4) on github.

The k0rdent org is:

- [k0rdent](https://github.com/k0rdent)

The related k0rdent repositories can be found as follows:

- [k0rdent Cluster Manager (kcm)](https://github.com/k0rdent/kcm)
- [k0rdent Observability and FinOps (kof)](https://github.com/k0rdent/kof)
- [k0rdent Documentation Source (docs)](https://github.com/k0rdent/docs)
- [k0rdent Community Documentation](https://github.com/k0rdent/community)



## Project layout

```
mkdocs.yml    # The configuration file.
docs/
    index.md  # The documentation homepage.
    stylesheets  # CSS stylesheets to control look and feel
    assets  # Images and other served material
    ...       # Other markdown pages, images and other files.
```



## Building the site locally

```bash
make serve    # live preview on http://localhost:8000, reloading as you save (PORT=8001 make serve for another port)
make build    # the same strict build CI runs (mkdocs build --strict); make check does the same
make clean    # remove the build output and the local Python environment
```

This is the standard Makefile, the same in every Mirantis docs repo. It installs exactly what
`requirements.txt` pins, which is what CI installs:

* With [uv](https://docs.astral.sh/uv/) installed, there is nothing to set up: uv builds the
  environment from `requirements.txt` on demand, in about a second, and caches it.
* Without uv, the first `make serve` or `make build` creates a Python environment in `.venv` and
  installs `requirements.txt` into it, and reinstalls whenever `requirements.txt` changes.

`make setup` still works if you're used to it: it prepares the environment straight away instead of
on the first serve or build.

Use `requirements.txt` rather than installing packages by name; otherwise a page can pass locally and
fail in CI. `--strict` turns warnings into errors: it fails on a link to a page or an anchor that
doesn't exist.

Without `make`, the same thing by hand:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
```

To preview in Docker instead, with no local Python at all:

```bash
make docker-serve   # builds the image from Dockerfile, then serves on http://localhost:8000
make docker-clean   # removes the image
```

(Before the standard Makefile these were `make build`, `make run` and `make clean`; `make build` is
now the strict build above.)


## How the site is published

The docs are published at <https://docs.k0rdent.io/> by GitHub Pages, from the `gh-pages` branch, by
the standard docs CI (the same workflows as the Mirantis docs sites). Everything specific to this
site is in `.github/docs-ci.yml`:

* `next: main`: `main` builds the unreleased docs, published as the hidden version `next`.
* `latest:` names the latest release branch (today `release-v1.13.0`). It is also published as
  `latest` and `stable`, the site root redirects to it, and it is the only version search engines
  index.
* `publish:` lists every release branch that is published. A branch not listed is not built, and a
  version removed from the list is removed from the site on the next run.
* `version_prefix: v` keeps this site's version folders as `/v1.13.0/` and so on.

What happens:

* Every pull request runs a strict build (`.github/workflows/caller.yml`, which hands off to
  `.github/workflows/build-docs.yml` on `main`). A failure is the red X on the PR.
* A push to `main` or a listed release branch builds that branch with
  [mike](https://github.com/jimporter/mike) onto `gh-pages`; GitHub Pages serves it a minute or so
  later.
* To cut a release, run the **cut-release** workflow (Actions tab): it creates the release branch
  from `main` and updates `latest` and `publish` in `.github/docs-ci.yml`.

# Documentation Standards

By default, we follow the [Kubernetes documentation style guide](https://kubernetes.io/docs/contribute/style/style-guide/). 

## Header Capitalization

All header text should be capitalized.

## Embedding videos

Videos and large animated gif files should not be stored in the repository. Instead, they should be stored in the [`Mirantis Docs` shared drive](https://drive.google.com/drive/u/0/folders/0ABalyEh44hkqUk9PVA). If you don't have access to this drive, add the asset file to the PR and note it in the description.  To add the video to the page, use this format:

```
<iframe  src="https://drive.google.com/file/d/<FILE_ID>/preview" style="aspect-ratio: <HEIGHT> / <WIDTH>;"      allow="autoplay" allowfullscreen></iframe>
```

You can retrieve the `FILE_ID` of the video or gif by choosing **Share**-->**Copy URL** for the video on Google Drive and extracting it from the URL.  For example, the `FILE_ID` for:

```
https://drive.google.com/file/d/1MrCs07LGN5LPD4stktwC5sv0PB8HclTa/view?usp=sharing
```

is 

```
1MrCs07LGN5LPD4stktwC5sv0PB8HclTa
```

If necessary, you can get the `HEIGHT` and `WIDTH` values by previewing the video and choosing **File**-->**Details**-->**Dimensions**.

## Referencing Kubernetes nested resources

Please use the dot notation.  So in the following:

```
apiVersion: v1
kind: Secret
metadata:
  name: my-secret
```

To refer to the `name` field, please use `.metadata.name` and not `name`.