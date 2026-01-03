'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export function Pricing() {
  const t = useTranslations('pricing');
  const plans = ['starter', 'pro', 'enterprise'] as const;

  return (
    <section id="pricing" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const isPopular = plan === 'pro';

            return (
              <motion.div
                key={plan}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl border-2 bg-card ${
                  isPopular
                    ? 'border-primary-500 shadow-lg shadow-primary-500/20 scale-105'
                    : 'border-border'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-brand text-white text-sm font-semibold rounded-full">
                    {t('pro.popular')}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {t(`${plan}.name`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`${plan}.description`)}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">
                      {t(`${plan}.price`)}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      {t(`${plan}.period`)}
                    </span>
                  </div>
                </div>

                <Button
                  className={`w-full mb-8 ${
                    isPopular
                      ? 'bg-gradient-brand hover:opacity-90'
                      : ''
                  }`}
                  variant={isPopular ? 'default' : 'outline'}
                  size="lg"
                >
                  {t(`${plan}.cta`)}
                </Button>

                <ul className="space-y-3">
                  {(t.raw(`${plan}.features`) as string[]).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
