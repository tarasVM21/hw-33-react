import { useSelector } from 'react-redux';
import { selectVisibleContacts, selectContacts } from '../../redux/selectors';

import { ContactItem } from '../ContactItem/ContactItem';
import css from './ContactList.module.css';

export const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const visibleContacts = useSelector(selectVisibleContacts);

  if (contacts.length === 0) {
    return <p className={css.empty}>Your phonebook is empty</p>;
  }

  if (visibleContacts.length === 0) {
    return <p className={css.empty}>No contacts found</p>;
  }

  return (
    <ul className={css.list}>
      {visibleContacts.map(({ id, name, number }) => (
        <ContactItem key={id} id={id} name={name} number={number} />
      ))}
    </ul>
  );
};
