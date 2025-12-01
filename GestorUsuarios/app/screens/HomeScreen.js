import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  KeyboardAvoidingView,
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Platform,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, addUser } from '../features/users/usersSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.users);

  const [username, setUsername] = useState('');
  const [job, setJob] = useState('');

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleAddUser = () => {
    if (!username.trim() || !job.trim()) {
      return;
    }

    const newUser = {
      username,
      job
    };

    dispatch(addUser(newUser));
    setUsername('');
    setJob('');
    
  };

  const isLoading = status === 'loading';
  const isSubmitDisabled = !username.trim() || !job.trim() || isLoading;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View style={styles.container}>
      <Text style={styles.header}>Gestor de Usuarios de Prueba</Text>

      {isLoading && <ActivityIndicator />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={items}
        keyExtractor={(item, index) =>
          item.id ? item.id.toString() : `local-${index}`
        }
        renderItem={({ item }) => {
          const name = item.username ? (item.username) : `${item.first_name} ${item.last_name}`;
          const secondary = item.job ? `Job: ${item.job}` : `Email: ${item.email}`;

          return (
            <View style={styles.card}>
              <Text style={styles.title}>{name}</Text>
              <Text>{secondary}</Text>
            </View>
          );
        }}
        ListEmptyComponent={
          !isLoading && (
            <Text style={styles.empty}>No hay usuarios.</Text>
          )
        }
      />

        <View style={styles.form}>
        <Text style={styles.formTitle}>Nuevo Usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Job (Rol/Puesto)"
          value={job}
          onChangeText={setJob}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.submitButton,
            isSubmitDisabled && styles.submitButtonDisabled,
          ]}
          onPress={handleAddUser}
          disabled={isSubmitDisabled}
          accessibilityState={{ disabled: isSubmitDisabled }}
        >
          <Text
            style={[
              styles.submitButtonText,
              isSubmitDisabled && styles.submitButtonTextDisabled,
            ]}
          >
            {isLoading ? 'Enviando...' : 'Publicar'}
          </Text>
        </TouchableOpacity>
      </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboard: { flex: 1 },
  container: { flex: 1, padding: 16, paddingTop: 40 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  card: {
    padding: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 4,
  },
  title: { fontWeight: 'bold', marginBottom: 4 },
  empty: { textAlign: 'center', marginTop: 16, fontStyle: 'italic' },
  form: { marginTop: 16, paddingBottom: Platform.OS === 'android' ? 32 : 16 },
  formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 4,
    padding: 8,
    marginBottom: 8,
  },
  multiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  error: { color: 'red', marginVertical: 8 },
  submitButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#cfcfcf',
  },
  submitButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  submitButtonTextDisabled: {
    color: '#666666',
  },
});

export default HomeScreen;