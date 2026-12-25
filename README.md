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

The source collection contains **52 distinct components** grouped into five collections. GitHub Actions validates and deploys the gallery. See the release page for the latest verified package delivery. This is a local creative interface library, not a photo-processing chemical guide or calibration tool.

## Contents

- [Architecture](docs/ARCHITECTURE.md)
- [Component catalog](docs/CATALOG.md)
- [Choreography](docs/CHOREOGRAPHY.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Installation](docs/INSTALL.md)
- [Complete roadmap](docs/ROADMAP.md)
- [Release procedure](docs/RELEASE.md)
- [Security](SECURITY.md)

## Explore the five collections

| Collection | Controls | What you can build |
| --- | ---: | --- |
| Optical bench | 10 | Reversible exposure, contrast, iris, grain, filters, crop, zoom |
| Film handling | 10 | Frame advance, exact timing, exposure calculations and processing queue |
| Print controls | 12 | Paper dimensions, real image-pixel transformations, edition and proof state |
| Archive | 10 | Metadata, calendar, ratings, selection, sort, search and local image intake |
| Delivery | 10 | Attachments, downloads, exact unit conversion, stock allocation and confirmed records |

Each module is a complete interactive artifact. There is no framework runtime, gesture library, remote image dependency or external account requirement. A designer can embed an individual custom element inside an existing page or open its standalone HTML example.

## Quick start

Each folder includes its JS module, CSS, standalone HTML, art, package manifest, and documentation. Import the component module and use its native form-associated custom element.

```html
<script type="module" src="./film-exposure/film-exposure.js"></script>
<form>
  <silver-film-exposure name="exposure"></silver-film-exposure>
  <button type="reset">Reset</button>
</form>
```

### Install the umbrella

Once the release has been verified, configure the GitHub Packages scope using the [installation guide](docs/INSTALL.md). The full kit exposes each independent module as an export:

    npm install @brajesh31-dev/silvergrain-lab-ui

    import '@brajesh31-dev/silvergrain-lab-ui/print-margin-range';

### Read actual state

Each native form-associated element provides a canonical value; serialized objects are JSON, numbers and IDs are strings in FormData. Interactive previews reflect the same canonical state.

    const form = document.querySelector('form');
    const data = new FormData(form);
    console.log(data.get('exposure'));

Local attachment components decode supported image files before acceptance using browser APIs and revoke previous object URLs. The export components produce exact UTF-8 data and do not send anything externally. Photo transformations are illustrative digital operations, not calibrated chemical or optical models.

## Design and motion

Silvergrain combines ivory proof paper, graphite housings, machined silver hardware and a restrained safelight accent. The original artwork is separated from behavior. Canvas tone operations modify source pixels locally; timing and calculations use numeric state rather than decorative animation. Choreography follows the mechanism: a control can move forward or reverse, and keyboard controls are available for pointer gestures. See the [choreography guide](docs/CHOREOGRAPHY.md) for all 52 components.

## Verification

Static asset and source checks, browser checks across desktop and mobile viewports, standard and reduced motion, plus local archive installation and byte matching. GitHub Pages deploys through Actions. Individual packages and one umbrella package publish on GitHub Packages only once the complete collection passes validation.

Original code under the MIT license. Art provenance: [NOTICE.md](NOTICE.md). No copyrighted soundtrack is included. Optional original nonmusic contact effects are muted until enabled.
