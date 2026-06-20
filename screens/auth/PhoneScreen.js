import { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { PhoneAuthProvider } from 'firebase/auth';
import { auth, firebaseConfig } from '../../config/firebase';

export default function PhoneScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const recaptchaVerifier = useRef(null);

  const handleContinue = async () => {
    try {
      setLoading(true);
      const formatted = '+234' + phone.replace(/^0/, '');
      const provider = new PhoneAuthProvider(auth);
      const verificationId = await provider.verifyPhoneNumber(
        formatted,
        recaptchaVerifier.current
      );
      navigation.navigate('OTP', { verificationId, phone: formatted });
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
        attemptInvisibleVerification={true}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Text style={styles.title}>DomesticHelp</Text>
          <Text style={styles.subtitle}>Verified help for your home</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Enter your phone number</Text>
          <Text style={styles.hint}>We'll send a verification code via SMS</Text>

          <View style={styles.inputRow}>
            <View style={styles.flag}>
              <Text style={styles.flagText}>🇳🇬 +234</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="0812 345 6789"
              keyboardType="phone-pad"
              maxLength={11}
              value={phone}
              onChangeText={setPhone}
              placeholderTextColor="#bbb"
            />
          </View>

          <TouchableOpacity
            style={[styles.btn, (phone.length < 10 || loading) && styles.btnDisabled]}
            onPress={handleContinue}
            disabled={phone.length < 10 || loading}
          >
            <Text style={styles.btnText}>{loading ? 'Sending...' : 'Continue'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          By continuing you agree to our Terms of Service and Privacy Policy
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A3C5E' },
  inner: { flex: 1, padding: 24, justifyContent: 'space-between' },
  header: { marginTop: 60, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '700', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#9FE1CB' },
  form: { backgroundColor: '#fff', borderRadius: 20, padding: 24 },
  label: { fontSize: 18, fontWeight: '600', color: '#1A3C5E', marginBottom: 6 },
  hint: { fontSize: 13, color: '#999', marginBottom: 20 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#ddd',
    borderRadius: 10, marginBottom: 20, overflow: 'hidden',
  },
  flag: {
    backgroundColor: '#f5f5f5', paddingHorizontal: 12,
    paddingVertical: 14, borderRightWidth: 1, borderRightColor: '#ddd',
  },
  flagText: { fontSize: 14, color: '#333' },
  input: { flex: 1, paddingHorizontal: 14, paddingVertical: 14, fontSize: 16, color: '#333' },
  btn: { backgroundColor: '#0D7377', borderRadius: 10, padding: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#ccc' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', fontSize: 11, color: 'rgba(255,255,255,0.5)', paddingBottom: 20 },
});