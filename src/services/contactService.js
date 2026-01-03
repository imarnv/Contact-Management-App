const STORAGE_KEY = 'cms_contacts';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getContacts = async () => {
    await delay(500);
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const addContact = async (contact) => {
    await delay(500);
    const contacts = await getContacts();
    const newContact = {
        ...contact,
        id: Date.now().toString(), // Simple ID generation
        createdAt: new Date().toISOString()
    };
    contacts.unshift(newContact); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    return newContact;
};

export const deleteContact = async (id) => {
    await delay(300);
    const contacts = await getContacts();
    const filtered = contacts.filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
};
