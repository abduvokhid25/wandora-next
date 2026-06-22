import React from 'react';
import { CreditCard, Wallet, Lock, ArrowRight, ArrowLeft } from '../CheckoutIcons';
import styles from '../styles/Checkout.module.scss';
import {
  CardDetails,
  PaymentMethodId,
  PaymentMethodOption,
} from '../../../types/checkout/checkout.types';

interface PaymentStepProps {
  paymentMethods: PaymentMethodOption[];
  selectedMethod: PaymentMethodId;
  onSelectMethod: (id: PaymentMethodId) => void;
  cardDetails: CardDetails;
  onCardDetailsChange: (details: CardDetails) => void;
  onBack: () => void;
  onContinue: () => void;
}

const METHOD_ICON_MAP: Record<PaymentMethodId, React.ElementType> = {
  card: CreditCard,
  payme: Wallet,
  click: Wallet,
};

export default function PaymentStep({
  paymentMethods,
  selectedMethod,
  onSelectMethod,
  cardDetails,
  onCardDetailsChange,
  onBack,
  onContinue,
}: PaymentStepProps) {
  const updateCardField = (field: keyof CardDetails, value: string) => {
    onCardDetailsChange({ ...cardDetails, [field]: value });
  };

  const canContinue =
    selectedMethod !== 'card' ||
    (cardDetails.cardNumber.trim() !== '' &&
      cardDetails.expiry.trim() !== '' &&
      cardDetails.cvc.trim() !== '' &&
      cardDetails.nameOnCard.trim() !== '');

  return (
    <div className={styles.stepCard}>
      <h2 className={styles.stepTitle}>Payment method</h2>
      <p className={styles.stepSubtitle}>Choose how you&apos;d like to pay.</p>

      <div className={styles.paymentMethodList}>
        {paymentMethods.map((method) => {
          const Icon = METHOD_ICON_MAP[method.id];
          const isSelected = selectedMethod === method.id;
          return (
            <div
              key={method.id}
              className={`${styles.paymentMethodOption} ${
                isSelected ? styles.selected : ''
              }`}
              onClick={() => onSelectMethod(method.id)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
            >
              <span className={`${styles.radioCircle} ${isSelected ? styles.checked : ''}`} />
              <span className={styles.paymentMethodIcon}>
                <Icon size={18} />
              </span>
              <div className={styles.paymentMethodText}>
                <div className={styles.paymentMethodLabel}>{method.label}</div>
                <div className={styles.paymentMethodDescription}>
                  {method.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedMethod === 'card' && (
        <div className={styles.cardFormWrap}>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="nameOnCard">
              Name on card
            </label>
            <input
              id="nameOnCard"
              className={styles.textInput}
              type="text"
              placeholder="Full name as shown on card"
              value={cardDetails.nameOnCard}
              onChange={(e) => updateCardField('nameOnCard', e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="cardNumber">
              Card number
            </label>
            <input
              id="cardNumber"
              className={styles.textInput}
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardDetails.cardNumber}
              onChange={(e) => updateCardField('cardNumber', e.target.value)}
            />
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="expiry">
                Expiry date
              </label>
              <input
                id="expiry"
                className={styles.textInput}
                type="text"
                placeholder="MM/YY"
                value={cardDetails.expiry}
                onChange={(e) => updateCardField('expiry', e.target.value)}
              />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="cvc">
                CVC
              </label>
              <input
                id="cvc"
                className={styles.textInput}
                type="text"
                placeholder="123"
                value={cardDetails.cvc}
                onChange={(e) => updateCardField('cvc', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.secureNote}>
            <Lock size={13} />
            Your payment info is encrypted and secure.
          </div>
        </div>
      )}

      {selectedMethod !== 'card' && (
        <div className={styles.secureNote}>
          <Lock size={13} />
          You&apos;ll be redirected to complete payment securely.
        </div>
      )}

      <div className={styles.stepFooter}>
        <button className={styles.btnSecondary} onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          className={styles.btnPrimary}
          onClick={onContinue}
          disabled={!canContinue}
        >
          Review booking
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
