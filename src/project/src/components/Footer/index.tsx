import type { _FooterProps } from 'models/components/footer';

export const Footer = ({ className = '', children, styles }: _FooterProps) => (
    <footer className={`p-2 ${className}`.trim()} style={styles}>
        {children}
    </footer>
);
