// Shared by the site layout and the passport page (scripts/build-site.mjs).
export const apolloTrackerScript = `function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
o.onload=function(){window.trackingFunctions.onLoad({appId:"6a8470f7d78c1f000ce6626d"})},
document.head.appendChild(o)}initApollo();`;
