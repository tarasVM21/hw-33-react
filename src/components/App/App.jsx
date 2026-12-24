import { useSelector } from 'react-redux';

import { ContactForm } from '../ContactForm/ContactForm';
import { ContactList } from '../ContactList/ContactList';
import { Filter } from '../Filter/Filter';

import { selectContacts } from '../../redux/selectors';

import css from './App.module.css';

export const App = () => {
  const contacts = useSelector(selectContacts);

  return (
    <main className={css.container}>
      <div className={css.card}>
        <header className={css.header}>
          <h1 className={css.title}>Phonebook</h1>

          <p className={css.description}>Manage your personal contacts</p>
        </header>

        <section className={css.formSection}>
          <h2 className={css.subtitle}>Add new contact</h2>

          <ContactForm />
        </section>

        <section className={css.contactsSection}>
          <div className={css.contactsHeader}>
            <h2 className={css.subtitle}>Contacts</h2>

            <span className={css.counter}>{contacts.length}</span>
          </div>

          <Filter />

          <ContactList />
        </section>
      </div>
    </main>
  );
};
