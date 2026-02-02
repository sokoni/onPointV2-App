import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../theme';

const SignupScreen = ({ navigation }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: '',
        role: 'STAFF', // Default to STAFF
    });
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth(); // Maps to register in other repo

    const handleRegister = async () => {
        if (!formData.email || !formData.password || !formData.firstName || !formData.lastName) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (formData.password.length < 8) {
            Alert.alert('Error', 'Password must be at least 8 characters');
            return;
        }

        setLoading(true);
        try {
            const { confirmPassword, ...registerData } = formData;
            await signup(registerData);
        } catch (error) {
            Alert.alert('Registration Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Create Account</Text>

                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        placeholder="First Name *"
                        value={formData.firstName}
                        onChangeText={(text) => setFormData({ ...formData, firstName: text })}
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Last Name *"
                        value={formData.lastName}
                        onChangeText={(text) => setFormData({ ...formData, lastName: text })}
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Email *"
                        value={formData.email}
                        onChangeText={(text) => setFormData({ ...formData, email: text })}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Phone"
                        value={formData.phone}
                        onChangeText={(text) => setFormData({ ...formData, phone: text })}
                        keyboardType="phone-pad"
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <View style={styles.pickerContainer}>
                        <Text style={styles.label}>I am a:</Text>
                        <Picker
                            selectedValue={formData.role}
                            onValueChange={(value) => setFormData({ ...formData, role: value })}
                            style={styles.picker}
                        >
                            <Picker.Item label="Event Staff" value="STAFF" />
                            <Picker.Item label="Security Personnel" value="SECURITY" />
                            <Picker.Item label="Event Organizer" value="ORGANIZER" />
                        </Picker>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder="Password *"
                        value={formData.password}
                        onChangeText={(text) => setFormData({ ...formData, password: text })}
                        secureTextEntry
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Confirm Password *"
                        value={formData.confirmPassword}
                        onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
                        secureTextEntry
                        placeholderTextColor={theme.colors.textSecondary}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleRegister}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading ? 'Creating Account...' : 'Register'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.linkButton}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <Text style={styles.linkText}>
                            Already have an account? Login
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        padding: theme.spacing.lg,
        paddingTop: theme.spacing.xxl,
    },
    title: {
        fontSize: theme.typography.h1.fontSize,
        fontWeight: theme.typography.h1.fontWeight,
        color: theme.colors.primary,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
    },
    form: {
        width: '100%',
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        fontSize: 16,
    },
    pickerContainer: {
        marginBottom: theme.spacing.md,
    },
    label: {
        fontSize: theme.typography.bodySmall.fontSize,
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    picker: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    linkButton: {
        marginTop: theme.spacing.md,
        alignItems: 'center',
    },
    linkText: {
        color: theme.colors.primary,
        fontSize: 14,
    },
});

export default SignupScreen;
