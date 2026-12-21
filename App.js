// ============================================================================
// 1. IMPORTING COMPONENTS
// ============================================================================

// useState is a React Hook that remembers which Navbar item is currently active.
import { useState } from 'react';

// Core React Native components used to build the screen layout, text, and buttons.
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// StatusBar lets us control the color of the phone's top time and battery icons.
import { StatusBar } from 'expo-status-bar';

// SafeAreaProvider and SafeAreaView keep our UI away from notches and home bars.
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// Ionicons gives us clean, ready-made mobile icons for our Navbar items.
import { Ionicons } from '@react-native-vector-icons/ionicons';

// ============================================================================
// 2. NAVBAR DATA & COLORS
// ============================================================================

// Our four Navbar items. Each item has a display label and an Ionicons icon name.
const NAV_ITEMS = [
  { label: 'Home', icon: 'home' },
  { label: 'Search', icon: 'search' },
  { label: 'Notifications', icon: 'notifications' },
  { label: 'Profile', icon: 'person' },
];

// Color constants so we can easily keep active and inactive colors consistent.
const ACTIVE_COLOR = '#2563EB';   // Blue for the selected Navbar item
const INACTIVE_COLOR = '#9CA3AF'; // Light gray for unselected Navbar items

// ============================================================================
// 3. MAIN APP COMPONENT
// ============================================================================

export default function App() {
  // activeTab stores the name of the selected item (starts with 'Home').
  // setActiveTab is the function we call when a student presses a different item.
  const [activeTab, setActiveTab] = useState('Home');

  return (
    // SafeAreaProvider is required once at the root so SafeAreaView knows screen insets.
    <SafeAreaProvider>
      {/* SafeAreaView creates our clean white screen container */}
      <SafeAreaView style={styles.screen}>
        {/* Make the phone's status bar text dark so it is visible on the white background */}
        <StatusBar style="dark" />

        {/* -------------------- HEADER SECTION -------------------- */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My First App</Text>
        </View>

        {/* ----------------- MAIN CONTENT SECTION ----------------- */}
        {/* flex: 1 makes this white area stretch and push the Navbar to the bottom */}
        <View style={styles.content}>
          <Text style={styles.contentTitle}>{activeTab}</Text>
          <Text style={styles.contentSubtitle}>
            Tap any item in the Navbar below to switch tabs.
          </Text>
        </View>

        {/* ----------------- BOTTOM NAVBAR SECTION ---------------- */}
        <View style={styles.navbar}>
          {/* Loop through our 4 items and create a touchable button for each one */}
          {NAV_ITEMS.map((item) => {
            // Check if this button matches the currently active tab
            const isActive = activeTab === item.label;

            // Choose blue when active, or light gray when inactive
            const itemColor = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

            return (
              <TouchableOpacity
                key={item.label}
                style={[styles.navItem, isActive ? styles.activeNavItem : null]}
                onPress={() => setActiveTab(item.label)}
                activeOpacity={0.7}
              >
                {/* Icon placed ABOVE the label */}
                <Ionicons name={item.icon} size={24} color={itemColor} />

                {/* Label placed BELOW the icon */}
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

// ============================================================================
// 4. STYLES (React Native Flexbox + StyleSheet.create)
// ============================================================================

const styles = StyleSheet.create({
  // Full-screen container: stacks Header, Content, and Navbar from top to bottom
  screen: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
  },

  // Simple top header bar displaying "My First App"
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

  // Clean white middle area that fills remaining space above the Navbar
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

  // Bottom Navbar container: places the 4 items side by side in a row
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

  // Each individual Navbar button: stacks the icon ABOVE the text label
  navItem: {
    flex: 1,
    height: 56,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    borderRadius: 14,
  },

  // Soft blue background tint behind the currently active Navbar item
  activeNavItem: {
    backgroundColor: '#EFF6FF',
  },

  // Text label under each icon
  navLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '500',
  },

  // Slightly bolder label when active
  activeNavLabel: {
    fontWeight: '700',
  },
});
