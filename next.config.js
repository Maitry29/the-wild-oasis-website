// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       new URL(
//         "https://unpiddrvyrpfwrmokktv.supabase.co/storage/v1/object/public/cabins-images/**"
//         // "https://supabase.com/dashboard/project/unpiddrvyrpfwrmokktv/storage/files/buckets/cabin-images**"
//       ),
//     ],
//   },
// };
// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "unpiddrvyrpfwrmokktv.supabase.co",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
