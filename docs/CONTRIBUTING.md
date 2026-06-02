# Contributing to Interview Prep Platform

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Feature Requests](#feature-requests)
- [Bug Reports](#bug-reports)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Respect different viewpoints and experiences

## Getting Started

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/interview-prep.git
   cd interview-prep
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/original-owner/interview-prep.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your local settings
   ```

6. **Set up database**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

7. **Run development server**
   ```bash
   npm run dev
   ```

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clean, maintainable code
   - Follow existing patterns
   - Add comments where necessary

3. **Test your changes**
   - Ensure application runs without errors
   - Test all affected features
   - Check responsive design

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

5. **Keep your branch updated**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create Pull Request**
   - Go to GitHub
   - Click "New Pull Request"
   - Describe your changes
   - Link related issues

## Coding Standards

### TypeScript
- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type when possible
- Use type inference where appropriate

### React Components
```typescript
// Prefer function components
export default function MyComponent({ prop1, prop2 }: Props) {
  // Component logic
  return (
    // JSX
  );
}

// Define prop types
interface Props {
  prop1: string;
  prop2: number;
}
```

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile.tsx`)
- Functions: camelCase (e.g., `getUserData()`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- Files: kebab-case for utilities (e.g., `user-utils.ts`)

### File Organization
```
app/
  feature/
    page.tsx          # Main page
    layout.tsx        # Layout
    FeatureClient.tsx # Client component
    feature-utils.ts  # Utilities

components/
  ComponentName.tsx   # Reusable components

lib/
  utils.ts           # Shared utilities
  prisma.ts          # Prisma client
```

### Code Style
- Use 2 spaces for indentation
- Single quotes for strings
- Semicolons required
- Max line length: 100 characters
- Use arrow functions for callbacks
- Destructure props and state

### Prisma Schema
- Use PascalCase for models
- Use camelCase for fields
- Add comments for complex relations
- Include proper indexes

## Commit Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/):

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Build/tooling changes

### Examples
```bash
feat(auth): add Google OAuth integration

fix(dashboard): resolve streak calculation bug

docs(readme): update installation instructions

refactor(api): simplify submission handler

perf(queries): optimize database queries with indexes

test(auth): add unit tests for login flow

chore(deps): update dependencies
```

## Pull Request Process

1. **Ensure PR description is clear**
   - What does this PR do?
   - Why is this change needed?
   - How was it tested?

2. **Link related issues**
   - Closes #123
   - Fixes #456

3. **Screenshots (if UI changes)**
   - Before and after
   - Different screen sizes

4. **Checklist**
   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Comments added for complex code
   - [ ] Documentation updated
   - [ ] No console errors
   - [ ] Tested on different browsers
   - [ ] Responsive design verified

5. **Wait for review**
   - Address feedback
   - Update PR as needed
   - Be responsive to comments

## Areas for Contribution

### High Priority
- [ ] Add unit and integration tests
- [ ] Improve accessibility (ARIA labels, keyboard navigation)
- [ ] Add code execution engine integration
- [ ] Implement email verification
- [ ] Add password reset functionality
- [ ] Create mobile app

### Features
- [ ] Add more problem categories
- [ ] Implement problem discussions/comments
- [ ] Add solution videos
- [ ] Create study plans
- [ ] Add peer code review
- [ ] Implement leaderboards
- [ ] Add achievement badges
- [ ] Create interview prep roadmaps

### Improvements
- [ ] Better error handling
- [ ] Performance optimization
- [ ] SEO improvements
- [ ] Analytics integration
- [ ] Internationalization (i18n)
- [ ] Dark/light theme toggle
- [ ] Offline support (PWA)

### Documentation
- [ ] API documentation
- [ ] Component documentation
- [ ] Video tutorials
- [ ] Architecture diagrams
- [ ] User guides

## Feature Requests

1. **Check existing issues** first
2. **Open new issue** with label `enhancement`
3. **Describe the feature**
   - What problem does it solve?
   - Who benefits?
   - Proposed implementation
   - Alternatives considered

## Bug Reports

1. **Check existing issues** first
2. **Open new issue** with label `bug`
3. **Include details**
   - Bug description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots
   - Environment (browser, OS)
   - Error messages

### Bug Report Template
```markdown
**Describe the bug**
A clear description of the bug.

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]

**Additional context**
Any other context about the problem.
```

## Code Review Guidelines

### For Reviewers
- Be constructive and kind
- Explain "why" for suggestions
- Approve if minor issues remain
- Test the changes locally
- Check for security issues
- Verify documentation updates

### For Contributors
- Respond to all comments
- Don't take feedback personally
- Ask questions if unclear
- Update PR based on feedback
- Mark conversations as resolved

## Testing Guidelines

### Manual Testing
1. Test happy paths
2. Test error cases
3. Test edge cases
4. Test on different browsers
5. Test responsive design
6. Test accessibility

### Automated Testing (Future)
```typescript
// Example test
describe('Authentication', () => {
  it('should login with valid credentials', () => {
    // Test implementation
  });
  
  it('should show error with invalid credentials', () => {
    // Test implementation
  });
});
```

## Development Tools

### Recommended VS Code Extensions
- ESLint
- Prettier
- Prisma
- GitLens
- TypeScript Importer
- Tailwind CSS IntelliSense
- Path Intellisense

### Useful Commands
```bash
# Database
npm run db:studio      # View database
npm run db:push        # Push schema changes
npm run db:generate    # Generate Prisma client

# Development
npm run dev           # Start dev server
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run linter

# Git
git fetch upstream    # Fetch latest changes
git rebase upstream/main  # Rebase on main
git push -f origin feature-branch  # Force push after rebase
```

## Questions?

- Open a GitHub Discussion
- Join our Discord (if available)
- Email: support@interviewprep.com

## Recognition

Contributors will be:
- Listed in README
- Mentioned in release notes
- Invited to special discussions
- Given credit for their work

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
