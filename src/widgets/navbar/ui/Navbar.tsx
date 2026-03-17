'use client';

import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useState } from 'react';
import { NAV_LINKS } from '@/shared/config/navigation';
import { Button, Logo, Skeleton } from '@/shared/ui';
import { navbarEntrance, mobileMenuAnimation } from './animations';
import s from './Navbar.module.scss';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const barBg = useTransform(scrollY, [0, 150], ['rgba(24, 24, 27, 0.5)', 'rgba(24, 24, 27, 0.95)']);
  const barBlur = useTransform(scrollY, [0, 150], ['blur(8px)', 'blur(20px)']);

  return (
    <motion.nav {...navbarEntrance} className={s.navbar}>
      <div className={s.inner}>
        <motion.div
          className={s.bar}
          style={{ backgroundColor: barBg, backdropFilter: barBlur }}
        >
          <div className={s.content}>
            <Logo />

            <div className={s.links}>
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className={s.link}>
                  <Skeleton variant="text" width="5rem" height="0.875rem" />
                </a>
              ))}
            </div>

            <div className={s.actions}>
              <Button variant="ghost">
                <Skeleton variant="text" width="3rem" height="1rem" />
              </Button>
              <Button size="default">
                <Skeleton variant="text" width="7rem" height="1rem" />
              </Button>
            </div>

            <button
              type="button"
              data-testid="mobile-toggle"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={s.burger}
            >
              <Skeleton variant="circle" width="1.5rem" height="1.5rem" />
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                key="mobile-menu"
                data-testid="mobile-menu"
                {...mobileMenuAnimation}
                className={s.mobileMenu}
              >
                <div className={s.mobileLinks}>
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={s.mobileLink}
                    >
                      <Skeleton variant="text" width="5rem" height="0.875rem" />
                    </a>
                  ))}
                  <div className={s.mobileActions}>
                    <Button variant="ghost">
                      <Skeleton variant="text" width="3rem" height="1rem" />
                    </Button>
                    <Button size="default">
                      <Skeleton variant="text" width="7rem" height="1rem" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.nav>
  );
}
