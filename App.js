import React from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  View,
  TextInput,
  Image,
  Button,
  Alert
} from 'react-native';

export default function App() {

  const handlePress = () => {
    Alert.alert("Успешно!", "Данные отправлены");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        <Text style={styles.title}>Профиль студента</Text>

        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.image}
        />

        <TextInput
          style={styles.input}
          placeholder="Введите имя"
        />

        <TextInput
          style={styles.input}
          placeholder="Введите группу"
        />

        <Button
          title="Отправить"
          onPress={handlePress}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});