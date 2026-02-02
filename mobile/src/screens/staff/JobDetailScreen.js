import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function JobDetailScreen({ route, navigation }) {
    const { job } = route.params;

    const handleApply = () => {
        // TODO: Connect to backend booking
        console.log(`Applying for job: ${job.id}`);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{job.title}</Text>
            <Text style={styles.tag}>{job.urgency}</Text>

            <View style={styles.section}>
                <Text style={styles.label}>Location:</Text>
                <Text style={styles.value}>{job.location}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Date:</Text>
                <Text style={styles.value}>{job.date}</Text>
            </View>

            <View style={styles.footer}>
                <Button title="Apply Now" onPress={handleApply} color="#0F9D58" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
    tag: {
        alignSelf: 'flex-start',
        backgroundColor: '#eee',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginBottom: 20
    },
    section: { marginBottom: 15 },
    label: { fontSize: 14, color: '#666' },
    value: { fontSize: 18, marginTop: 5 },
    footer: { marginTop: 40 },
});
