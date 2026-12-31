/** @type {import('next').NextConfig} */
const nextConfig = {
  // O guia é um site estático em public/. Precisa ser redirect: com rewrite,
  // os caminhos relativos de CSS e imagens dariam 404.
  async redirects() {
    return [
      {
        source: "/crocodile",
        destination: "/crocodile/index.html",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
