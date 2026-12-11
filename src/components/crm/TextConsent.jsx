import { Checkbox } from '@unit0-org/ui-web/atoms/Checkbox';
import { TextInput } from '@unit0-org/ui-web/molecules/TextInput';
import styles from './SignUpForm.module.css';

// Texts need their own yes: never ticked for the visitor, never required.
export function TextConsent({ sms }) {
  if (!sms) return null;

  return (
    <div>
      <TextInput name="phone" type="tel" label="Mobile (optional)" autoComplete="tel" />
      <Checkbox name="sms_consent" value="1">
        <span data-wording="sms">Text me reminders from {sms.name}. Message rates may apply. Reply STOP to opt out.</span>
      </Checkbox>
      <p className={styles.fine}><a href={sms.terms}>Texting terms</a> · <a href={sms.privacy}>Texting privacy</a></p>
    </div>
  );
}
