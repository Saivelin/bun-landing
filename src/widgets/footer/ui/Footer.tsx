'use client';

import { motion } from 'motion/react';
import { Logo, Typography, Skeleton } from '@/shared/ui';
import { FOOTER_LINKS } from '../config/links';
import {
  footerAnimation,
  linksContainer,
  linkItem,
  socialsContainer,
  socialItem,
} from './animations';
import s from './Footer.module.scss';

export function Footer() {
  return (
    <motion.footer {...footerAnimation} className={s.footer}>
      <div className={s.inner}>
        <div className={s.content}>
          <Logo size={40} nameSize="md" />

          <motion.div {...linksContainer} className={s.links}>
            {FOOTER_LINKS.map((link, i) => (
              <motion.a key={i} {...linkItem} href={link.href} className={s.link}>
                <Skeleton variant="text" width="4rem" height="0.875rem" />
              </motion.a>
            ))}
          </motion.div>

          <motion.div {...socialsContainer} className={s.socials}>
            <motion.a
              {...socialItem}
              href="#"
              className={s.socialLink}
              aria-label="Social 1"
              rel="noopener noreferrer"
            >
              <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
            </motion.a>
            <motion.a
              {...socialItem}
              href="#"
              className={s.socialLink}
              aria-label="Social 2"
              rel="noopener noreferrer"
            >
              <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
            </motion.a>
          </motion.div>
        </div>

        <div className={s.copyright}>
          <Typography variant="caption" color="dimmed">
            <Skeleton variant="text" width="20rem" height="0.875rem" />
          </Typography>
        </div>
      </div>
    </motion.footer>
  );
}
