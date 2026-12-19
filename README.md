# Tales Imbiriba

GitHub Pages builds the repository root on `newbranch`. The historical `source` and `master` branches contain an earlier site. Check the latest deployment before changing the publishing branch.

## Preview

Use Ruby 3.3 and Bundler. On a Mac with Homebrew Ruby 3.3, run the following commands from this directory.

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/>. Run `bundle exec jekyll build` and `git diff --check` before publishing.

## Updating content

- Edit the profile and featured publication IDs in `index.markdown`.
- Keep `_data/publications.json` in descending year order with stable unique IDs. Each entry includes a title, authors, venue, numeric year, type (Journal, Conference or Abstract) and links. The first link is used on the title. Use the optional short venue name for research citations.
- Edit `_data/directions.yml` and `_data/projects.yml` for research and cite papers by ID. Course information is in `teaching.markdown`.
- Replace `docs/CV_Imbiriba.pdf` with a reviewed public version. This preserves both the direct URL and the /CV/ shortcut. Keep private application sources out of this repository.
