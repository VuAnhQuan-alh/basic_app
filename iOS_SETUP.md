# iOS Setup Guide for macOS

## Prerequisites

### System Requirements
- macOS 12 or later
- iPhone (real device) or iOS Simulator
- Xcode 15 or later
- Node.js 18+ and pnpm
- Apple Developer Account (free or paid)

### Verify Prerequisites
```bash
# Check Node.js version (should be 18+)
node --version

# Check pnpm version
pnpm --version

# Check Xcode is installed
xcode-select --print-path

# Install command line tools if needed
xcode-select --install  # If Xcode not installed
```

---

## Step 1: Install All Tools

### 1.1 Install Node.js + pnpm (if not already installed)
```bash
# Using Homebrew
brew install node
brew install pnpm

# Verify installation
node --version  # v18+ recommended
pnpm --version
```

### 1.2 Install Xcode from App Store
- Open App Store
- Search for "Xcode"
- Click Install (will be ~12GB)
- Wait for completion

### 1.3 Accept Xcode License
```bash
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
sudo xcodebuild -license accept
```

### 1.4 Install CocoaPods (if needed)
```bash
sudo gem install cocoapods
pod --version
```

---

## Step 2: Project Setup

### 2.1 Navigate to Project
```bash
cd /Volumes/sandisk/media/docs/themes/basic-app/ios-app
```

### 2.2 Install Dependencies
```bash
pnpm install
```

### 2.3 Install iOS Pod Dependencies
```bash
cd ios
pod install
cd ..
```

### 2.4 Create .env File
```bash
cp .env.example .env

# Edit .env with your settings:
# - Update APPLE_BUNDLE_ID to your bundle ID
# - Update APPLE_TEAM_ID from Apple Developer
```

---

## Step 3: Configure Apple Sign In

### 3.1 Create App ID in Apple Developer
1. Go to [developer.apple.com](https://developer.apple.com)
2. Login with your Apple ID
3. Go to **Certificates, IDs & Profiles**
4. Click **Identifiers** → **+** (New ID)
5. Select **App IDs**
6. Fill in details:
   - **Description**: Basic App
   - **Bundle ID**: `com.yourname.basicapp`
7. Under **Capabilities**, enable:
   - ✅ **Sign in with Apple**
8. Click **Register**

### 3.2 Create Provisioning Profile
1. Go to **Provisioning Profiles**
2. Click **+** to create new profile
3. Select **iOS App Development**
4. Select your App ID
5. Select your certificate
6. Select your device
7. Name it (e.g., "Basic App Dev")
8. Download and double-click to install

### 3.3 Update Bundle ID in Project
Edit `app.json`:
```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.yourname.basicapp"
    }
  }
}
```

---

## Step 4: Connect iPhone and Setup

### 4.1 Connect iPhone to Mac
1. Plug iPhone into Mac via USB-C cable
2. Unlock iPhone
3. Allow computer to access iPhone (tap "Trust")
4. In Xcode: **Window** → **Devices and Simulators**
5. Verify your phone appears and says "Connected"

### 4.2 Trust Developer Certificate on iPhone
1. On iPhone: **Settings** → **General** → **VPN & Device Management**
2. Under **Developer App**, tap your developer certificate
3. Tap **Trust "Your Developer Name"**
4. Confirm by tapping **Trust** again

### 4.3 Enable Developer Mode (iOS 16+)
1. On iPhone: **Settings** → **Privacy & Security**
2. Scroll to bottom, enable **Developer Mode**
3. Restart iPhone

---

## Step 5: Build and Run

### 5.1 Start Development Server
```bash
pnpm start

# You should see:
# Expo ready at http://localhost:8081
# Ready to accept connections at http://192.168.x.x:8081
```

### 5.2 Build for iOS Device
```bash
# Keep previous terminal running, open new terminal

# Option 1: Direct run on connected device
pnpm ios

# Option 2: Using Expo CLI
i  # Press 'i' in terminal running pnpm start
```

### 5.3 What to Expect
- Xcode will open and build the project (1-2 minutes)
- iPhone screen may show "Dependable, not tested" warning - this is normal
- App will automatically install and launch on iPhone
- You'll see the Auth Screen

### 5.4 Test the App
1. Tap "Sign In with Apple"
2. On the FaceID/Passcode prompt, complete authentication
3. Verify you see the Home Screen
4. Toggle dark mode to see theme switch
5. Tap "Sign Out" to return to Auth Screen

---

## Step 6: Troubleshooting

### Problem: App Won't Install
**Solution:**
```bash
# Clean and rebuild
pnpm start -- --clear
pnpm ios
```

### Problem: Apple Sign In Fails Immediately
**Causes & Solutions:**
1. ✅ Bundle ID doesn't match Developer account
   - Check `app.json` bundleIdentifier
   - Verify it matches exact ID in Apple Developer

2. ✅ Certificate not trusted
   - Go to iPhone Settings → VPN & Device Management
   - Tap your certificate and trust it

3. ✅ Developer Mode not enabled
   - Settings → Privacy & Security → Developer Mode
   - Restart iPhone after enabling

### Problem: Build Fails with "Code Signing"
**Solution:**
```bash
# Let Xcode handle signing automatically
# OR manually in Xcode:
# 1. Open project in Xcode
# 2. Select project → Signing & Capabilities
# 3. Select your team
# 4. Select your provisioning profile
```

### Problem: "Watch folder already running"
**Solution:**
```bash
# Kill existing processes
killall -9 expo
killall -9 node

# Then start fresh
pnpm start -- --clear
```

### Problem: Device Not Appearing in Xcode
**Solution:**
```bash
# Disconnect and reconnect phone
# Or restart Xcode and try again

# Check if connected:
xcrun xcode-select --print-path
```

---

## Step 7: Production Build (Optional)

### 7.1 Using EAS Build (Recommended)
```bash
# Install EAS CLI
pnpm add -g eas-cli

# Login to Expo account
eas login

# Build for TestFlight
eas build --platform ios

# Build for App Store
eas build --platform ios --auto-submit
```

### 7.2 Manual Build with Xcode
```bash
# Generate production build
pnpm ios -- --configuration Release

# Then use Xcode to upload to App Store
```

---

## Development Workflow

### Daily Workflow
```bash
# Terminal 1: Start dev server
pnpm start

# Terminal 2: Run on device
pnpm ios

# Make code changes, save file
# App hot-reloads automatically on device
```

### Making Changes
1. Edit files in `src/`
2. Save file
3. Changes reflect on iPhone within seconds
4. Use console logs to debug: `console.log('message')`

### Debugging
```bash
# Open Expo DevTools
# Press 'd' in terminal during pnpm start

# View logs:
# Press 'j' - JavaScript logs
# Press 'n' - Native logs
```

---

## Useful Development Commands

```bash
# Start dev server
pnpm start

# Run on iOS device
pnpm ios

# Run on iOS simulator (if you have one)
pnpm ios -- --simulator

# Reset Metro cache
pnpm start -- --reset-cache

# Reinstall Pods when native deps changed
cd ios && pod install && cd ..


## Step 8: Git Ignore after iOS init/prebuild

After generating native iOS files, make sure these folders are ignored:

- `ios/Pods/`
- `ios/build/`
- `ios/vendor/`
- `ios/.symlinks/`
- `ios/DerivedData/`
- `ios/**/xcuserdata/`

Keep source files tracked (for example: `ios/Podfile`, `ios/IOSApp/*`, `ios/*.xcodeproj`).
# Clear cache and restart
npm start -- --clear

# Check TypeScript errors
tsc --noEmit

# Check for lint errors
npm run lint

# View console logs
expo start --localhost

# Eject from Expo (not recommended)
expo prebuild
```

---

## Installing Additional Dependencies

### Adding a Package
```bash
npm install package-name
```

### Adding Native Modules
```bash
eas build # Rebuilds with new native module

# Or locally:
npm install package-name
expo install package-name  # Installs correct version
npm start -- --clear
```

---

## Apple Developer Account

### Free Account (Limited)
- Deploy to 1 device per app
- Certificate expires yearly
- Basic app testing

### Paid Account ($99/year)
- Unlimited test devices
- TestFlight for beta testing
- App Store distribution
- Multiple app IDs

---

## Quick Reference

| Task | Command |
|------|---------|
| Start dev | `npm start` |
| Run on device | `npm run ios` |
| Install deps | `npm install` |
| Clear cache | `npm start -- --clear` |
| Check types | `tsc --noEmit` |
| Open Xcode | `xed ios` |
| View logs | Press 'd' during `npm start` |
| Kill processes | `killall -9 node expo` |

---

## Common File Locations

```bash
# Project root
/Volumes/sandisk/media/docs/themes/basic_app

# iOS native files
./ios/

# Source code
./src/

# Configuration
app.json
tsconfig.json
babel.config.js
metro.config.js
```

---

## Resources

- 📱 [Apple Developer](https://developer.apple.com)
- 🏠 [Expo Documentation](https://docs.expo.dev)
- 🍎 [React Native](https://reactnative.dev)
- 🔐 [Sign in with Apple](https://developer.apple.com/sign-in-with-apple)
- 🛠️ [Xcode Help](https://help.apple.com/xcode)

---

## Support

If you encounter issues:
1. Check error message in terminal
2. Check iPhone Settings (Developer Mode, Trust, etc.)
3. Verify bundle ID matches Apple Developer account
4. Try `npm start -- --clear` to reset
5. Check official documentation links above
6. Try rebuilding: `npm run ios`

---

**Next Steps:**
- See [GETTING_STARTED.md](GETTING_STARTED.md) for project setup
- See [DEVELOPMENT.md](DEVELOPMENT.md) for development patterns
- Check [README.md](README.md) for project overview

Good luck! 🚀
