# YuuZ All Projects

Static Vercel portal. Four main tabs: Home (/), APK (/apk), Website (/website), Dev (/dev). Legacy routes /projects, /downloads, /creators and /support remain accessible through the route controller. Creator directory is retained in Dev. APK catalogue lists three existing release/download links; Website lists all five existing sites including APK portals, explicitly labeled. Original uploaded GIF remains unchanged. Intro uses kinetic thrown letters once per browsing session and honors reduced motion. CSS and native View Transitions support motion across pages.

V7: all websites appear directly, without search or category filters. Page motion uses a short cancellable exit followed by staggered entrance animations; decorative lighting is limited to fine pointers and reduced motion is respected.

V8: removed duplicate project logo strip from Dev; desktop uses header navigation, two-column home and developer layouts, and wider catalogues. Mobile keeps the existing navigation and visual style. Original GIF and links remain unchanged.

V11: custom six-blade rotating vortex between tabs, with a 340ms cover and 380ms reveal; route changes happen at full coverage. Fast repeat taps cancel previous animations, reduced-motion users navigate immediately. No external animation assets or dependencies.

V12: fixed header and navbar remain visible while the document scrolls. ResizeObserver measures the header and reserves space above content; scroll padding tracks header height. Existing Vortex transition and mobile/desktop layouts are preserved.
