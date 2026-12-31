/** @type {import('next').NextConfig} */
const nextConfig = {
  // O guia é um site estático em public/, servido em /crocodile sem o
  // index.html na URL. Por isso os caminhos de CSS, imagens etc. dentro dele
  // precisam ser absolutos (/crocodile/img/...); relativos dariam 404.
  async redirects() {
    return [
      {
        source: "/crocodile/index.html",
        destination: "/crocodile",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [{ source: "/crocodile", destination: "/crocodile/index.html" }];
  },
};

module.exports = nextConfig;
