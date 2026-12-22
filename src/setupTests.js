// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// O jsdom não tem IntersectionObserver, usado pelas animações do framer-motion.
global.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
