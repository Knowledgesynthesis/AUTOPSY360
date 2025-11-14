# Autopsy360

**From Death Scene to Final Diagnosis** - A comprehensive educational platform for learning forensic pathology, autopsy procedures, and medicolegal death investigation.

## Overview

Autopsy360 is an interactive, mobile-first, offline-capable educational app designed to teach the complete autopsy workflow from death scene investigation through final diagnosis. The platform covers:

- Death scene investigation and evidence handling
- Cause vs Mechanism vs Manner of death
- Injury pattern recognition
- Toxicology interpretation
- Autopsy report building
- Death certificate completion
- Integrated case studies
- Knowledge assessments

## Features

### Educational Modules

1. **Death Scene Investigation** - Interactive workflow simulator teaching proper scene documentation and evidence handling
2. **Cause vs Mechanism vs Manner** - Classification exercise to master critical distinctions
3. **Injury Pattern Recognition** - Text-based descriptors of blunt, sharp, firearm, asphyxial, and thermal injuries
4. **Toxicology Sandbox** - Conceptual simulator for understanding toxicology interpretation
5. **Autopsy Report Builder** - Practice structured report writing following NAME standards
6. **Death Certificate Simulator** - Learn proper death certificate completion
7. **Integrated Cases** - Synthetic case studies linking scene → autopsy → diagnosis
8. **Assessment** - Scenario-based questions testing comprehension

### Technical Features

- **Mobile-First Design** - Responsive layout optimized for all screen sizes
- **Dark Mode** - Easy on the eyes during long study sessions
- **Offline Capable** - Progressive Web App with service worker
- **Progress Tracking** - Local storage of completed modules and scores
- **Accessible** - WCAG 2.2 AA compliant
- **Type-Safe** - Built with TypeScript for reliability

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + custom design system
- **Routing**: React Router
- **State Management**: Zustand with persistence
- **PWA**: vite-plugin-pwa
- **Icons**: Lucide React
- **UI Components**: Custom component library based on shadcn/ui patterns

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The app will be available at `http://localhost:5173` (or the next available port).

```bash
# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## Project Structure

```
AUTOPSY360/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ui/          # Base UI components (Button, Card, Badge)
│   │   ├── Layout.tsx   # Main app layout with navigation
│   │   └── ErrorBoundary.tsx
│   ├── pages/           # Route components (modules)
│   │   ├── Home.tsx
│   │   ├── DeathSceneInvestigation.tsx
│   │   ├── CauseMechanismManner.tsx
│   │   ├── InjuryPatterns.tsx
│   │   ├── ToxicologySandbox.tsx
│   │   ├── AutopsyReportBuilder.tsx
│   │   ├── DeathCertificateSimulator.tsx
│   │   ├── CaseEngine.tsx
│   │   ├── Assessment.tsx
│   │   └── Glossary.tsx
│   ├── stores/          # Zustand state management
│   │   └── useAppStore.ts
│   ├── data/            # Educational content (JSON)
│   │   ├── modules.json
│   │   ├── glossary.json
│   │   ├── injuryPatterns.json
│   │   ├── cases.json
│   │   └── assessments.json
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   ├── lib/             # Utilities
│   │   └── utils.ts
│   ├── App.tsx          # Main app component with routing
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Educational Content

### Important Disclaimers

**This is an educational platform only.** All content provided is for learning purposes:

- ✅ All cases and scenarios are synthetic educational examples
- ✅ No real patient data or identifying information
- ✅ Conceptual toxicology ranges (not for clinical use)
- ✅ No legal advice provided
- ✅ No graphic imagery - text-based learning only

### Content Standards

All educational content follows:

- **NAME Standards** - National Association of Medical Examiners autopsy standards
- **CAP Protocols** - College of American Pathologists guidelines
- **Forensic Pathology Best Practices** - Evidence-based medicolegal procedures
- **Safe Learning** - No real cases, no identifying details, no disturbing content

## Key Learning Objectives

After completing Autopsy360 modules, learners will be able to:

1. **Describe** the systematic approach to death scene investigation
2. **Differentiate** cause, mechanism, and manner of death
3. **Recognize** patterns of blunt, sharp, firearm, asphyxial, and thermal injuries
4. **Interpret** toxicology results in clinical context
5. **Construct** structured autopsy reports following NAME standards
6. **Complete** death certificates accurately
7. **Integrate** scene, autopsy, histology, and toxicology findings
8. **Apply** forensic reasoning to synthetic case scenarios

## Target Learners

- Medical students (MS3-MS4)
- Pathology residents
- Forensic pathology fellows
- Medicolegal death investigators
- Attending physicians seeking forensic knowledge

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

Autopsy360 is designed to be accessible to all learners:

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader compatible
- Color contrast meeting WCAG 2.2 AA
- Responsive text sizing
- No reliance on color alone for information

## Contributing

This is an educational project. For issues or suggestions:

1. Review existing issues
2. Create detailed bug reports or feature requests
3. Follow coding standards (TypeScript, Prettier, ESLint)

## Privacy

- All data stored locally in browser storage
- No personal information collected
- No analytics or tracking
- Offline-capable (no server communication required)

## License

Educational use only. See plan.md and ultrathink.md for project philosophy.

## Acknowledgments

Built according to:
- **plan.md** - Comprehensive master prompt for forensic pathology education
- **ultrathink.md** - Coding philosophy emphasizing elegance and craftsmanship
- **NAME Standards** - National Association of Medical Examiners
- **Forensic Pathology Community** - For domain knowledge

---

**Autopsy360** - Teaching the complete forensic pathology workflow with clarity, rigor, and safety.
