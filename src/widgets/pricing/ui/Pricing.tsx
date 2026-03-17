'use client';

import { motion } from 'motion/react';
import clsx from 'clsx';
import { Button, SectionHeading, Typography, Skeleton } from '@/shared/ui';
import { PLANS } from '../config/plans';
import { planContainer, planCard, featureListContainer, featureItem, pricingFooter } from './animations';
import s from './Pricing.module.scss';

export function Pricing() {
  return (
    <section id="pricing" className={s.section}>
      <div className={s.bgGradient} />

      <div className={s.container}>
        <SectionHeading />

        <motion.div {...planContainer} className={s.grid}>
          {PLANS.map((plan, i) => (
            <motion.div
              key={i}
              {...planCard}
              className={clsx(s.plan, plan.highlighted && s['plan--highlighted'])}
            >
              {plan.highlighted && (
                <div className={s.badge}>
                  <Skeleton variant="text" width="5rem" height="0.875rem" />
                </div>
              )}

              <div
                className={clsx(
                  s.card,
                  plan.highlighted ? s['card--highlighted'] : s['card--default'],
                )}
              >
                <div className={s.planHeader}>
                  <Typography variant="h3" className={s.planName}>
                    <Skeleton variant="text" width="5rem" height="1.5rem" />
                  </Typography>
                  <Typography variant="caption">
                    <Skeleton variant="text" width="8rem" height="0.875rem" />
                  </Typography>
                </div>

                <div className={s.priceBlock}>
                  <div className={s.priceRow}>
                    <span className={s.price}>
                      <Skeleton variant="text" width="4rem" height="3rem" />
                    </span>
                  </div>
                </div>

                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className={s.cta}
                >
                  <Skeleton variant="text" width="10rem" height="1rem" />
                </Button>

                <motion.div {...featureListContainer} className={s.features}>
                  {plan.features.map((_feature, j) => (
                    <motion.div key={j} {...featureItem} className={s.feature}>
                      <div
                        className={clsx(
                          s.checkIcon,
                          plan.highlighted ? s['checkIcon--highlighted'] : s['checkIcon--default'],
                        )}
                      >
                        <Skeleton variant="circle" width="0.75rem" height="0.75rem" />
                      </div>
                      <Typography variant="caption" color="secondary">
                        <Skeleton variant="text" width="80%" height="0.875rem" />
                      </Typography>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div {...pricingFooter} className={s.footer}>
          <Typography variant="body">
            <Skeleton variant="text" width="30rem" height="1rem" />
          </Typography>
        </motion.div>
      </div>
    </section>
  );
}
