import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="relative mb-8 inline-block">
          <span className="select-none text-[9rem] font-black leading-none text-slate-100 sm:text-[13rem]">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              الصفحة غير موجودة
            </h1>
          </div>
        </div>
        <p className="mb-10 text-lg font-medium leading-relaxed text-slate-600">
          عذرا، الصفحة التي تبحث عنها قد تم نقلها أو لم تعد موجودة.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="rounded-xl bg-primary px-8 py-4 text-base font-black text-white shadow-sm transition hover:bg-sky-700">
            العودة للرئيسية
          </Link>
          <Link href="/#contact" className="rounded-xl border border-slate-200 bg-white px-8 py-4 text-base font-black text-slate-900 transition hover:border-primary hover:text-primary">
            تواصل معنا
          </Link>
        </div>
      </div>
    </div>
  );
}
