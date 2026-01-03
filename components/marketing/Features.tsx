'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Plug,
  BarChart3,
  Sparkles,
  FileText,
  Globe,
  TrendingUp,
} from 'lucide-react';

const iconMap = {
  integrations: Plug,
  dashboards: BarChart3,
  insights: Sparkles,
  reports: FileText,
  multilang: Globe,
  analytics: TrendingUp,
};

export function Features() {
  const t = useTranslations('features');
  const features = [
    'integrations',
    'dashboards',
    'insights',
    'reports',
    'multilang',
    'analytics',
  ] as const;

  return (
    <section id="features" className="py-24 bg-background">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature];
            return (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 rounded-lg border bg-card hover:shadow-lg transition-all hover:border-primary-500/50"
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-gradient-to-br from-primary-500/10 to-secondary-500/10 group-hover:from-primary-500/20 group-hover:to-secondary-500/20 transition-all">
                  <Icon className="h-6 w-6 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {t(`${feature}.title`)}
                </h3>
                <p className="text-muted-foreground">
                  {t(`${feature}.description`)}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
