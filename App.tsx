import React, { useState } from 'react';
import { radiologyServices } from './data';
import { RadiologyService } from './types';
import { Search, FileText, BookOpen, Hash, Activity, Globe } from 'lucide-react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<RadiologyService[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    const term = searchTerm.trim().toLowerCase();
    
    // Search logic: Filter by National Code, Persian Name, or Long Common Name
    const results = radiologyServices.filter(service => 
      service.nationalCode.includes(term) ||
      service.persianName.toLowerCase().includes(term) ||
      service.longCommonName.toLowerCase().includes(term) ||
      service.loincNum.includes(term)
    );

    setSearchResults(results);
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen pb-10 flex flex-col">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-10 shadow-lg">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex justify-center mb-4">
            <Activity className="w-16 h-16 text-blue-300" />
          </div>
          <h1 className="text-4xl font-extrabold mb-3">مرکز تصویربرداری پزشکی تابا</h1>
          <p className="text-blue-100 text-lg mb-6">
            سامانه جامع جستجوی کدهای LOINC و خدمات تصویربرداری
          </p>
          <a 
            href="https://www.tabamic.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-sm transition-colors border border-blue-400"
          >
            <Globe className="w-4 h-4" />
            <span>وبسایت رسمی تابا</span>
          </a>
        </div>
      </div>

      {/* Search Section */}
      <div className="container mx-auto px-4 max-w-4xl -mt-8 mb-8">
        <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <Hash className="h-6 w-6 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pr-12 pl-4 py-4 text-lg border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
                placeholder="جستجو با کد ملی، نام فارسی، نام انگلیسی یا کد LOINC..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                dir="auto"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg"
            >
              <Search className="w-6 h-6" />
              <span>جستجو</span>
            </button>
          </form>
        </div>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 max-w-4xl flex-grow">
        {hasSearched && searchResults.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-12 text-center text-gray-500 border border-gray-100">
            <div className="flex justify-center mb-4">
              <Search className="w-12 h-12 text-gray-300" />
            </div>
            <p className="text-lg">هیچ خدمتی با مشخصات وارد شده یافت نشد.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {hasSearched && (
              <p className="text-gray-500 text-sm px-2">
                {searchResults.length} نتیجه یافت شد
              </p>
            )}
            {searchResults.map((service, index) => (
              <ServiceCard key={`${service.id}-${index}`} service={service} />
            ))}
          </div>
        )}
      </div>
      
      <footer className="mt-12 py-6 text-center text-gray-500 text-sm border-t border-gray-200">
        <p>© 2024 مرکز تصویربرداری پزشکی تابا - <a href="https://www.tabamic.com" className="text-blue-600 hover:underline">www.tabamic.com</a></p>
      </footer>
    </div>
  );
}

// Result Card Component
const ServiceCard: React.FC<{ service: RadiologyService }> = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-200 overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
      <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
            کد ملی: {service.nationalCode}
          </span>
          {service.addOnCode && (
             <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
             کد اضافه: {service.addOnCode}
           </span>
          )}
        </div>
        <div className="flex items-center gap-2 self-end md:self-auto" dir="ltr">
          <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">LOINC</span>
          <span className="bg-emerald-50 text-emerald-700 text-sm font-bold px-3 py-1 rounded-lg border border-emerald-200 font-mono">
            {service.loincNum}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        {/* Persian Name */}
        <div className="mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 leading-tight">{service.persianName}</h3>
          <p className="text-gray-500 text-sm md:text-base font-medium flex items-center gap-2 dir-ltr text-left" dir="ltr">
            {service.longCommonName}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
            <div className="flex items-center gap-2 mb-2 text-blue-800">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm font-bold">شرح کتاب ارزش نسبی</span>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              {service.bookDescription || '-'}
            </p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-gray-700">
              <FileText className="w-4 h-4" />
              <span className="text-sm font-bold">جزئیات</span>
            </div>
            <div className="text-gray-600 text-sm leading-relaxed space-y-1">
               <div className="flex justify-between">
                 <span>دسته بندی:</span>
                 <span className="font-medium text-gray-800">
                   {getCategoryName(service.nationalCode)}
                 </span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper to determine category based on national code prefix
function getCategoryName(code: string): string {
  if (code.startsWith('704')) return 'MRI (ام آر آی)';
  if (code.startsWith('702')) return 'CT Scan (سی تی اسکن)';
  if (code.startsWith('701')) return 'Ultrasound (سونوگرافی)';
  if (code.startsWith('700')) return 'X-Ray (رادیولوژی)';
  return 'تصویربرداری پزشکی';
}

export default App;