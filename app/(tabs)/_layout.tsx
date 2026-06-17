import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform, TouchableOpacity } from 'react-native';
import { PURPLE, ThemeProvider, useTheme } from './Themecontext';

function TabLayoutInner() {
  const { theme, colors, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: PURPLE,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: Platform.OS === 'ios' ? 84 : 62,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.6,
          textTransform: 'uppercase',
        },
        headerStyle: {
          backgroundColor: colors.bg,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 16,
          letterSpacing: 1,
          textTransform: 'uppercase',
        },
        headerRight: () => (
          <TouchableOpacity
            onPress={toggle}
            style={{
              marginRight: 16,
              width: 34,
              height: 34,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={17}
              color={PURPLE}
            />
          </TouchableOpacity>
        ),
      }}
    >
      {[
        { name: 'index', label: 'Home', icon: 'home-outline' },
        { name: 'about', label: 'About', icon: 'person-outline' },
        { name: 'skills', label: 'Skills', icon: 'code-slash-outline' },
        { name: 'projects', label: 'Projects', icon: 'folder-open-outline' },
        { name: 'contact', label: 'Contact', icon: 'mail-outline' },
      ].map(({ name, label, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title: label,
            headerShown: name === 'index' ? false : true,
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={(focused ? icon.replace('-outline', '') : icon) as any}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

export default function TabLayout() {
  return (
    <ThemeProvider>
      <TabLayoutInner />
    </ThemeProvider>
  );
}