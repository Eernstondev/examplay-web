import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "com.ernstondev.examplay",
        sha256_cert_fingerprints: [
          // Clé de signature Google Play App Signing (celle qui signe réellement les APK distribués).
          "9F:45:E6:F9:28:1F:2E:9F:70:21:88:80:E3:DF:EF:14:CF:53:A6:3A:74:5F:B1:C3:3C:60:AC:CF:CC:F2:2F:CB",
          // Ancienne empreinte (clé d'upload EAS) : gardée au cas où, sans effet si inutilisée.
          "48:25:4A:F4:77:1A:30:5A:F3:41:16:7D:00:DD:87:F4:42:1F:D3:6E:82:F3:A2:9C:27:57:4C:B7:64:C1:A7:28",
        ],
      },
    },
  ]);
}
