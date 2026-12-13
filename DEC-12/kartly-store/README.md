# Kartly - Angular retail store

Run it:

    npm install
    npm start        # http://localhost:4200

Structure (src/app):
- services/product.service.ts  -> static product data (all components import from here)
- services/cart.service.ts     -> cart state (signals)
- components/: header, search-box, home, products, product-card, about, contact (template-driven form), cart, payment, footer
