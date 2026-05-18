const secretPatterns = [
  /sk_live_[A-Za-z0-9]+/,
  /sk_test_[A-Za-z0-9]+/,
  /ghp_[A-Za-z0-9]+/,
  /gho_[A-Za-z0-9]+/,
  /SUPABASE_SERVICE_ROLE_KEY\s*=\s*["']?[^"'\n]+/,
  /STRIPE_SECRET_KEY\s*=\s*["']?[^"'\n]+/,
];

export function containsSecret(value: string) {
  return secretPatterns.some((pattern) => pattern.test(value));
}
