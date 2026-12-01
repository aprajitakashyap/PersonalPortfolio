// OpenNext Cloudflare configuration.
// This site is fully static, so the build-time static-assets incremental cache
// is enough. Cache interception avoids booting the Next server and its page JS
// on cache hits, which cuts cold-start latency for prerendered routes.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
