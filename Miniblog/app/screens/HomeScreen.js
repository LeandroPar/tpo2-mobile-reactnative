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
import { fetchPosts, addPost } from '../features/posts/postsSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.posts);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    // Al montar, obtener publicaciones
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleAddPost = () => {
    if (!title.trim() || !body.trim()) {
      // Acá podrían mostrar un Toast/Alert en la consigna
      return;
    }

    const newPost = {
      title,
      body,
      userId: 1, // Dummy
    };

    dispatch(addPost(newPost));

    // Limpiar formulario
    setTitle('');
    setBody('');
  };

  const isLoading = status === 'loading';
  const isSubmitDisabled = !title.trim() || !body.trim() || isLoading;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View style={styles.container}>
      <Text style={styles.header}>MiniBlog de Clases</Text>

      {isLoading && <ActivityIndicator />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={items}
        keyExtractor={(item, index) =>
          item.id ? item.id.toString() : `local-${index}`
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading && (
            <Text style={styles.empty}>No hay publicaciones todavía.</Text>
          )
        }
      />

        <View style={styles.form}>
        <Text style={styles.formTitle}>Nueva publicación</Text>
        <TextInput
          style={styles.input}
          placeholder="Título"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Contenido"
          value={body}
          onChangeText={setBody}
          multiline
        />
        <TouchableOpacity
          style={[
            styles.submitButton,
            isSubmitDisabled && styles.submitButtonDisabled,
          ]}
          onPress={handleAddPost}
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