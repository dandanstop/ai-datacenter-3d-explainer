const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

export const config = {
  cleanUrls: true,
  trailingSlash: false,
  rewrites: [
    {
      source: "/datacenter-3d",
      destination: "/"
    },
    {
      source:
        "/card/:slug([23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz]{6})",
      destination: "https://dandancard-public-production.vercel.app/card/:slug"
    }
  ],
  headers: isPreviewDeployment
    ? [
        {
          source: "/(.*)",
          headers: [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow"
            }
          ]
        }
      ]
    : []
};
