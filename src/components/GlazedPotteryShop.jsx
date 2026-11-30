import PageMetadata from './PageMetadata';
import StudioFooter from './StudioFooter';
import { useRef } from 'react';
import './GlazedPotteryShop.css';

const root = '/glazed/';
const live = 'https://glazedpotteryshop.com/';
const description = 'A custom pottery storefront by 2e Studio: an independent brand home for Glazed Pottery Shop with collection browsing, product details, a shopping cart, and Shopify checkout.';

function Browser({ children, label = 'glazedpotteryshop.com' }) {
  return <div className="glazed-browser"><div className="glazed-browser-bar"><span aria-hidden="true">● ● ●</span><span>{label}</span><span aria-hidden="true">↗</span></div>{children}</div>;
}

function Shot({ name, alt, width, height, eager = false }) {
  return <img src={`${root}${name}.jpg`} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export default function GlazedPotteryShop() {
  const gallery = useRef(null);
  const moveGallery = direction => gallery.current?.scrollBy({ left: direction * gallery.current.clientWidth * .88, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <div className="glazed-case">
    <PageMetadata title="Glazed Pottery Shop Website Case Study | 2e Studio" description={description} path="/work/glazed-pottery-shop/" image="/glazed/social-share.jpg" />
    <meta property="og:image:alt" content="Glazed Pottery Shop storefront, featuring its spiral logo, pottery imagery, and shopping introduction" />
    <meta name="twitter:image:alt" content="Glazed Pottery Shop storefront designed by 2e Studio" />
    <meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:type" content="image/jpeg" />
    <header className="glazed-nav"><a href="/" className="glazed-studio"><img src="/2elogo.svg" alt="" />2e Studio</a><a href="/#portfolio">← Back to Work</a></header>
    <main>
      <section className="glazed-hero">
        <div className="glazed-wrap glazed-hero-grid"><div><p className="glazed-label">LIVE CLIENT WEBSITE · E-COMMERCE</p><h1>Made by hand.<br /><em>Built to be found.</em></h1></div><div className="glazed-hero-copy"><p className="glazed-client">Glazed Pottery Shop · Gypsum, Colorado</p><p>Pottery with a point of view deserves a storefront of its own. We created a branded digital home for ceramic artist Mandy Krolak, pairing an expressive shopping experience with Shopify commerce.</p><a className="glazed-button" href={live} target="_blank" rel="noreferrer">Explore the live shop ↗</a></div></div>
        <div className="glazed-wrap glazed-cover"><Browser><Shot name="home-desktop" alt="Glazed’s desktop homepage with spiral logo, ceramic making video, large white headline, and shop action" width={1280} height={720} eager /></Browser></div>
      </section>

      <section className="glazed-wrap glazed-section glazed-split"><div><p className="glazed-label">01 / THE OPPORTUNITY</p><h2>A home beyond the marketplace.</h2></div><div><p>Glazed had built a presence through Etsy. An independent site gave Mandy room to tell the story of her pottery, express the studio’s visual identity, and guide shoppers through her work on her own terms.</p><p>The site brings the collection, artist, studio, classes, and market schedule together in one place. It complements the marketplace history without suggesting that Etsy has ended.</p></div></section>

      <section className="glazed-band"><div className="glazed-wrap glazed-section glazed-split"><div><p className="glazed-label">02 / DESIGN DIRECTION</p><h2>Clay, color, and character.</h2><p>Warm off-white space lets the pottery photography carry the color. A spiral mark, confident oversized type, turquoise accents, and subtle circular motifs give the storefront a distinct personality. The studio footage brings the making process into the first impression.</p></div><figure><Shot name="collection-preview" alt="Glazed homepage collection selector with dining pottery photograph and collection action" width={1280} height={720} /><figcaption>Collection browsing starts on the homepage.</figcaption></figure></div></section>

      <section className="glazed-wrap glazed-section"><div className="glazed-section-head"><div><p className="glazed-label">03 / THE STOREFRONT</p><h2>Movement with a purpose.</h2></div><p>The homepage pairs the brand introduction with real footage from the making process. Watch the original video used behind the live site’s headline; the browser capture above shows how that footage sits within the finished design.</p></div><div className="glazed-video-wrap"><video controls playsInline preload="none" poster={`${root}home-desktop.jpg`} aria-label="Video footage of pottery being made, used in the Glazed homepage hero"><source src={`${root}hero-process.mp4`} type="video/mp4" /><a href={`${root}hero-process.mp4`}>Watch the pottery process video</a></video></div><p className="glazed-caption">Original footage from the live Glazed homepage. Playback is manual.</p></section>

      <section className="glazed-band"><div className="glazed-wrap glazed-section"><div className="glazed-section-head"><div><p className="glazed-label">04 / SHOPPING EXPERIENCE</p><h2>From collection to cart.</h2></div><p>Shoppers can move among Dining & Entertaining, Drinkware, Kitchen & Bath, and Decor & Raku. Product cards open detailed views with photography, price, availability, and production notes. The cart stays close at hand with quantity controls and a clear Shopify checkout path.</p></div><div className="glazed-gallery-controls" role="group" aria-label="Browse shopping screenshots"><button aria-label="Previous screenshot" onClick={() => moveGallery(-1)}>←</button><button aria-label="Next screenshot" onClick={() => moveGallery(1)}>→</button></div><div className="glazed-gallery" ref={gallery} tabIndex="0" role="region" aria-label="Glazed shopping experience screenshots" onKeyDown={event => { if(event.target === event.currentTarget && ['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();moveGallery(event.key === 'ArrowRight' ? 1 : -1);}}}><figure><Browser label="Collection browsing"><Shot name="collection-grid" alt="Dining and Entertaining collection with product photography, names, and prices" width={1280} height={720} /></Browser><figcaption>Explore a collection</figcaption></figure><figure><Browser label="Product details"><Shot name="product-detail" alt="Pearl white chip and dip platter detail showing photography, price, availability, production note, and add-to-cart button" width={1440} height={900} /></Browser><figcaption>Understand each handmade piece</figcaption></figure><figure><Browser label="Shopping cart"><Shot name="cart" alt="Glazed cart drawer with product, quantity controls, subtotal, and Shopify checkout action" width={1440} height={900} /></Browser><figcaption>Review the cart</figcaption></figure></div></div></section>

      <section className="glazed-wrap glazed-section glazed-split"><div><p className="glazed-label">05 / COMMERCE FOUNDATION</p><h2>Custom storefront.<br />Shopify underneath.</h2></div><div><p>The customer-facing experience is designed for Glazed. The live site shows collection data, product availability, cart controls, and a Shopify checkout action. That combination gives the brand an independent presentation with established commerce infrastructure behind the purchase.</p><a className="glazed-text-link" href={`${live}#shop`} target="_blank" rel="noreferrer">Browse the live collections ↗</a></div></section>

      <section className="glazed-mobile-band"><div className="glazed-wrap glazed-section glazed-mobile-layout"><div><p className="glazed-label">06 / RESPONSIVE BY DESIGN</p><h2>A shop that fits in your hand.</h2><p>On a phone, the full-size navigation becomes a compact menu while shopping and cart actions remain visible. Product browsing uses a two-column grid, keeping the pottery and its details easy to scan.</p><a className="glazed-button" href={live} target="_blank" rel="noreferrer">Visit Glazed Pottery Shop ↗</a></div><div className="glazed-phones"><figure><Shot name="home-mobile" alt="Mobile Glazed homepage with logo, pottery video, headline, and shop button" width={390} height={844} /><figcaption>Mobile storefront</figcaption></figure><figure><Shot name="collection-mobile" alt="Mobile collection grid with paired pottery product cards, prices, and quick add actions" width={390} height={844} /><figcaption>Mobile collection</figcaption></figure></div></div></section>

      <section className="glazed-wrap glazed-section glazed-result"><p className="glazed-label">THE COMPLETED PROJECT</p><h2>A place for the pottery<br />and the person behind it.</h2><p>Glazed now has a live, independent storefront that connects Mandy’s work, studio story, local presence, and online shopping. It gives customers a direct way to discover and buy handmade pieces while providing a foundation for the shop to keep growing.</p><a className="glazed-button" href={live} target="_blank" rel="noreferrer">See the finished website ↗</a></section>
    </main><StudioFooter />
  </div>;
}
