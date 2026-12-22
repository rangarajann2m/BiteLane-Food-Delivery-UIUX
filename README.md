# BiteLane — Food Delivery UI/UX

A responsive, interactive food delivery prototype. The desktop presentation includes a phone preview and a guided flow. On mobile, the app adapts to the screen.

## Run

Open `index.html` in Chrome or Edge. All images and code are included locally. No installation or API key is required.

## Try the flow

1. Browse kitchens or search for a dish.
2. Open a restaurant and add a dish. Set quantity and an optional kitchen note.
3. Review the bag. Apply `BITE10` for a demo discount.
4. Select an address and payment method, then place a demo order.
5. Watch the simulated tracking status or use **Advance demo status**.

The numbered steps on the presentation panel open each stage. Bag and checkout steps add a sample item when needed. Tracking opens a sample order if there is no order yet. **Reset demo** clears the saved prototype state.

## Design decisions

- **Audience** — People ordering a meal quickly on a phone.
- **Primary goal** — Find a kitchen, choose a meal and understand the total before checkout.
- **Navigation** — Home, Search, Bag and Orders remain visible throughout the flow.
- **Feedback** — Favorites, quantity controls, discount validation and order status provide immediate feedback.
- **Visual system** — Tomato red `#e44832`, cream `#fff6e9`, saffron `#f7d493`, espresso `#2b201d`. System sans-serif text is paired with a Georgia display accent.
- **Components** — Restaurant cards, category chips, search, bottom navigation, item sheet, quantity stepper, bill summary and tracking timeline.

## Prototype scope

Restaurant names, prices, ratings and delivery estimates are fictional. Orders, addresses and payment selection are simulated. No payment is collected and no delivery is dispatched. State is saved in browser local storage. There is no backend or Figma source file.

## GitHub Pages

Create a repository and upload `index.html`, `styles.css`, `app.js`, this README and the entire `assets` folder. In Settings → Pages, choose Deploy from a branch, select the default branch and /(root), then Save.

## Photo credits

Food photographs are served from Unsplash image URLs and bundled for offline prototype use. Check the Unsplash license before reuse. Source images:

- Bowl: https://images.unsplash.com/photo-1546069901-ba9599a7e63c
- Burger: https://images.unsplash.com/photo-1568901346375-23c9450c58cd
- Pizza: https://images.unsplash.com/photo-1565299624946-b28f40a0ae38
- Indian: https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8
- Ramen: https://images.unsplash.com/photo-1569718212165-3a8278d5f624
- Salad: https://images.unsplash.com/photo-1512621776951-a57141f2eefd
- Dessert: https://images.unsplash.com/photo-1565958011703-44f9829ba187
- Coffee: https://images.unsplash.com/photo-1509042239860-f550ce710b93

License information: https://unsplash.com/license
