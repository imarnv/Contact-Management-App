import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Toast from './components/Toast';
import { getContacts, addContact, deleteContact } from './services/contactService';
import { Users } from 'lucide-react';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { message, type }

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const fetchContacts = async () => {
    try {
      const data = await getContacts();
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setContacts(data);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
      showToast("Failed to load contacts", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleAddContact = async (contact) => {
    try {
      await addContact(contact);
      await fetchContacts();
      showToast("Contact added successfully!");
    } catch (error) {
      showToast("Failed to add contact", "error");
    }
  };

  const handleDeleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await deleteContact(id);
        await fetchContacts();
        showToast("Contact deleted successfully!");
      } catch (error) {
        showToast("Failed to delete contact", "error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Header />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-10">

          <section className="animate-fade-in-up">
            <ContactForm onAddContact={handleAddContact} />
          </section>

          <section className="animate-fade-in-up delay-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-slate-800">My Contacts</h2>
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-indigo-200">
                  {contacts.length}
                </span>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center p-16 gap-4">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
                <p className="text-slate-500 font-medium">Loading contacts...</p>
              </div>
            ) : (
              <ContactList contacts={contacts} onDeleteContact={handleDeleteContact} />
            )}
          </section>

        </div>
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Contact Management System. Built with React & Tailwind.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
