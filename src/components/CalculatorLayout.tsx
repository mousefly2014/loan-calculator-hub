import RelatedCalculators from "@/components/RelatedCalculators";

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container-custom mt-10 space-y-10">
      
      {/* 页面主体 */}
      <div>{children}</div>

      {/* 固定底部区域（只渲染一次） */}
      <div className="pt-10 border-t">
        <RelatedCalculators />
      </div>

    </main>
  );
}