import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const favoriteFoods = [
  { id: 'adobo', name: '1. Adobo' },
  { id: 'sinigang', name: '2. Sinigang' },
  { id: 'lechon', name: '3. Lechon' },
  { id: 'halo-halo', name: '4. Halo-halo' },
  { id: 'pancit', name: '5. Pancit' },
];

const lightColors = {
  background: '#F3F6FB',
  surface: '#FFFFFF',
  text: '#172033',
  secondaryText: '#596579',
  border: '#DCE3ED',
  inputBackground: '#FFFFFF',
  accent: '#356AE6',
  pressed: '#244DB0',
  foodBackground: '#F7F9FC',
};

const darkColors = {
  background: '#111827',
  surface: '#1F2937',
  text: '#F3F4F6',
  secondaryText: '#C1CAD8',
  border: '#3B4758',
  inputBackground: '#182230',
  accent: '#668FF2',
  pressed: '#456AC5',
  foodBackground: '#182230',
};

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const colors = isDarkMode ? darkColors : lightColors;

  const renderFood = ({ item }) => (
    <View
      style={[
        styles.foodItem,
        {
          backgroundColor: colors.foodBackground,
          borderColor: colors.border,
        },
      ]}
    >
      <Text style={[styles.foodText, { color: colors.text }]}>{item.name}</Text>
    </View>
  );

  const listHeader = (
    <View>
      <Text style={[styles.title, { color: colors.text }]}>Input Lab</Text>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.label, { color: colors.text }]}>Your name</Text>
        <TextInput
          accessibilityLabel="Your name"
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor={colors.secondaryText}
          style={[
            styles.input,
            {
              backgroundColor: colors.inputBackground,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={name}
        />
        <Text style={[styles.greeting, { color: colors.accent }]}>
          Hello, {name}!
        </Text>

        <Text style={[styles.label, styles.ageLabel, { color: colors.text }]}>
          Age (numeric keyboard)
        </Text>
        <TextInput
          accessibilityLabel="Age (numeric keyboard)"
          keyboardType="numeric"
          onChangeText={setAge}
          placeholder="e.g. 19"
          placeholderTextColor={colors.secondaryText}
          style={[
            styles.input,
            {
              backgroundColor: colors.inputBackground,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={age}
        />
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Counter</Text>
        <View style={styles.counterRow}>
          <Button
            color={colors.accent}
            title="-"
            onPress={() => setCount((current) => current - 1)}
          />
          <Text
            accessibilityLabel={`Count ${count}`}
            style={[styles.count, { color: colors.text }]}
          >
            {count}
          </Text>
          <Button
            color={colors.accent}
            title="+"
            onPress={() => setCount((current) => current + 1)}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.resetButton,
            { backgroundColor: pressed ? colors.pressed : colors.accent },
          ]}
        >
          <Text style={styles.resetButtonText}>Reset counter (Pressable)</Text>
        </Pressable>
      </View>

      <View
        style={[
          styles.card,
          styles.settingRow,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.sectionTitle, styles.settingTitle, { color: colors.text }]}>
          Dark Mode
        </Text>
        <Switch
          accessibilityLabel="Dark Mode"
          onValueChange={setIsDarkMode}
          thumbColor="#FFFFFF"
          trackColor={{ false: '#AAB4C3', true: colors.accent }}
          value={isDarkMode}
        />
      </View>

      <View
        style={[
          styles.card,
          styles.alertCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Button
          color={colors.accent}
          title="SHOW ALERT"
          onPress={() =>
            Alert.alert('Hello!', 'You pressed the alert button.', [
              { text: 'OK' },
            ])
          }
        />
      </View>

      <Text style={[styles.sectionTitle, styles.foodsTitle, { color: colors.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView
        edges={['top', 'right', 'bottom', 'left']}
        style={[styles.safeArea, { backgroundColor: colors.background }]}
      >
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <FlatList
          contentContainerStyle={styles.listContent}
          data={favoriteFoods}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={listHeader}
          renderItem={renderFood}
          style={{ backgroundColor: colors.background }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 12,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
  },
  ageLabel: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
  },
  counterRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  count: {
    fontSize: 36,
    fontWeight: '700',
    minWidth: 80,
    textAlign: 'center',
  },
  resetButton: {
    alignItems: 'center',
    borderRadius: 10,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  settingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  settingTitle: {
    marginBottom: 0,
  },
  alertCard: {
    paddingVertical: 8,
  },
  foodsTitle: {
    marginTop: 8,
    marginBottom: 10,
  },
  foodItem: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  foodText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
