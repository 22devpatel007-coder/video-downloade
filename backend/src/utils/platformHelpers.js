export function isSupportedPlatform(platform, appConfig) {
  return appConfig.supportedPlatforms.includes(platform);
}