// Stand-in for the apoorved.com hub: www goes to the bare domain, and the home page goes to the portfolio.
const ROBOTS = "User-agent: *\nAllow: /\n\nSitemap: https://apoorved.com/portfolio/sitemap.xml\n";

const home = {
  fetch(request) {
    const url = new URL(request.url);
    if (url.hostname === "www.apoorved.com") {
      url.hostname = "apoorved.com";
      return Response.redirect(url.href, 301);
    }
    if (url.pathname === "/robots.txt") {
      return new Response(ROBOTS, { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    // Temporary (302), so browsers don't remember it once the hub takes over this address.
    if (url.pathname === "/") return Response.redirect(`${url.origin}/portfolio/${url.search}`, 302);
    return new Response("Not found", { status: 404 });
  },
};

export default home;
