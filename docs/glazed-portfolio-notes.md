# Glazed Pottery Shop portfolio launch notes

Route: `/work/glazed-pottery-shop/`. Source: the live website at `https://glazedpotteryshop.com/`, inspected November 30, 2026. Jessie approved publication on November 30, 2026.

## Verified storefront behavior

- The homepage uses video footage behind the main headline and offers four collection choices.
- Dining & Entertaining opens a product grid. The grid shows product photography, names, prices, low-stock status, and quick-add actions.
- A product detail overlay shows price, availability, a handmade production note, description, and Add to Cart.
- The cart drawer shows the selected product, quantity controls, subtotal, and Checkout with Shopify. Checkout itself was not submitted.
- The mobile site has a compact menu, persistent shop and cart actions, and a two-column product grid.
- The public site does not establish whether Etsy sales have ended or whether the client manages the Shopify catalog independently. The case study makes neither claim.

## Captured assets

All photographs/screenshots were taken from the live Glazed site. Screenshots were JPEG compressed without stretching. The storefront hero video was exported from the live page's observed media inventory. Nothing is AI generated.

| File | Dimensions | Placement |
| --- | ---: | --- |
| `public/portfolio/glazed-nav-hero.jpg` | 1800 × 800 | Homepage collage and Selected Work |
| `public/portfolio/glazed-nav-hero-900.jpg` | 900 × 400 | Responsive portfolio image |
| `public/portfolio/glazed-nav-hero-480.jpg` | 480 × 213 | Responsive portfolio image |
| `public/glazed/home-desktop.jpg` | 1280 × 720 | Case study cover and video poster |
| `public/glazed/collection-preview.jpg` | 1280 × 720 | Collection introduction |
| `public/glazed/collection-grid.jpg` | 1280 × 720 | Product grid |
| `public/glazed/product-detail.jpg` | 1440 × 900 | Product detail |
| `public/glazed/cart.jpg` | 1440 × 900 | Cart drawer |
| `public/glazed/home-mobile.jpg` | 390 × 844 | Mobile storefront |
| `public/glazed/collection-mobile.jpg` | 390 × 844 | Mobile collection |
| `public/glazed/hero-process.mp4` | Original MP4, 1.3 MB | Manual-play hero footage |
| `public/glazed/social-share.jpg` | 1200 × 630 | Case study Open Graph / X preview |

## Optional interaction recordings

The browser capture tool can take stills but cannot export a polished screen recording. The case study therefore uses authentic stills for shopping interactions. If short interaction clips are wanted, record the following in MP4/H.264 at 30 fps, without completing checkout:

1. `https://glazedpotteryshop.com/` at **1440 × 900**: show the homepage video hero with the headline and shop action visible for 6–8 seconds. Save as `glazed-homepage-hero-demo.mp4`.
2. `https://glazedpotteryshop.com/#shop` at **1440 × 900**: switch among collection tabs, open Dining & Entertaining, and scroll one product row. Aim for 10–12 seconds. Save as `glazed-collection-browsing-demo.mp4`.
3. From the Dining & Entertaining collection at **1440 × 900**: open the Pearl white chip and dip platter, show its details, add one to cart, and show the cart drawer. Aim for 10–12 seconds. Save as `glazed-product-cart-demo.mp4`.

These are optional enhancements. If supplied, compress each clip for web delivery, add a poster, manual playback controls, and reduced-motion handling before adding it to the case study.

## Launch status

Published to the established `main` branch and Cloudflare Workers production site on November 30, 2026. The final production build for commit `4f1feba` is Ready and serves `https://jessie2e.com/work/glazed-pottery-shop/`. The update preserves The Soda Stop in Selected Work and at its existing route, and replaces only its homepage collage window.

Production verification:

- The homepage, Glazed case study, existing Soda Stop case study, sitemap, and robots file returned HTTP 200. The sitemap includes the Glazed route.
- The Glazed social image returned HTTP 200 with `image/jpeg`; the hero video returned HTTP 200 with `video/mp4`. The social image was also available to Facebook, X, and LinkedIn crawler user agents.
- The case study HTML contains its page-specific title, description, canonical HTTPS URL, Open Graph and Twitter/X metadata, absolute HTTPS image URL, descriptive image alt metadata, and the exact footer credit “Designed by 2e Studio.”
- The 1200 × 630 social card was checked for readability and safe crop. Meta Sharing Debugger fetched the production URL with HTTP 200 and displayed the branded preview, correct canonical URL, title, description, and image. It reported only the optional missing `fb:app_id` warning. X and LinkedIn cache state was not available through their debuggers.
- The final production CSS bundle is `index-Bk9r7V_U.css`. The wide desktop page at 1506 px has no horizontal overflow and its headline fits on two lines. Local phone, tablet, and desktop layout and interactive control checks passed before publication.
