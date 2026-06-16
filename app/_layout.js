// app/_layout.js
// This is the root layout — it wraps every screen in the app.
// Think of it as the frame that holds all your screens together.

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#000',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    />
  );
}
