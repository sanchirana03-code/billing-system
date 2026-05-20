export const LivePreview = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-slate-200 min-h-[400px] flex flex-col">
      <div className="flex justify-between items-start mb-8">
        <div className="h-8 w-24 bg-slate-100 rounded animate-pulse" /> {/* Logo Placeholder */}
        <div className="text-right">
          <h4 className="font-black text-slate-900 uppercase">Invoice</h4>
          <p className="text-[10px] text-slate-400 font-bold">#INV-TEMP-001</p>
        </div>
      </div>
      <div className="flex-1 space-y-3">
        {/* Skeleton items */}
        <div className="h-4 w-full bg-slate-50 rounded" />
        <div className="h-4 w-2/3 bg-slate-50 rounded" />
      </div>
      <div className="pt-4 border-t border-slate-100 mt-auto">
        <div className="flex justify-between items-center font-black">
          <span className="text-slate-400 text-xs">TOTAL AMOUNT</span>
          <span className="text-xl text-slate-900">₹{data.total || '0.00'}</span>
        </div>
      </div>
    </div>
  );
};