'use client'

import {
  makeStyles,
  tokens,
} from '@fluentui/react-components'

const useStyles = makeStyles({
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXS,
    paddingLeft: '14px',
    paddingRight: '14px',
    paddingTop: '6px',
    paddingBottom: '6px',
    backgroundColor: 'white',
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: tokens.borderRadiusCircular,
    boxShadow: tokens.shadow4,
  },
  icon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '14px',
    height: '14px',
  },
  text: {
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightMedium,
    color: tokens.colorNeutralForeground1,
  },
})

interface BadgeProps {
  icon: React.ReactNode
  text: string
}

export function Badge({ icon, text }: BadgeProps) {
  const styles = useStyles()

  return (
    <div className={styles.badge}>
      <div className={styles.icon}>{icon}</div>
      <span className={styles.text}>{text}</span>
    </div>
  )
}
