# Release and validation

The source and static gallery are public, and the package destination is GitHub Packages only. Publishing to npmjs is deliberately not configured.

## Verification stages

1. Validate all 52 independent exports, package manifests, component JavaScript syntax and original artwork references.
2. Run browser interaction tests on a desktop-width viewport and two narrow mobile viewports (930, 390 and 320 CSS pixels), both standard and reduced motion. Verify each standalone route, FormData, reset and absence of page errors.
3. Audit the development dependency graph at the low severity threshold, with no runtime dependencies.
4. Pack each component and the umbrella as immutable versioned tarballs; install them in a fresh temporary project and byte-compare all shipped files against the source.
5. Compute and verify SHA256SUMS, publish the release, and publish the same archives to the GitHub npm registry. Check each immutable version's SHA512 integrity against the archive. Refuse to overwrite an existing differing version.
6. Verify live GitHub Pages deployment, public GitHub release assets, actual package outputs and one main branch.

## Local verification

    npm install --ignore-scripts
    npx playwright install --only-shell chromium
    npm run check
    npm test
    npm run pack:release -- ./dist

No credentials are embedded in client-side code or committed to the repository. GitHub Actions receives only the permissions required by the job. Download archives from the release after the registry verification is successful.
