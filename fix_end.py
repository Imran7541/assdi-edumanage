with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

bad_ending = '''      </nav>


      
      )}
    </div>
  </div>
</div>
  );
}'''

good_ending = '''      </nav>

      {/* Phone Bottom Home Bar (Desktop simulator only) */}
      {viewMode === 'mobile' && (
        <div className="hidden sm:flex bg-white py-1.5 justify-center shrink-0 border-t border-slate-100 z-50">
          <div className="w-28 h-1 bg-slate-300 rounded-full"></div>
        </div>
      )}
    </div>
  </div>
</div>
  );
}'''

text = text.replace(bad_ending, good_ending)

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(text)

print("Fixed ending properly!")
