import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';

export default function SecuritySettings() {
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Security Settings</Text>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Enable Biometric Login</Text>
        <Switch
          value={isBiometricEnabled}
          onValueChange={setIsBiometricEnabled}
        />
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Enable 2FA</Text>
        <Switch
          value={is2FAEnabled}
          onValueChange={setIs2FAEnabled}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingText: {
    fontSize: 16,
  },
});