import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PhoneAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth } from '../../config/firebase';

export default function OTPScreen({ route, navigation }) {
  const { verificationId, phone } = route.params;
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    try {
      setLoading(true);
      const credential = PhoneAuthProvider.credential(verificationId, code);
      await signInWithCredential(auth, credential);
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Invalid code', 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.hint}>Sent to {phone}</Text>
        <TextInput
          style={styles.input}
          placeholder="------"
          keyboardType="number-pad"
          maxLength={6}
          value={code}
          onChangeText={setCode}
          placeholderTextColor="#bbb"
        />
        <TouchableOpacity
          style={[styles.btn, (code.length < 6 || loading) && styles.btnDisabled]}
          onPress={handleVerify}
          disabled={code.length < 6 || loading}
        >
          <Text style={styles.btnText}>{loading ? 'Verifying...' : 'Verify'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A3C5E' },
  inner: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 8 },
  hint: { fontSize: 14, color: '#9FE1CB', marginBottom: 32 },
  input: {
    backgroundColor: '#fff', borderRadius: 10, padding: 16,
    fontSize: 28, letterSpacing: 12, textAlign: 'center', marginBottom: 20,
  },
  btn: { backgroundColor: '#0D7377', borderRadius: 10, padding: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#ccc' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});