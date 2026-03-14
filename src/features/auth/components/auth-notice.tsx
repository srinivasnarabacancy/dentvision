type AuthNoticeProps = {
  tone: "error" | "success" | "info";
  message: string;
};

const toneClasses: Record<AuthNoticeProps["tone"], string> = {
  error: "border-red-200 bg-red-50 text-red-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  info: "border-sky-200 bg-sky-50 text-sky-700"
};

export function AuthNotice({ tone, message }: AuthNoticeProps) {
  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${toneClasses[tone]}`}>
      {message}
    </div>
  );
}
