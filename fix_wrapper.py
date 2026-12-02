with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('<div className={}>', '<div className={`flex-1 flex min-h-0 ${viewMode === "mobile" ? "sm:bg-slate-900/10 sm:py-6 sm:items-center sm:justify-center sm:overflow-y-auto" : ""}`}>')

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(text)

print('Fixed wrapper successfully!')
