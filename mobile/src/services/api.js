// Mock API service
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const eventsAPI = {
    getAll: async () => {
        await delay(500);
        return {
            data: [
                { id: '1', title: 'Security Guard needed', description: 'Night shift.', location: 'Downtown', startTime: new Date().toISOString(), endTime: new Date(Date.now() + 3600000).toISOString(), attendees: 50, baseRate: 25, eventType: 'Private Party', requirements: ['SIA Badge'] },
                { id: '2', title: 'Bartender', description: 'Wedding', location: 'West End', startTime: new Date().toISOString(), endTime: new Date(Date.now() + 7200000).toISOString(), attendees: 150, baseRate: 30, eventType: 'Wedding', requirements: ['Experience'] },
            ]
        };
    },
    getMyEvents: async () => {
        await delay(500);
        return {
            data: [
                { id: '1', title: 'My Corporate Event', location: 'Office', startTime: new Date().toISOString(), attendees: 20, baseRate: 0, status: 'OPEN', eventType: 'Corporate' },
            ]
        };
    },
    create: async (data) => {
        await delay(1000);
        console.log('Created event:', data);
        return { data: { id: Date.now().toString(), ...data } };
    }
};

export const bookingsAPI = {
    getAll: async () => {
        await delay(500);
        return {
            data: [
                { id: '1', event: { title: 'Security Job' }, staff: { firstName: 'John', lastName: 'Doe' }, proposedRate: 25, status: 'PENDING' },
                { id: '2', event: { title: 'Bartending' }, staff: { firstName: 'Jane', lastName: 'Smith' }, proposedRate: 30, status: 'ACCEPTED' },
            ]
        };
    },
    create: async (data) => {
        await delay(500);
        console.log('Created booking:', data);
        return { data: { id: Date.now().toString(), ...data } };
    },
    updateStatus: async (id, status) => {
        await delay(500);
        console.log(`Updated booking ${id} to ${status.status}`);
        return { data: { success: true } };
    }
};

export const usersAPI = {
    findStaff: async () => {
        await delay(500);
        return {
            data: [
                { id: '1', firstName: 'John', lastName: 'Doe', staffProfile: { rating: 4.8, totalReviews: 12, hourlyRate: 25, yearsOfExperience: 3, skills: ['Security', 'First Aid'] } },
                { id: '2', firstName: 'Jane', lastName: 'Smith', staffProfile: { rating: 4.9, totalReviews: 20, hourlyRate: 35, yearsOfExperience: 5, skills: ['Bartending', 'Service'] } },
            ]
        };
    },
    updateStaffProfile: async (data) => {
        await delay(1000);
        console.log('Updated staff profile:', data);
        return { data: { success: true } };
    }
};
