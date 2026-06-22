// components/StepIndicator.tsx
import React from 'react';
import { Check } from './CheckoutIcons';
import styles from './styles/Checkout.module.scss';
import { CheckoutStep } from '../../types/checkout/checkout.types';

interface StepIndicatorProps {
  currentStep: CheckoutStep;
}

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: 'details', label: 'Details' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirm', label: 'Confirm' },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <div className={styles.stepIndicator}>
      {STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;

        return (
          <React.Fragment key={step.id}>
            <div className={styles.stepItem}>
              <span
                className={`${styles.stepCircle} ${
                  isCompleted ? styles.completed : ''
                } ${isActive ? styles.active : ''}`}
              >
                {isCompleted ? <Check size={16} /> : index + 1}
              </span>
              <span
                className={`${styles.stepLabel} ${
                  isCompleted ? styles.completed : ''
                } ${isActive ? styles.active : ''}`}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <span
                className={`${styles.stepConnector} ${
                  isCompleted ? styles.completed : ''
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
