const STORAGE_KEY = 'contacts';

export function getContacts() {
  const contacts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return contacts.sort((a, b) => a.lastName.localeCompare(b.lastName));
}

export function getContact(id) {
  return getContacts().find(contact => contact.id === id);
}

export function saveContact(contact) {
  const contacts = getContacts();
  contacts.push(contact);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function updateContact(updated) {
  const contacts = getContacts().map(c => c.id === updated.id ? updated : c);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function deleteContact(id) {
  const contacts = getContacts().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}
