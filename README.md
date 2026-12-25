<div align="center">

# Silvergrain Lab UI

**Light leaves a trace.**

A photographic darkroom-inspired collection of original browser-native interactive components.

[![Component checks](https://github.com/brajesh31-dev/silvergrain-lab-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/silvergrain-lab-ui/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/brajesh31-dev/silvergrain-lab-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/silvergrain-lab-ui/actions/workflows/pages.yml)

[Interactive gallery](https://brajesh31-dev.github.io/silvergrain-lab-ui/) · [Catalog](docs/CATALOG.md) · [Roadmap](docs/ROADMAP.md) · [MIT](LICENSE)

</div>

![Original darkroom workbench with an enlarger and photographic prints](gallery-art/darkroom.webp)

## The collection

Silvergrain turns the tactile mechanisms of analog photography into real, useful interface controls: physical exposure dials, iris gates, contact sheets, print selection, data entry and local file tools. Every control is an independent custom element, composed with original WebP layers and actual reversible state. No static images pretending to be interactive.

Target: **52 distinct components**. The gallery is built on GitHub Actions as progressively tested controls become available. This is a local creative interface library, not a photo-processing chemical guide or calibration tool.

## Contents

- [Architecture](docs/ARCHITECTURE.md)
- [Component catalog](docs/CATALOG.md)
- [Choreography](docs/CHOREOGRAPHY.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Installation](docs/INSTALL.md)
- [Complete roadmap](docs/ROADMAP.md)
- [Security](SECURITY.md)

## Quick start

Each folder includes its JS module, CSS, standalone HTML, art, package manifest, and documentation. Import the component module and use its native form-associated custom element.

```html
<script type="module" src="./film-exposure/film-exposure.js"></script>
<form>
  <silver-film-exposure name="exposure"></silver-film-exposure>
  <button type="reset">Reset</button>
</form>
```

## Verification

Static asset and source checks, browser checks across desktop and mobile viewports, standard and reduced motion, plus local archive installation and byte matching. GitHub Pages deploys through Actions. Individual packages and one umbrella package publish on GitHub Packages only once the complete collection passes validation.

Original code under the MIT license. Art provenance: [NOTICE.md](NOTICE.md). No copyrighted soundtrack is included. Optional original nonmusic contact effects are muted until enabled.
