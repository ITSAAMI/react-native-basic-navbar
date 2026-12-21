# Basic Bottom Navbar Guide (React Native + Expo)

A simple, beginner-friendly guide to creating and styling an interactive bottom Navbar in **one `App.js` file**.

---

## What You Will Build

```text
┌────────────────────────────────────┐
│            My First App            │  ← Simple Header
├────────────────────────────────────┤
│                                    │
│                Home                │  ← Clean White Screen
│   Tap any item in the Navbar...    │
│                                    │
│  ┌──────────────────────────────┐  │
│  │  🏠     🔍     🔔      👤    │  │  ← Bottom Navbar (4 items)
│  │ Home  Search Notif.. Profile │  │     Active = Blue (#2563EB)
│  └──────────────────────────────┘  │     Inactive = Light Gray (#9CA3AF)
└────────────────────────────────────┘
```

**Goal:** Tap any item (**Home**, **Search**, **Notifications**, **Profile**) and watch its icon and text turn **blue** while the others stay **light gray**.

---

## Step 1: Create the Project & Install Packages

Open your terminal and run these commands one by one:

```bash
# 1. Create a blank Expo app
npx create-expo-app@latest app_sample --template blank

# 2. Go inside the project folder
cd app_sample

# 3. Install icons, font support, and safe-area helper
npx expo install @react-native-vector-icons/ionicons expo-font react-native-safe-area-context
```

> **Note:** If you are already inside this `app_sample` project folder, everything is already installed — you can skip straight to Step 8 to run it!

---

## Step 2: Import the Components

Open `App.js` and add these imports at the top:

```javascript
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
```

- `useState` — Remembers which tab is currently selected.
- `View` — A box used to arrange items on the screen.
- `Text` — Displays words on the screen.
- `TouchableOpacity` — A button you can tap.
- `StyleSheet` — Holds all your styles cleanly.
- `StatusBar` — Sets the phone's top time/battery icons to dark.
- `SafeAreaProvider` & `SafeAreaView` — Keeps the UI clear of notches and bottom swipe bars.
- `Ionicons` — Gives ready-made icons (`home`, `search`, `notifications`, `person`).

---

## Step 3: Define the 4 Navbar Items & Colors

Create a simple list for the 4 tabs and two color variables:

```javascript
const NAV_ITEMS = [
  { label: 'Home', icon: 'home' },
  { label: 'Search', icon: 'search' },
  { label: 'Notifications', icon: 'notifications' },
  { label: 'Profile', icon: 'person' },
];

const ACTIVE_COLOR = '#2563EB';   // Blue for active item
const INACTIVE_COLOR = '#9CA3AF'; // Light gray for inactive items
```

---

## Step 4: Manage the Active Tab with `useState`

Inside `App()`, create one state variable that starts on `'Home'`:

```javascript
const [activeTab, setActiveTab] = useState('Home');
```

- `activeTab` tells us which tab is selected right now.
- `setActiveTab('Search')` changes the selected tab when a button is pressed.

---

## Step 5: Build the Screen Layout

Divide the screen into 3 stacked boxes (Header → Content → Navbar):

```jsx
<SafeAreaProvider>
  <SafeAreaView style={styles.screen}>
    <StatusBar style="dark" />

    {/* 1. Header */}
    <View style={styles.header}>
      <Text style={styles.headerTitle}>My First App</Text>
    </View>

    {/* 2. White Content Area (flex: 1 pushes Navbar to the bottom) */}
    <View style={styles.content}>
      <Text style={styles.contentTitle}>{activeTab}</Text>
      <Text style={styles.contentSubtitle}>
        Tap any item in the Navbar below to switch tabs.
      </Text>
    </View>

    {/* 3. Bottom Navbar (added in Step 6) */}
  </SafeAreaView>
</SafeAreaProvider>
```

---

## Step 6: Create Navbar Buttons & Handle Presses

Loop over `NAV_ITEMS` to display each icon **above** its label, and update `activeTab` on press:

```jsx
<View style={styles.navbar}>
  {NAV_ITEMS.map((item) => {
    const isActive = activeTab === item.label;
    const itemColor = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

    return (
      <TouchableOpacity
        key={item.label}
        style={[styles.navItem, isActive ? styles.activeNavItem : null]}
        onPress={() => setActiveTab(item.label)}
        activeOpacity={0.7}
      >
        {/* Icon on top */}
        <Ionicons name={item.icon} size={24} color={itemColor} />

        {/* Label below */}
        <Text
          style={[
            styles.navLabel,
            { color: itemColor },
            isActive ? styles.activeNavLabel : null,
          ]}
          numberOfLines={1}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  })}
</View>
```

**How tapping works:**
1. User taps **Profile**.
2. `onPress` calls `setActiveTab('Profile')`.
3. `isActive` becomes `true` for Profile → icon & text turn **blue**.
4. `isActive` becomes `false` for the other 3 → icons & text turn **light gray**.

---

## Step 7: Style with React Native Flexbox

Add `StyleSheet.create()` at the bottom of `App.js`. Here is a quick cheat sheet of every style property used:

| Style Property | Simple Meaning | Example in Our App |
| :--- | :--- | :--- |
| `StyleSheet.create()` | Keeps all styles in one organized object | `const styles = StyleSheet.create({...})` |
| `backgroundColor` | Box fill color | `'#FFFFFF'` (white screen), `'#EFF6FF'` (active tint) |
| `color` | Text or icon color | `'#2563EB'` (blue), `'#9CA3AF'` (light gray) |
| `padding` | Space **inside** a box | `padding: 8` inside `navbar` |
| `margin` | Space **outside** a box | `margin: 12` around `navbar` |
| `borderRadius` | Rounded corners | `borderRadius: 20` on `navbar` |
| `width` & `height` | Box size | `width: '100%'`, `height: 60` on `header` |
| `flexDirection` | `'column'` (top-to-bottom) or `'row'` (side-by-side) | `'row'` on `navbar`, `'column'` on `navItem` |
| `justifyContent` | Aligns items along `flexDirection` | `'space-around'` spreads the 4 tabs evenly |
| `alignItems` | Aligns items across `flexDirection` | `'center'` centers every icon above its label |

---

## Step 8: Run the App

Start the Expo dev server from your project folder:

```bash
npx expo start
```

1. Open **Expo Go** on your Android phone (or the Camera app on iPhone).
2. Scan the QR code shown in your terminal.
3. Tap each Navbar button to test it!

---

## Complete Runnable `App.js`

```javascript
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const NAV_ITEMS = [
  { label: 'Home', icon: 'home' },
  { label: 'Search', icon: 'search' },
  { label: 'Notifications', icon: 'notifications' },
  { label: 'Profile', icon: 'person' },
];

const ACTIVE_COLOR = '#2563EB';
const INACTIVE_COLOR = '#9CA3AF';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />

        <View style={styles.header}>
          <Text style={styles.headerTitle}>My First App</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.contentTitle}>{activeTab}</Text>
          <Text style={styles.contentSubtitle}>
            Tap any item in the Navbar below to switch tabs.
          </Text>
        </View>

        <View style={styles.navbar}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.label;
            const itemColor = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

            return (
              <TouchableOpacity
                key={item.label}
                style={[styles.navItem, isActive ? styles.activeNavItem : null]}
                onPress={() => setActiveTab(item.label)}
                activeOpacity={0.7}
              >
                <Ionicons name={item.icon} size={24} color={itemColor} />
                <Text
                  style={[
                    styles.navLabel,
                    { color: itemColor },
                    isActive ? styles.activeNavLabel : null,
                  ]}
                  numberOfLines={1}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
  },
  header: {
    width: '100%',
    height: 60,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  contentTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },
  contentSubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 72,
    margin: 12,
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  navItem: {
    flex: 1,
    height: 56,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    borderRadius: 14,
  },
  activeNavItem: {
    backgroundColor: '#EFF6FF',
  },
  navLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '500',
  },
  activeNavLabel: {
    fontWeight: '700',
  },
});
```

---

## Quick Practice for Students

1. **Change active color:** Update `ACTIVE_COLOR` to `'#0284C7'` and check the result.
2. **Test corner roundness:** Change `borderRadius: 20` on `navbar` to `0` or `35`.
3. **Add a 5th tab:** Add `{ label: 'Settings', icon: 'settings' }` to `NAV_ITEMS` and see how `flex: 1` resizes everything automatically.
