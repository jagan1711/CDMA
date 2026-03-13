// Shape of the authenticated user object used across the app.
export const createUser = ({ id, email, name, onboardingComplete = false }) => ({
    id,
    email,
    name,
    onboardingComplete,
  });