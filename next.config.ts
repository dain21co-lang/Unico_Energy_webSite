import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/yc11thtse", destination: "/yc11thtse/index.html", permanent: false },
      // Hanbok With Sharks lives on the GIIB address only; every other host is sent there.
      {
        source: "/hanbok/:path*",
        missing: [{ type: "host", value: "(?:www\\.)?giibhub\\.co\\.kr" }],
        destination: "https://giibhub.co.kr/hanbok/:path*",
        permanent: false,
      },
      { source: "/hanbok", destination: "/hanbok/index.html", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/yc11thtse/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/hanbok/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "giibhub.co.kr" }],
          destination: "/g0dy098g/x",
        },
      ],
      afterFiles: [
        { source: "/sim/dy-cb", destination: "/sim/dy-cb.html" },
        { source: "/sim/seobu", destination: "/sim/seobu.html" },
        { source: "/p5c9h2mj", destination: "/p5c9h2mj/index.html" },
        { source: "/f6b1y4ds", destination: "/f6b1y4ds/index.html" },
        { source: "/scprofile", destination: "/scprofile/index.html" },
        { source: "/scplan", destination: "/scplan/index.html" },
        { source: "/sinchon/haus", destination: "/sinchon/haus/index.html" },
        { source: "/sinchon/brief", destination: "/sinchon/brief/index.html" },
        { source: "/sinchon/brief/pastel", destination: "/sinchon/brief/light.html" },
        { source: "/sinchon/play", destination: "/sinchon/play/index.html" },
        { source: "/sinchon/play/en", destination: "/sinchon/play/en/index.html" },
        { source: "/dc7g2k9a", destination: "/dc7g2k9a/index.html" },
        { source: "/dc7g2k9a/roadmap", destination: "/dc7g2k9a/roadmap/index.html" },
        { source: "/2f3xu9ud", destination: "/2f3xu9ud/index.html" },
        { source: "/k4a7m2tx", destination: "/k4a7m2tx/index.html" },
        { source: "/daonvill", destination: "/daonvill/index.html" },
        { source: "/heritage", destination: "/heritage/index.html" },
        { source: "/noahs", destination: "/noahs/index.html" },
        { source: "/n7r4k2", destination: "/n7r4k2/index.html" },
        { source: "/oia", destination: "/oia/index.html" },
        { source: "/oia/en", destination: "/oia/en.html" },
        { source: "/oiahotel", destination: "/oiahotel/index.html" },
        { source: "/oia3", destination: "/oia3/index.html" },
        { source: "/gbcoop", destination: "/gbcoop/index.html" },
        { source: "/malgap", destination: "/malgap/index.html" },
      { source: "/u97yunut", destination: "/u97yunut/index.html" },
        { source: "/u97yunut/ir", destination: "/u97yunut/ir.html" },
        { source: "/u97yunut/profile", destination: "/u97yunut/profile.html" },
        { source: "/u97yunut/profile-pc", destination: "/u97yunut/profile-wide.html" },
        { source: "/oiahotel/en", destination: "/oiahotel/en.html" },
        { source: "/dongtan", destination: "/dongtan/index.html" },
        { source: "/cheongju", destination: "/cheongju/index.html" },
        { source: "/theho", destination: "/theho/index.html" },
        { source: "/kdvsxfzd", destination: "/kdvsxfzd/index.html" },
        { source: "/pq7f5b79", destination: "/pq7f5b79/index.html" },
        { source: "/gasan/m4r9", destination: "/gasan/m4r9/index.html" },
        { source: "/seobu/m", destination: "/seobu/m/index.html" },
        { source: "/pqw8nt7/m", destination: "/haeyeon/m/profile.html" },
        { source: "/pqw8nt7/m/ir", destination: "/haeyeon/m/ir.html" },
      ],
    };
  },
};

export default nextConfig;
