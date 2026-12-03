
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [savedContent, setSavedContent] = useState('');

  function handleSave() {
    const value = inputValue.trim();

    if (value === '') {
      return;
    }

    setSavedContent(value);
  }

  function handleClear() {
    setInputValue('');
    setSavedContent('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>Ghi nhớ nhanh</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung"
          value={inputValue}
          onChangeText={setInputValue}
        />

        <View style={styles.buttons}>
          <View style={styles.button}>
            <Button
              title="Lưu"
              color="#2563eb"
              onPress={handleSave}
            />
          </View>

          <View style={styles.button}>
            <Button
              title="Xóa"
              color="#dc2626"
              onPress={handleClear}
            />
          </View>
        </View>

        <Text style={styles.result}>
          {savedContent
            ? `Nội dung đã lưu: ${savedContent}`
            : 'Chưa lưu nội dung'}
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#eaf0f6',
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dbe2ea',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#f8fafc',
    marginBottom: 18,
  },

  buttons: {
    flexDirection: 'row',
    gap: 12,
  },

  button: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },

  result: {
    fontSize: 17,
    color: '#334155',
    backgroundColor: '#f1f5f9',
    padding: 16,
    borderRadius: 8,
    marginTop: 22,
    textAlign: 'center',
  },
});
