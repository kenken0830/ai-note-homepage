export function parseRevenueRouteRows(source) {
  return Array.from(
    source.matchAll(
      /^\s*"([a-z0-9-]+)":\s*\{"funnel":\s*"([a-z_]+)",\s*"productId":\s*"([a-z0-9-]+)"/gm,
    ),
    ([, slug, funnel, productId]) => ({ slug, funnel, productId }),
  );
}
