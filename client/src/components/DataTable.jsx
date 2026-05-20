import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

export const DataTable = ({ columns, data, placeholder }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Table Header / Controls */}
      <div className="p-5 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4 bg-slate-50/30">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={placeholder || "Search records..."}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-sky-200 outline-none transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-white transition-all">
          <Filter className="h-4 w-4" /> Filters
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/30 transition-colors">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-6 py-4 text-sm text-slate-600">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-slate-50 flex items-center justify-between">
        <p className="text-xs text-slate-400 font-medium">Showing {data.length} records</p>
        <div className="flex gap-1">
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronLeft className="h-4 w-4" /></button>
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
};