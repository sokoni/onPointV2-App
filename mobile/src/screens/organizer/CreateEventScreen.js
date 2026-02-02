import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
// import { eventsAPI } from '../../services/api';
import { theme } from '../../theme';

const CreateEventScreen = ({ navigation }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        startTime: '',
        endTime: '',
        eventType: 'Corporate',
        attendees: '',
        staffNeeded: '',
        requirements: '',
        urgency: 'NORMAL',
    });
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!formData.title || !formData.location || !formData.startTime || !formData.endTime) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            const eventData = {
                ...formData,
                attendees: parseInt(formData.attendees) || 0,
                staffNeeded: parseInt(formData.staffNeeded) || 1,
                requirements: formData.requirements.split(',').map(r => r.trim()).filter(r => r),
                startTime: new Date(formData.startTime).toISOString(),
                endTime: new Date(formData.endTime).toISOString(),
            };

            // await eventsAPI.create(eventData);
            console.log('Creating event:', eventData);
            Alert.alert('Success', 'Event created successfully!');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Create New Event</Text>

            <TextInput
                style={styles.input}
                placeholder="Event Title *"
                value={formData.title}
                onChangeText={(text) => setFormData({ ...formData, title: text })}
            />

            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Description *"
                value={formData.description}
                onChangeText={(text) => setFormData({ ...formData, description: text })}
                multiline
                numberOfLines={4}
            />

            <TextInput
                style={styles.input}
                placeholder="Location *"
                value={formData.location}
                onChangeText={(text) => setFormData({ ...formData, location: text })}
            />

            <View style={styles.pickerContainer}>
                <Text style={styles.label}>Event Type:</Text>
                <Picker
                    selectedValue={formData.eventType}
                    onValueChange={(value) => setFormData({ ...formData, eventType: value })}
                >
                    <Picker.Item label="Corporate" value="Corporate" />
                    <Picker.Item label="Concert" value="Concert" />
                    <Picker.Item label="Wedding" value="Wedding" />
                    <Picker.Item label="Festival" value="Festival" />
                    <Picker.Item label="Conference" value="Conference" />
                    <Picker.Item label="Other" value="Other" />
                </Picker>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Start Time (YYYY-MM-DD HH:MM) *"
                value={formData.startTime}
                onChangeText={(text) => setFormData({ ...formData, startTime: text })}
            />

            <TextInput
                style={styles.input}
                placeholder="End Time (YYYY-MM-DD HH:MM) *"
                value={formData.endTime}
                onChangeText={(text) => setFormData({ ...formData, endTime: text })}
            />

            <TextInput
                style={styles.input}
                placeholder="Expected Attendees"
                value={formData.attendees}
                onChangeText={(text) => setFormData({ ...formData, attendees: text })}
                keyboardType="numeric"
            />

            <TextInput
                style={styles.input}
                placeholder="Staff Needed"
                value={formData.staffNeeded}
                onChangeText={(text) => setFormData({ ...formData, staffNeeded: text })}
                keyboardType="numeric"
            />

            <TextInput
                style={styles.input}
                placeholder="Requirements (comma-separated)"
                value={formData.requirements}
                onChangeText={(text) => setFormData({ ...formData, requirements: text })}
            />

            <View style={styles.pickerContainer}>
                <Text style={styles.label}>Urgency:</Text>
                <Picker
                    selectedValue={formData.urgency}
                    onValueChange={(value) => setFormData({ ...formData, urgency: value })}
                >
                    <Picker.Item label="Low" value="LOW" />
                    <Picker.Item label="Normal" value="NORMAL" />
                    <Picker.Item label="High" value="HIGH" />
                    <Picker.Item label="Urgent" value="URGENT" />
                </Picker>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={handleCreate}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    {loading ? 'Creating...' : 'Create Event'}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.md,
    },
    title: {
        fontSize: theme.typography.h2.fontSize,
        fontWeight: theme.typography.h2.fontWeight,
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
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
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    pickerContainer: {
        marginBottom: theme.spacing.md,
    },
    label: {
        fontSize: theme.typography.bodySmall.fontSize,
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.xl,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CreateEventScreen;
