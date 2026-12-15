export function AmbientBackdrop() {
  const bgUrl = `${import.meta.env.BASE_URL}bg-twilight.jpg`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
    >
      {/* 用户暮霞烟火壁纸底层 */}
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url("${bgUrl}")`,
          backgroundPosition: 'center 58%',
        }}
      />

      {/* 轻柔暮色渐变遮罩：保留晚霞剪影层次，同时稳固前景毛玻璃对比度 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14, 18, 36, 0.52) 0%, rgba(16, 18, 36, 0.46) 50%, rgba(10, 13, 28, 0.68) 100%)',
        }}
      />

      {/* 极淡的柔雾漫射氛围光晕，增强背景与玻璃卡片的融合感 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 62%, rgba(251, 113, 133, 0.14), transparent 48%), radial-gradient(circle at 22% 20%, rgba(99, 102, 241, 0.16), transparent 52%)',
        }}
      />
    </div>
  );
}
