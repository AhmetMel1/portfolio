/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // Keep the old CV link working: it now points to the English CV.
        source: '/ahmetmelihtemiz.pdf',
        destination: '/cv/Ahmet_Melih_Temiz_CV_EN.pdf',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
