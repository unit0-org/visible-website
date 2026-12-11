import { useState } from 'preact/hooks';
import { mailSignUp, postSignUp } from './signUp';

const WORDS = {
  missing_fields: 'Please add your first name and email.',
  invalid_email: 'That email doesn’t look right. Can you check it?',
  undeliverable_email: 'That email address can’t receive mail. Can you check it?',
  not_found: 'There’s no date open right now. Please email us and we’ll save you a spot.',
  rate_limited: 'Too many tries. Please wait a minute and try again.',
};
const FAILED = 'Something went wrong and you’re not signed up yet. Please try again.';

// No name, email or phone ever goes to Tag Manager.
const tellTagManager = (form) =>
  (window.dataLayer ||= []).push({ event: 'sign_up', form });

// state: idle, busy, done, or the sentence that says what went wrong.
export function useSignUp({ endpoint, email, subject, name }) {
  const [state, setState] = useState('idle');

  const settle = (reply) => {
    if (!reply.ok) return setState(WORDS[reply.error] || FAILED);
    tellTagManager(name);
    setState('done');
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!endpoint) {
      mailSignUp(email, subject, event.currentTarget);
      return setState(`Your email app should have opened with your sign-up. Press send there, or write to ${email}.`);
    }
    setState('busy');
    postSignUp(endpoint, event.currentTarget).then(settle, () => setState(FAILED));
  };

  return { onSubmit, isBusy: state === 'busy', isDone: state === 'done',
    problem: ['idle', 'busy', 'done'].includes(state) ? '' : state };
}
