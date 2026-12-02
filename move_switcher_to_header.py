with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

# Remove the floating pill
import re
text = re.sub(r'\{\/\* Floating View Mode Switcher Pill \*\/[\s\S]*?<\/div>\s*<\/div>', '', text)

# Add view mode button in top header next to Language Switcher
target = '{/* Language Switcher Pill [ BN | EN ] */}'
replacement = '''{/* View Mode Simulator Toggle Button */}
              <button
                onClick={() => setViewMode(viewMode === 'desktop' ? 'mobile' : 'desktop')}
                title={viewMode === 'desktop' ? (isEn ? "Switch to Mobile View" : "মোবাইল ভিউতে পরিবর্তন করুন") : (isEn ? "Switch to Desktop View" : "ডেস্কটপ ভিউতে পরিবর্তন করুন")}
                className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-full text-xs font-semibold transition cursor-pointer border border-slate-200/70"
              >
                {viewMode === 'desktop' ? <Smartphone className="w-3.5 h-3.5 text-slate-500" /> : <Monitor className="w-3.5 h-3.5 text-slate-500" />}
                <span className="text-[11px]">{viewMode === 'desktop' ? (isEn ? 'Mobile' : 'মোবাইল') : (isEn ? 'Desktop' : 'ডেস্কটপ')}</span>
              </button>

              {/* Language Switcher Pill [ BN | EN ] */}'''

text = text.replace(target, replacement, 1)

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(text)

print("Successfully moved switcher to header and removed floating slop!")
