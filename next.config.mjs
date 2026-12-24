// The site is exported as plain files, so it can be hosted almost anywhere.
export default { output: 'export', basePath: process.env.NEXT_PUBLIC_BASE ?? '', trailingSlash: true, images: { unoptimized: true }, devIndicators: false, turbopack: { root: import.meta.dirname } };
