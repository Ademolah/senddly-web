interface BrandMarkProps {
  tone?: 'dark' | 'light';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const isLight = tone === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 ${isLight ? 'text-white' : 'text-[#0B0F19]'}`}>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-extrabold tracking-tight ${
          isLight ? 'bg-white text-[#0B0F19]' : 'bg-[#0B0F19] text-white'
        }`}
      >
        S
      </span>
      <span className="text-[19px] font-extrabold tracking-[-0.03em]">
        Senddly<span className={isLight ? 'text-[#10B981]' : 'text-[#059669]'}>.</span>
      </span>
    </span>
  );
}
