# SYS Design System

A modern, accessible, RTL-first design system for the SYS Youth initiative.

## Overview

SYS is an Egyptian youth initiative that empowers young people through training, events, and partnerships. This design system provides the complete UI foundation for the SYS website and admin panel.

## Packages

| Package | Description |
|---|---|
| `@sys/react` | React component library (Mantine-based) |
| `@sys/styles` | CSS tokens, foundations, and component styles |
| `@sys/docs` | Documentation site |
| `examples/styleguide` | Style guide playground |

## Quick Start

```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Run development server
npm run dev

# Run tests
npm run test
npm run test:docs

# Run all checks
npm run ci
```

## Project Structure

```
design-system/
├── packages/
│   ├── react/          # @sys/react - Component library
│   ├── styles/         # @sys/styles - CSS tokens & foundations
│   └── docs/           # @sys/docs - Documentation site
├── apps/
│   └── docs/           # Documentation app
├── examples/
│   └── styleguide/     # Style guide playground
├── scripts/            # Build & validation scripts
└── e2e/                # End-to-end tests
```

## Design Tokens

The design system uses CSS custom properties for all design decisions:

- **Colors:** `--site-*`, `--sys-*` (no literal colors)
- **Spacing:** `--space-*` (4px base scale)
- **Typography:** `--text-*`, `--leading-*`, `--fw-*`
- **Radius:** `--radius-*`
- **Z-index:** `--z-*` (logical layers)
- **Motion:** `--dur-*`, `--ease-*`

## Components

### Forms
`Button`, `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `Radio`, `Switch`, `Upload`, `SchemaForm`, `VolunteerForm`, `RichEditor`

### Display
`Card`, `ArticleView`, `ArticleEditor`, `Accordion`, `Table`, `AdvancedTable`, `EditableTable`

### Feedback
`Alert`, `Result`, `Toast`, `Badge`, `Tag`, `Chip`, `Skeleton`, `Progress`, `Tooltip`, `Drawer`, `Modal`

### Layout
`Header`, `Footer`, `Section`, `Container`, `Grid`, `AppShell`, `Hero`

### Navigation
`Tabs`, `Menu`, `Pagination`, `Breadcrumb`, `Steps`

### Domain
`CommitteeCard`, `EventCard`, `CourseCard`, `MemberProfile`, `TaskBoard`, `PointsLedger`, `PartnershipCard`, `CoursePlayer`, `RoleManager`, `PerformanceChart`, `AuditLog`, `SettingsPage`, `MediaLibrary`, `NotificationBell`, `AdminPanel`

## Accessibility

All interactive components include:
- Full ARIA attributes (`role`, `aria-expanded`, `aria-selected`, `aria-controls`, `aria-activedescendant`)
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- axe-core accessibility tests (zero critical violations)

## Security

- HTML sanitization via DOMPurify
- No `dangerouslySetInnerHTML` usage
- SSR-safe rendering
- XSS protection

## Browser Support

- Chrome/Edge (latest 2)
- Firefox (latest 2)
- Safari (latest 2)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Read the design system contribution guidelines
2. Ensure all checks pass (`npm run ci`)
3. Add tests for new components
4. Update documentation

## License

MIT

---

**Built with care for the SYS Youth initiative.**