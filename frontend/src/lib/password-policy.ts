export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export const PASSWORD_RULES = [
  {
    label: "Ít nhất 8 ký tự",
    test: (value: string) => value.length >= PASSWORD_MIN_LENGTH,
  },
  {
    label: "Có chữ hoa",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "Có chữ thường",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    label: "Có số",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "Có ký tự đặc biệt",
    test: (value: string) => /[^A-Za-z\d]/.test(value),
  },
];

export const PASSWORD_POLICY_MESSAGE =
  "Mật khẩu phải có ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.";

export function isStrongPassword(value: string) {
  return PASSWORD_RULES.every((rule) => rule.test(value));
}
