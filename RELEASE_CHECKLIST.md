# EmberBoard Release Checklist

## Before release
- [ ] Confirm release scope and update version/release notes.
- [ ] Run `npm run check`.
- [ ] Run `npm run validate:changed` for changed contributor profiles.
- [ ] Run `npm run build:base` and inspect generated manifests.
- [ ] Run enrichment in GitHub Actions; confirm failures do not expose credentials.
- [ ] Preview homepage and Contributors directory on desktop and mobile.
- [ ] Verify dark/light themes, keyboard navigation, modal focus handling, and reduced-motion behavior.
- [ ] Confirm project links and profile data are accurate and publicly shareable.
- [ ] Check GitHub Actions deployment and the published Pages URL.
- [ ] Review README and CONTRIBUTING instructions.

## Release publication
- [ ] Create a versioned Git tag and GitHub Release.
- [ ] Include notable changes, compatibility notes, known limitations, and upgrade guidance.
- [ ] Publish a short demo with links to the live site and contribution guide.
- [ ] Share in relevant developer communities without spam or unsolicited mass mentions.

## After release
- [ ] Verify release links.
- [ ] Review issues and pull requests for regressions.
- [ ] Record follow-up work as focused issues with reproducible acceptance criteria.
