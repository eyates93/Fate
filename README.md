# Fate

Dating through serendipity — not the inbox.

Fate is an iOS app (Expo / React Native) where you like people you’d actually want to meet in person. When you’re out, you can optionally share location and see where those people are gathering. Partner venues (“Fate Associates”) reward real-world meetups with a one-time welcome offer.

## Concept

1. **Profile + discover** — deeper interests, swipe/like people you’d meet in the wild  
2. **No chat-first loop** — mutual interest unlocks proximity, not a message thread  
3. **Opt-in location** — turn sharing on when you’re out; see gold dots for people you’ve liked who are nearby  
4. **Fate Associates** — cafés, bars, and lounges attract pairs; claim a one-drink / welcome offer together  

## App (iOS)

```bash
cd fate-app
npm install
npx expo start
```

Then press `i` for iOS Simulator (macOS + Xcode), or scan the QR code with **Expo Go** on a physical iPhone.

### Demo flows

| Screen | What to try |
|--------|-------------|
| Welcome | Brand intro → Begin |
| Discover | Like / Pass profiles (some likes become mutual) |
| Nearby | Toggle **Share my location** to reveal dots on the map |
| Venues | Open a partner, enter code e.g. `FATE-LANTERN` (needs a mutual match) |
| You | See likes, mutuals, and sharing status |

### Design

Dreamy **golden-hour dusk** — warm peach surfaces, honey gold + dusk purple accents, lightly astrology-aligned (stars / chance) without being a horoscope app. Logo directions and palette notes live in [fate-app/DESIGN.md](fate-app/DESIGN.md).

### Stack

- Expo SDK 54 + Expo Router (App Store Expo Go compatible)  
- TypeScript + Zustand  
- `react-native-maps` + `expo-location`  
- Cormorant Garamond + Outfit  

## Repo layout

```
fate-app/          Expo iOS client
README.md          This file
```
