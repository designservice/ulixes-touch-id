# Ulixes Touch ID

Use Touch ID or your Mac login to unlock the privacy screen in [Ulixes](https://github.com/designservice/ulixes). This optional companion works on macOS only and requires the main plugin.

[Download 1.3.1 for Mac](https://github.com/designservice/ulixes-touch-id/releases/download/1.3.1/Ulixes-Touch-ID-1.3.1.zip) · [简体中文](#使用说明)

## Setup

Requires Ulixes 1.5.87 or later for standalone unlock. Extract the ulixes-touch-id folder into `.obsidian/plugins/` in your vault and enable it in Community plugins.

On a Mac, enable **Ulixes Touch ID 1.3** and choose **Settings → Ulixes → Privacy Lock → Touch ID**. You can use Touch ID without a library password. macOS handles authentication, including the Mac login password when offered. Any fingerprint accepted for this account can unlock the interface. If you already use both options, turning off the library password requires that password and successful Mac verification. Changing a library password requires enabling Touch ID again.

With Mac-only unlock, keep the extension installed. If disabled, select **Restore Touch ID** on the lock screen, then verify with macOS. If missing, reinstall the extension and restart Obsidian. Turn off Touch ID before removing the extension or downgrading Ulixes.

For the privacy screen, the extension receives only the system authentication result. This privacy screen does not encrypt files.

## 使用说明

单独使用触控 ID 需要 Ulixes 1.5.87 或更高版本。解压后将 ulixes-touch-id 文件夹放入当前文库的 `.obsidian/plugins/` 目录，在第三方插件中启用。

在 Mac 上启用 Ulixes Touch ID 1.3 后，前往「设置 → Ulixes → 隐私锁 → 触控 ID」。可以单独使用触控 ID，也可另设文库密码。由 macOS 验证当前账户的指纹，系统提供密码选项时也可使用 Mac 登录密码。两个选项都开启时，关闭文库密码需要先输入当前文库密码，再通过 Mac 验证。更改文库密码后需重新开启触控 ID。

只使用 Mac 解锁时，请保留扩展。若扩展停用，请在锁屏点击「恢复触控 ID」并通过系统验证。若扩展缺失，请重新安装并重启 Obsidian。移除扩展或降级 Ulixes 前，请先关闭触控 ID。

文库隐私锁仅接收系统验证结果。隐私锁不加密文件。

## Source and privacy

The readable JavaScript in `main.js` is the plugin source. No build step is needed. It uses Electron on macOS for the system authentication prompt and listens for screen lock and sleep. It makes no network requests and does not read your notes, fingerprints, or Mac password. The privacy screen does not encrypt your files.

本扩展通过 macOS 系统窗口验证身份，并监听锁屏和休眠。扩展不联网，不读取文稿、指纹或 Mac 登录密码。隐私锁仅遮挡界面，不加密文库文件。

[MIT](./LICENSE)
