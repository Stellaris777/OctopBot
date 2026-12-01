// Turns on `android:usesCleartextTraffic` for every build type.
//
// Android 9 (API 28) blocks cleartext http/ws by default and Expo only sets the
// flag in the debug variant of the generated manifest. A self-hosted server
// reached over a plain-http LAN address therefore answers fine in
// `expo run:android` but is unreachable from a release APK: every request is
// rejected before it leaves the device, which surfaces in the UI as "cannot
// connect to server". `expo.android` has no first-class switch for this, so the
// attribute is injected through the standard config-plugin hook and therefore
// survives `expo prebuild` and the Gradle release workflow.
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

module.exports = function withUsesCleartextTraffic(config) {
  return withAndroidManifest(config, config => {
    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    mainApplication.$['android:usesCleartextTraffic'] = 'true';
    return config;
  });
};
