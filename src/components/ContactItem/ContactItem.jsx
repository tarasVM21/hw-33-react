import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import css from './ContactItem.module.css';

export const ContactItem = ({ id, name, number }) => {
  const dispatch = useDispatch();

  return (
    <li className={css.item}>
      <div className={css.avatar}>{name.charAt(0).toUpperCase()}</div>

      <div className={css.info}>
        <p className={css.name}>{name}</p>

        <a className={css.number} href={`tel:${number}`}>
          {number}
        </a>
      </div>

      <button
        type="button"
        className={css.button}
        aria-label={`Delete ${name}`}
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </li>
  );
};

ContactItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  number: PropTypes.string.isRequired,
};
