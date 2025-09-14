# CoinPay Fintech App

## Process Overview

1. **Screen Planning & Structure**

   - Identified all required flows and screens: Splash, Onboarding, Registration, Account Setup, Account Verification, Pin Setup, Welcome, Login, Add Card, Home (Tab), Send, Receive, Spending, Support, Profile, and 404.
   - Created a dedicated folder and `index.tsx` file for each screen under `app/screens/` for modularity and scalability.

2. **Component Scaffolding**

   - Scaffolded each screen as a functional React component using React Native.
   - Used Expo vector icons for a modern, consistent UI across all screens.

3. **Navigation Planning**

   - Planned to use React Navigation for stack and tab navigation, including 404 handling for unknown routes.

4. **Manual Edits**
   - Some screens were manually refined for design, icon choice, or layout improvements after initial scaffolding.

## Challenges Encountered

- **Icon Name Issues:**

  - Not all icon names in Expo vector icons match the expected names (e.g., `adduser` is not valid for AntDesign; used `user` instead).
  - Solution: Checked the available icon names and replaced with valid ones.

- **Component Consistency:**

  - Ensured all screens followed a consistent style and structure for maintainability.

- **Navigation Not Yet Implemented:**
  - The navigation structure (stack/tab) is planned but not yet set up. This will connect all screens and handle the 404 page.

## Next Steps

- Implement navigation using React Navigation.
- Add real data and business logic to each screen.
- Polish UI/UX for production readiness.
