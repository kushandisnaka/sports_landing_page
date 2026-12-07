# Jagath Sports Massage Center

Responsive React + Vite website built with the centre's supplied logo, photographs, videos and massage menu.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Business details to confirm

Edit `src/config/business.ts` before publishing:

- Add the official Instagram, Facebook and Google Business Profile URLs.
- Add the direct Google review URL.
- Add a confirmed Google Maps directions URL and embed URL. The map stays off until an embed URL is supplied.
- Confirm the exact address/pin and opening hours.
- Confirm public-use permission for customer photos and videos. The video gallery is hidden until `customerVideoPermissionConfirmed` is set to `true`.

The supplied regional location text is Pelena, Weligama. The exact address and map pin were not included, so directions currently use a Google Maps search rather than a location embed. No ratings or customer review quotes are fabricated.

The source flyer lists prices in Rs. and the menu is maintained in `src/data/services.ts`. Keep the video assets in `public/media/`; `centre-video-2.mp4` was left out of the public gallery because its preview shows a customer.

The hero uses a compressed copy of the supplied `sport.mp4` (1280 × 720, H.264, about 29 seconds, 3.49 MB; the supplied original is preserved). It plays muted while visible on larger screens, pauses off-screen, and uses the treatment-room photo as its poster. On small screens and with reduced motion, it stays on the poster until the visitor chooses Play. The inline Play/Pause control is keyboard accessible.

Replace `YOUR-DOMAIN.example` in `public/sitemap.xml` with the production domain before launch.
