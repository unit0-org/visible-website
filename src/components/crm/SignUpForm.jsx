import { ActionButton } from '@unit0-org/ui-web/atoms/ActionButton';
import { Honeypot } from '@unit0-org/ui-web/atoms/Honeypot';
import { Form } from '@unit0-org/ui-web/molecules/Form';
import { TextInput } from '@unit0-org/ui-web/molecules/TextInput';
import { TextConsent } from './TextConsent';
import { useSignUp } from './useSignUp';
import styles from './SignUpForm.module.css';

/**
 * The sign-up for the CRM series in `endpoint`. `copy` is { submit, busy,
 * consent, done }; `sms` ({ name, terms, privacy }) adds the phone and its
 * own consent box. Never name a real field `company`: it is the CRM's bait.
 */
export function SignUpForm({ endpoint, email, subject, name, copy, sms }) {
  const { onSubmit, isBusy, isDone, problem } = useSignUp({ endpoint, email, subject, name });
  if (isDone) return <p className={styles.done} role="status">{copy.done}</p>;

  return (
    <Form className={styles.form} onSubmit={onSubmit}>
      <TextInput name="first_name" label="First name" autoComplete="given-name" required />
      <TextInput name="last_name" label="Last name" autoComplete="family-name" />
      <TextInput name="email" type="email" label="Email" autoComplete="email" required />
      <TextConsent sms={sms} />
      <Honeypot name="company" />
      <ActionButton block busy={isBusy}>{isBusy ? copy.busy : copy.submit}</ActionButton>
      <p className={styles.problem} role="alert">{problem}</p>
      <p className={styles.fine}>
        <span data-wording="consent">{copy.consent}</span> <a href="/privacy/">Privacy policy</a>
      </p>
    </Form>
  );
}
