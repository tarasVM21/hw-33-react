import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';
import { selectContacts } from '../../redux/selectors';
import css from './ContactForm.module.css';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = event => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedNumber = number.trim();

    if (!trimmedName || !trimmedNumber) {
      alert('Please fill in all fields!');
      return;
    }

    const isDuplicate = contacts.some(
      contact => contact.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${trimmedName} is already in contacts.`);
      return;
    }

    dispatch(
      addContact({
        name: trimmedName,
        number: trimmedNumber,
      })
    );

    setName('');
    setNumber('');
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}>
        Name
        <input
          className={css.input}
          type="text"
          name="name"
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Enter your name"
          pattern="[\p{L} '\-’]+"
          title="Use letters, spaces, apostrophes or hyphens"
          required
        />
      </label>

      <label className={css.label}>
        Number
        <input
          className={css.input}
          type="tel"
          name="number"
          value={number}
          onChange={event => setNumber(event.target.value)}
          placeholder="+49 123 456 789"
          pattern="\+?[0-9][0-9 \(\)\-]{2,19}"
          title="Enter a valid phone number"
          required
        />
      </label>

      <button className={css.button} type="submit">
        Add contact
      </button>
    </form>
  );
};
