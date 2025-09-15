OriginClone (Expo React Native)

What’s included
- Dark, glassy UI theme and components
- 5 tabs: Home, Spend, Invest, Forecast, More
- Custom blurred tab bar with floating plus action
- AI Advisor bottom sheet with suggestions and input
- Reusable GlassCard, Hero banner, BenefitItem components

How to run
1) Install Expo and deps (recommended: use `expo install` to match versions):

   npm i -g expo-cli  # if needed
   npm i
   npx expo install @react-navigation/native @react-navigation/bottom-tabs react-native-safe-area-context react-native-screens @expo/vector-icons expo-blur expo-linear-gradient expo-status-bar

2) Start the app:

   npm run start

Notes
- Fonts use platform defaults; feel free to add Playfair Display/Inter via `expo-google-fonts` for closer typography.
- The AI Advisor is a local UI-only bottom sheet (no backend). Wire it to your API where needed.
- All colors and component styles live under `src/theme/colors.ts` and `src/components/*`.

