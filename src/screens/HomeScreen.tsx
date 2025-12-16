import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { RootStackParamList } from '../navigation/types';
import { firebaseApp } from '../services/firebase';
import { useTheme } from '../theme/ThemeProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useTheme();

  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>RN Firebase</Text>
        <Text style={[styles.subtitle, { color: theme.colors.mutedText }]}>
          {`Firebase app: ${firebaseApp.name}`}
        </Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          title="Go to Login"
          onPress={() => navigation.navigate('Login')}
          testID="nav-login"
        />
        <View style={styles.spacer} />
        <PrimaryButton
          title="Go to Settings"
          onPress={() => navigation.navigate('Settings')}
          testID="nav-settings"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    gap: 6,
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
  },
  actions: {
    flex: 1,
    justifyContent: 'center',
  },
  spacer: {
    height: 12,
  },
});
